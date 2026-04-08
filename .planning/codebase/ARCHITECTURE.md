# Architecture

**Analysis Date:** 2026-04-07

## Pattern Overview

**Overall:** Next.js 15 App Router, server-first, with i18n routing via `[locale]` dynamic segment.

**Key Characteristics:**
- Pages and layouts are React Server Components by default. `'use client'` is only applied at leaf components requiring interactivity or browser APIs.
- Data mutations happen exclusively through Server Actions (`'use server'`) in `src/lib/actions/`, never through client-side fetch to custom API routes.
- The route tree is wrapped in a `[locale]` dynamic segment, enabling full i18n (ES/EN) via next-intl without duplicated routes.
- Auth state is managed by Supabase SSR (cookie-based JWT), refreshed on every request in middleware. Authorization is enforced at both middleware and layout level.
- A singleton `SiteConfiguration` Prisma model drives runtime feature flags and branding colors injected as CSS variables in the root layout.

## Layers

**Routing Layer:**
- Purpose: Define pages, layouts, and route handlers.
- Location: `src/app/`
- Contains: `page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx`, `route.ts` files grouped by segment.
- Depends on: Components, Server Actions, lib utilities.
- Used by: Next.js router.

**Component Layer:**
- Purpose: UI rendering — server components pass data to client leaf components.
- Location: `src/components/`
- Contains: Server components (no directive), client leaf components (`'use client'`), and paired `*-client.tsx` companions.
- Depends on: lib utilities, Server Actions (for mutations in client components).
- Used by: Routing layer (pages and layouts).

**Server Actions Layer:**
- Purpose: All data mutations and server-side reads invoked from client components or forms.
- Location: `src/lib/actions/`
- Contains: One file per domain: `auth.ts`, `tickets.ts`, `invoices.ts`, `changelog.ts`, `docs.ts`, `email.ts`, `stripe.ts`, `config.ts`, `stats.ts`, `roadmap.ts`, `onboarding.ts`, `settings.ts`, `demos.ts`, etc.
- Depends on: `src/lib/prisma/client.ts`, `src/lib/supabase/server.ts`, `src/lib/auth/permissions.ts`.
- Used by: Client components and page-level server components.

