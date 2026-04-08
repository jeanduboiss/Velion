# Codebase Structure

**Analysis Date:** 2026-04-07

## Directory Layout

```
velion/
├── src/
│   ├── app/                    # Next.js App Router (routes, layouts, API handlers)
│   │   ├── [locale]/           # i18n dynamic segment (es/en)
│   │   │   ├── (public)/       # Landing page route group
│   │   │   ├── auth/           # Auth pages (login, register, callback)
│   │   │   ├── dashboard/      # Client dashboard + nested admin sub-routes
│   │   │   ├── admin/          # Separate admin panel (role-gated)
│   │   │   ├── profile/        # Public profile route
│   │   │   ├── layout.tsx      # Root layout: providers, fonts, CSS vars
│   │   │   └── error.tsx       # Locale-level error boundary
│   │   ├── api/                # Route handlers (Stripe, avatar, Culqi)
│   │   ├── globals.css         # Global Tailwind/CSS base
│   │   └── global-error.tsx    # Root error boundary
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives + custom animated UI
│   │   ├── sections/           # Landing page sections (server + client pairs)
│   │   ├── layout/             # Navbar, Footer, GlobalBackground, LanguageSwitcher
│   │   ├── motion/             # Framer Motion wrapper components
│   │   ├── dashboard/          # Dashboard shell, sidebar, header, and sub-views
│   │   ├── providers/          # LenisProvider, ThemeProvider, PageTransitionProvider
│   │   ├── admin/              # Admin panel components
│   │   ├── auth/               # Auth form components
│   │   └── animate-ui/         # Additional animated background components
│   ├── lib/
│   │   ├── actions/            # Server Actions (one file per domain)
│   │   ├── auth/               # Permissions helpers + types
│   │   ├── prisma/             # Prisma client singleton
│   │   ├── supabase/           # Supabase clients (browser, server, admin, middleware)
│   │   ├── utils/              # get-localized.ts helper
│   │   ├── audit.ts            # AuditLog writer
│   │   ├── resend.ts           # Resend email client
│   │   ├── stripe.ts           # Stripe client
│   │   ├── tickets-constants.ts # Shared ticket enums/constants
│   │   └── utils.ts            # cn() utility (clsx + tailwind-merge)
│   ├── generated/
│   │   └── prisma/             # Auto-generated Prisma client (do not edit)
│   ├── hooks/                  # Custom React hooks
│   ├── i18n/
│   │   └── request.ts          # next-intl server config (locale resolution)
│   ├── types/                  # Shared TypeScript types
│   │   ├── metrics.ts
│   │   ├── project.type.ts
│   │   └── request.ts
│   └── data/                   # Static data files (projects.ts, admin.ts)
├── messages/
│   ├── es.json                 # Spanish translations (default locale)
│   └── en.json                 # English translations
├── prisma/
│   └── schema.prisma           # Prisma schema (source of truth for DB models)
├── e2e/                        # Playwright end-to-end tests
├── public/                     # Static assets
├── scripts/                    # Utility scripts
├── next.config.ts              # Next.js config (next-intl plugin, image domains)
├── tailwind.config.ts          # Tailwind theme (custom colors, fonts, animations)
├── tsconfig.json               # TypeScript config
├── playwright.config.ts        # Playwright E2E config
└── prisma.config.ts            # Prisma config (output path)
```

## Directory Purposes

**`src/app/[locale]/(public)/`:**
- Purpose: Landing/marketing page. Rendered with Navbar + Footer layout.
- Contains: `page.tsx` (home, uses `next/dynamic` for below-fold sections), `layout.tsx` (NavbarClient + Footer wrapper).
- Key files: `src/app/[locale]/(public)/page.tsx`, `src/app/[locale]/(public)/layout.tsx`

**`src/app/[locale]/auth/`:**
- Purpose: Unauthenticated auth pages. Redirects to dashboard if already logged in (enforced by middleware).
- Contains: `login/page.tsx`, `register/page.tsx`, `callback/route.ts` (OAuth callback), `layout.tsx`.
- Key files: `src/app/[locale]/auth/callback/route.ts`

**`src/app/[locale]/dashboard/`:**
- Purpose: Protected client area. Requires active session + valid profile in DB.
- Contains: `layout.tsx` (auth guard + `DashboardShell`), `page.tsx` (overview), and sub-routes for all client features.
- Key files: `src/app/[locale]/dashboard/layout.tsx`, `src/app/[locale]/dashboard/page.tsx`

**`src/app/[locale]/dashboard/admin/`:**
- Purpose: Admin-only sub-routes within the dashboard shell. Access enforced by individual page/action calls to `requireAdmin()`.
- Contains: audit, config, docs, email (with campaigns + templates), invoices, projects, roadmap, tickets, users.
- Key files: `src/app/[locale]/dashboard/admin/projects/[id]/page.tsx` (project hub)

**`src/app/[locale]/admin/`:**
- Purpose: Separate standalone admin panel (outside dashboard shell). Role-gated at layout level.
- Contains: `layout.tsx`, `page.tsx`, `users/page.tsx`, `admin-layout-client.tsx`.
- Key files: `src/app/[locale]/admin/layout.tsx`

**`src/app/api/`:**
- Purpose: HTTP route handlers for webhooks and file operations.
- Contains:
  - `stripe/webhook/route.ts` — Stripe event processing.
  - `stripe/success/route.ts`, `stripe/cancel/route.ts` — Stripe checkout redirects.
  - `avatar/upload/route.ts`, `avatar/delete/route.ts` — Supabase Storage avatar management.
  - `culqi/charge/route.ts` — Culqi payment processing.

**`src/components/ui/`:**
- Purpose: shadcn/ui component library + custom primitives. All are client-safe presentational components.
- Key files: `sidebar.tsx`, `button.tsx`, `dialog.tsx`, `card.tsx`, `badge.tsx`, `avatar.tsx`, `chart.tsx`, `marquee.tsx`, `border-beam.tsx`, `animated-beam.tsx`

**`src/components/sections/`:**
- Purpose: Landing page sections. Server components fetch data; `*-client.tsx` companions handle interactivity.
- Key pairs: `hero.tsx` + `hero-client.tsx`, `services-client.tsx`, `demos.tsx`

**`src/components/layout/`:**
- Purpose: Persistent UI elements shared across multiple routes.
- Key files: `navbar.tsx` (server) + `navbar-client.tsx` (client), `footer.tsx`, `global-background.tsx`, `language-switcher.tsx`, `theme-toggle.tsx`

**`src/components/motion/`:**
- Purpose: Reusable Framer Motion animation wrappers. All are `'use client'` components that degrade gracefully with `useReducedMotion()`.
- Key files: `fade-in.tsx`, `section-reveal.tsx`, `text-reveal.tsx`, `stagger-children.tsx`, `parallax-section.tsx`, `magnetic-button.tsx`, `page-transition.tsx`

**`src/components/dashboard/`:**
- Purpose: Dashboard-specific UI — shell, sidebar, header, and feature sub-components.
- Key files: `dashboard-shell.tsx` (SidebarProvider wrapper), `dashboard-sidebar.tsx`, `dashboard-header.tsx`, `stat-card.tsx`, `velion-card.tsx`
- Sub-directories: `admin/`, `changelog/`, `documentation/`, `onboarding/`, `overview/`

**`src/components/providers/`:**
- Purpose: Context providers mounted in the root layout.
- Key files: `lenis-provider.tsx` (Lenis + GSAP ScrollTrigger), `theme-provider.tsx` (next-themes), `page-transition-provider.tsx`

**`src/lib/actions/`:**
- Purpose: All Server Actions. Each file owns one domain; all start with `'use server'` and use Zod for validation.
- Key files:
  - `auth.ts` — login, signup, signOut, signInWithGoogle, getUser, getProfile, updateProfile
  - `tickets.ts` — CRUD for tickets, comments, labels (client + admin variants)
  - `invoices.ts` — invoice CRUD with invoice number generation
  - `changelog.ts` — changelog entries per project
  - `config.ts` — SiteConfiguration singleton read/update
  - `email.ts` — Resend email sending + campaign/template management
  - `stripe.ts` — Stripe Checkout session creation
  - `stats.ts` — dashboard statistics aggregation
  - `docs.ts` — ProjectDocument hierarchical read/write
  - `documentation.ts` — DocumentationResource, OnboardingSection, LegalDocument
  - `roadmap.ts` — RoadmapItem CRUD
  - `onboarding.ts` — onboarding completion tracking
  - `settings.ts` — user settings and notification preferences
  - `demos.ts` — Demo catalog reads
  - `demo-admin.ts` / `demo-inquiry.ts` — admin demo management and inquiry forms
  - `project-admin.ts` — ClientProject CRUD for admins
  - `admin.ts` — admin-level user management
  - `audit.ts` — AuditLog queries
  - `metrics.ts` — Clarity analytics proxy

**`src/lib/auth/`:**
- Purpose: Permission checking utilities and shared auth types.
- Key files: `permissions.ts`, `types.ts`

**`src/lib/prisma/`:**
- Purpose: Prisma singleton (prevents connection pool exhaustion in development hot-reload).
- Key files: `client.ts` — exports `prisma` singleton using `globalThis` pattern with `PrismaPg` adapter.

**`src/lib/supabase/`:**
- Purpose: Supabase client factory functions for different environments.
- Key files:
  - `client.ts` — browser client (for client components)
  - `server.ts` — server client (for Server Components and Actions)
  - `admin.ts` — service-role client (bypasses RLS, used in admin actions and API routes)
  - `middleware.ts` — session refresh + route protection logic

**`messages/`:**
- Purpose: i18n message files. Keys are namespaced (e.g., `Hero.title`, `Dashboard.welcome`, `metadata.description`).
- Key files: `es.json` (default/primary), `en.json`

**`prisma/`:**
- Purpose: Database schema. Single `schema.prisma` file; Prisma client output goes to `src/generated/prisma/`.
- Key models: `Profile`, `ClientProject`, `Demo`, `Ticket`, `Invoice`, `ChangelogEntry`, `RoadmapItem`, `ProjectDocument`, `SiteConfiguration`, `EmailTemplate`, `EmailCampaign`, `AuditLog`