**Data Layer:**
- Purpose: Database access and auth identity.
- Location: `src/lib/prisma/`, `src/lib/supabase/`
- Contains: Prisma singleton client, Supabase browser/server/admin/middleware clients.
- Depends on: Environment variables (`DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
- Used by: Server Actions, permissions utilities, middleware.

**Auth/Permissions Layer:**
- Purpose: Centralized user identity and role checking, memoized per request.
- Location: `src/lib/auth/`
- Contains: `permissions.ts` (exported functions), `types.ts` (UserRole, ProfileWithRole).
- Depends on: Supabase server client, Prisma client.
- Used by: Server Actions, layouts, pages that need auth gating.

## Data Flow

**Standard Page Load:**
1. Middleware runs: Supabase session refreshed → cookies forwarded → next-intl locale applied.
2. Layout Server Component renders: calls `getCurrentUserProfile()` (React `cache()` memoized) to gate access and pass profile data down.
3. Page Server Component renders: calls Server Actions or direct Prisma queries to fetch page data.
4. Data is passed as props to Client Components for interactive UI.

**Mutation (Form/Action):**
1. Client Component calls a Server Action imported directly (e.g., `import { createTicket } from '@/lib/actions/tickets'`).
2. Server Action validates input with Zod, checks permissions via `requireAdmin()` / `requireClient()`, then writes to Prisma.
3. Action calls `revalidatePath()` to bust the Next.js cache for affected routes.
4. UI updates via React's optimistic updates or form state.

**Authentication Flow:**
1. `login()` / `signup()` server actions call `supabase.auth.signInWithPassword()` or `signUp()`.
2. Supabase sets cookie; middleware refreshes it on subsequent requests.
3. OAuth (Google): `signInWithGoogle()` redirects to Supabase OAuth URL; callback handled at `src/app/[locale]/auth/callback/route.ts`.
4. `signOut()` calls `supabase.auth.signOut()`, revalidates layout, redirects to login.

**State Management:**
- No global client state store. URL state managed with `nuqs` (NuqsAdapter wraps the tree).
- Server state is authoritative; client reflects it after server action + revalidation cycle.

## Key Abstractions

**ProfileWithRole:**
- Purpose: Unified user identity object carrying role and flags consumed throughout the app.
- Examples: `src/lib/auth/types.ts`
- Pattern: Fetched once per request via `getCurrentUserProfile()` (React `cache()`), passed as props through component trees. Never fetched multiple times in the same request.

**Server Actions (domain files):**
- Purpose: Encapsulate all data mutations and server-reads with built-in auth checks, Zod validation, and cache revalidation.
- Examples: `src/lib/actions/tickets.ts`, `src/lib/actions/invoices.ts`, `src/lib/actions/auth.ts`
- Pattern: `'use server'` directive at top, Zod schemas defined inline, `requireAdmin()` / `requireClient()` called before DB writes, `revalidatePath()` called after mutations.

**Server + Client Component Pairs:**
- Purpose: Keep pages as Server Components while extracting interactivity into thin client shells.
- Examples: `hero.tsx` + `hero-client.tsx`, `tickets/page.tsx` + `tickets-client.tsx`, `roadmap/page.tsx` + `roadmap-client.tsx`
- Pattern: Server component fetches data, passes serializable props to the `*-client.tsx` companion which owns all event handlers and local state.

**SiteConfiguration Singleton:**
- Purpose: Admin-controllable feature flags, brand colors, and content overrides without redeployment.
- Examples: `src/lib/actions/config.ts`, consumed in `src/app/[locale]/layout.tsx` and `src/app/[locale]/(public)/page.tsx`
- Pattern: Fetched server-side on every layout render; section toggles (`show_testimonials`, `show_demos`, etc.) conditionally render entire page sections.

## Entry Points

**Root Layout:**
- Location: `src/app/[locale]/layout.tsx`
- Triggers: Every page request under `[locale]` segment.
- Responsibilities: Font injection, CSS custom property injection from SiteConfiguration, provider stack mounting (NextIntlClientProvider → ThemeProvider → LenisProvider → NuqsAdapter), global UI (LoadingScreen, GlobalBackground, Toaster, ClarityScript).

**Dashboard Layout:**
- Location: `src/app/[locale]/dashboard/layout.tsx`
- Triggers: Any route under `/dashboard`.
- Responsibilities: Auth guard (redirect to login if no session), profile existence check (signOut if session exists but no profile), mounts `DashboardShell` with profile.

**Middleware:**
- Location: `src/middleware.ts`
- Triggers: All requests except `api/`, `_next/`, `_vercel/`, static files.
- Responsibilities: Supabase session refresh → protected route guard (redirect unauthenticated to login) → authenticated-user-on-auth-page redirect → next-intl locale routing → cookie forwarding.

**API Routes:**
- Location: `src/app/api/`
- Triggers: HTTP requests to `/api/*`.
- Responsibilities: Stripe webhook processing (`api/stripe/webhook/route.ts`), Stripe checkout session callbacks (`api/stripe/cancel`, `api/stripe/success`), Supabase Storage avatar upload/delete (`api/avatar/upload`, `api/avatar/delete`), Culqi payment charge (`api/culqi/charge`).

## Error Handling

**Strategy:** Error boundaries at layout level for caught rendering errors; explicit `{ error: string }` return objects from Server Actions for form validation failures; `throw new Error()` from permission helpers for unauthorized access.

**Patterns:**
- Server Actions return `{ error: string }` on failure, `{ success: true }` or data on success. Client components check the return value and display errors inline.
- Permission helpers (`requireAdmin()`, `requireClient()`) throw `Error` with descriptive messages — caught by the nearest `error.tsx` boundary.
- Middleware has a try/catch that falls back to pure next-intl response to prevent 500s from auth service failures.
- `dashboard/error.tsx` and `[locale]/error.tsx` catch rendering errors at their respective boundaries.

## Cross-Cutting Concerns

**Logging:** `src/lib/audit.ts` — writes `AuditLog` records to Prisma for admin-relevant mutations (create/update/delete on entities). Called explicitly in Server Actions after successful DB writes.

**Validation:** Zod schemas defined inline at the top of each Server Action file. `safeParse()` used throughout; errors returned as `{ error: message }` rather than thrown.

**Authentication:** Supabase SSR cookie-based JWT. Checked at three layers: middleware (route guard), layout (redirect + profile check), Server Action (permission helpers before DB access).

**Internationalization:** next-intl with `[locale]` segment. Server components use `getTranslations({ locale, namespace })`. Client components use `useTranslations(namespace)`. Messages in `messages/es.json` and `messages/en.json`. Config at `src/i18n/request.ts`.

## Auth and Permissions Model

**Identity Source:** Supabase Auth (`auth.users`). Profile data mirrored in Prisma `profiles` table, linked by matching UUID (`auth.uid` = `Profile.id`).

**Roles:**
- `user` — default role, standard dashboard access.
- `admin` — full access, including all `/dashboard/admin/*` routes and `/admin/*` panel.

**Flags:**
- `is_client: boolean` — enables client-specific dashboard sections (invoices, roadmap, tickets, changelog, docs). Admins implicitly pass client checks (`is_client || role === 'admin'`).
- `onboarding_completed: boolean` — controls whether `OnboardingDialog` appears on dashboard mount.

**Enforcement Functions (`src/lib/auth/permissions.ts`):**
- `getCurrentUserProfile()` — React `cache()`-memoized, fetches once per server request.
- `isAdmin()` / `requireAdmin()` — check/enforce admin role.
- `isClient()` / `requireClient()` — check/enforce client flag (admins bypass).
- `isUserAdmin(userId)` — check arbitrary user's role (used in admin actions).

## Animation Stack

**Framer Motion** — declarative component-level animations.
- Used in: `src/components/motion/` wrappers (`FadeIn`, `TextReveal`, `SectionReveal`, `ParallaxSection`, `StaggerChildren`, `MagneticButton`, `PageTransition`).
- Respects `useReducedMotion()` — components degrade gracefully by rendering without animation.
- Applied in landing sections and dashboard page transitions.

**GSAP + Lenis** — scroll-driven animations and smooth scrolling.
- Lenis provides smooth-wheel scrolling; its scroll position is proxied to `ScrollTrigger` so GSAP scroll-triggered sequences run in sync.
- Lenis is disabled on `/auth` and `/dashboard` routes (native scroll used there for performance).
- Lenis is also disabled on mobile (`< 768px`) — native touch scroll used instead.
- GSAP ticker drives Lenis RAF loop to prevent frame-drop scroll jumps.
- Config: `src/components/providers/lenis-provider.tsx`.

## Provider Stack (Root Layout)

Outermost to innermost wrapping order in `src/app/[locale]/layout.tsx`:

```
NextIntlClientProvider (messages)
  └── ThemeProvider (class, defaultTheme: dark)
        └── LenisProvider (smooth scroll + GSAP ScrollTrigger sync)
              └── NuqsAdapter (URL state via nuqs)
                    └── LoadingScreen
                    └── GlobalBackground
                    └── {children}
        └── Toaster (Sonner)
        └── ClarityScript (Microsoft Clarity analytics, conditional)
```

---

*Architecture analysis: 2026-04-07*