## Key File Locations

**Entry Points:**
- `src/app/[locale]/layout.tsx` — root layout, provider stack
- `src/app/[locale]/(public)/page.tsx` — landing page
- `src/app/[locale]/dashboard/layout.tsx` — dashboard auth guard
- `src/app/[locale]/dashboard/page.tsx` — dashboard overview
- `src/middleware.ts` — request middleware chain

**Configuration:**
- `next.config.ts` — Next.js + next-intl plugin config
- `tailwind.config.ts` — Tailwind theme (colors, fonts, custom animations)
- `prisma/schema.prisma` — database schema
- `src/i18n/request.ts` — next-intl locale resolution
- `tsconfig.json` — TypeScript paths (`@/*` → `src/*`)
- `playwright.config.ts` — E2E test config

**Core Logic:**
- `src/lib/auth/permissions.ts` — `getCurrentUserProfile()`, `requireAdmin()`, `requireClient()`
- `src/lib/prisma/client.ts` — Prisma singleton
- `src/lib/supabase/middleware.ts` — session refresh + route guard
- `src/lib/utils.ts` — `cn()` (clsx + tailwind-merge)
- `src/lib/audit.ts` — audit log writer

**Testing:**
- `e2e/` — Playwright end-to-end tests
- `playwright.config.ts` — E2E configuration

## Naming Conventions

**Files:**
- Page files: `page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx` (Next.js conventions)
- Client companion files: `{feature}-client.tsx` (e.g., `tickets-client.tsx`, `roadmap-client.tsx`)
- Collocated client files: placed in the same route directory as the server page (not a separate `_components/` dir)
- Component files: `kebab-case.tsx` (e.g., `dashboard-shell.tsx`, `fade-in.tsx`)
- Action files: `{domain}.ts` in `src/lib/actions/` (e.g., `tickets.ts`, `invoices.ts`)
- API routes: `route.ts` in the route segment directory

**Directories:**
- Route groups: `(group-name)` — no URL segment added (e.g., `(public)`)
- Dynamic segments: `[paramName]` (e.g., `[locale]`, `[projectId]`, `[id]`)

## Where to Add New Code

**New Dashboard Feature (client-facing):**
- Page: `src/app/[locale]/dashboard/{feature}/page.tsx` (Server Component)
- Client shell: `src/app/[locale]/dashboard/{feature}/{feature}-client.tsx`
- Server Actions: `src/lib/actions/{feature}.ts`
- Components: `src/components/dashboard/{feature}/`
- Add sidebar link in: `src/components/dashboard/dashboard-sidebar.tsx`

**New Admin Dashboard Feature:**
- Page: `src/app/[locale]/dashboard/admin/{feature}/page.tsx`
- Client shell: `src/app/[locale]/dashboard/admin/{feature}/{feature}-admin-client.tsx`
- Server Actions: extend `src/lib/actions/{feature}.ts` or create `src/lib/actions/{feature}-admin.ts`
- Add `requireAdmin()` call at top of each admin action

**New Landing Section:**
- Server component: `src/components/sections/{section-name}.tsx`
- Client companion (if needed): `src/components/sections/{section-name}-client.tsx`
- Add toggle to `SiteConfiguration` model in `prisma/schema.prisma` if admin-controllable
- Use `SectionReveal` wrapper from `src/components/motion/section-reveal.tsx` for scroll animation

**New Shared UI Component:**
- Location: `src/components/ui/{component-name}.tsx`
- Pattern: Follow shadcn/ui pattern — accept `className` prop, use `cn()` for class merging

**New Server Action:**
- Location: `src/lib/actions/{domain}.ts`
- Always add `'use server'` at top
- Define Zod schema inline before the function
- Call `requireAdmin()` or `requireClient()` before DB mutations
- Call `revalidatePath()` after successful mutations

**New i18n Key:**
- Add to `messages/es.json` first (source of truth), then `messages/en.json`
- Use namespaced keys: `{Namespace}.{key}` (e.g., `Tickets.createTitle`)

**New Prisma Model:**
- Add to `prisma/schema.prisma`
- Run `pnpm build` (triggers `prisma generate`) to regenerate `src/generated/prisma/`

## Special Directories

**`src/generated/prisma/`:**
- Purpose: Auto-generated Prisma client code.
- Generated: Yes — by `prisma generate` (runs automatically in `pnpm build`).
- Committed: Yes (output is committed to avoid generation step in CI).

**`e2e/`:**
- Purpose: Playwright end-to-end tests.
- Generated: No.
- Committed: Yes.

**`public/`:**
- Purpose: Static assets served at `/`.
- Contains: `favicon.svg`, images, fonts if any.
- Committed: Yes.

**`.planning/`:**
- Purpose: GSD planning documents — architecture analysis, implementation plans.
- Generated: By GSD commands.
- Committed: Yes (planning artifacts tracked in git).

---

*Structure analysis: 2026-04-07*
