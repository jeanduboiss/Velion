# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Dev server
pnpm build        # prisma generate && next build
pnpm lint         # ESLint
pnpm start        # Production server
```

No test runner configured beyond Playwright e2e (`e2e/` dir, config in `playwright.config.ts`).

## Architecture

**Next.js 15 App Router** with `[locale]` dynamic segment for i18n (next-intl, locales: `es`/`en`, default `es`). Messages live in `messages/es.json` and `messages/en.json`.

### Route Groups

- `(public)` — Landing/home. Layout includes NavbarClient + Footer.
- `(auth)` — Login/register pages.
- `dashboard/` — Protected client area with sidebar layout (DashboardShell). Sub-routes: tickets, roadmap, invoices, metrics, changelog, docs, my-demos, profile, settings. Has `dashboard/admin/` sub-routes for admin-only features (audit, config, demos, email, invoices, docs).
- `admin/` — Separate admin panel (role-gated).
- `api/` — Route handlers: `stripe/` (cancel, success, webhook), `avatar/` (upload, delete).

### Middleware (`src/middleware.ts`)

Chains Supabase SSR session refresh + next-intl. Protects `/dashboard`, `/profile`, `/admin` routes — redirects to login if unauthenticated. Redirects authenticated users away from auth pages.

### Data Layer

- **Prisma 7** with `@prisma/adapter-pg` (PrismaPg adapter) connecting to Supabase PostgreSQL. Client singleton in `src/lib/prisma/client.ts`.
- **Supabase** for auth + storage. Clients: `src/lib/supabase/client.ts` (browser), `src/lib/supabase/server.ts` (server), `src/lib/supabase/admin.ts` (service role).
- **Server Actions** in `src/lib/actions/` — each domain has its own file (auth, tickets, invoices, demos, config, email, stats, etc.). All use `'use server'` directive.

### Key Models (Prisma)

Profile (user, linked to Supabase auth.uid), ClientProject, Demo, Ticket (with comments/labels), Invoice (Stripe integration), ChangelogEntry, Roadmap, ProjectDocument (hierarchical), SiteConfiguration (singleton), EmailTemplate, EmailCampaign.

### Auth & Permissions

`src/lib/auth/permissions.ts` exports: `getCurrentUserProfile()`, `isAdmin()`, `requireAdmin()`, `isClient()`, `requireClient()`. Roles: `user` | `admin`. Profile has `is_client` boolean.

### Component Organization

- `components/ui/` — shadcn/ui (new-york style) + MagicUI + custom animated components.
- `components/sections/` — Landing page sections (hero, process, testimonials, projects, contact, etc.).
- `components/layout/` — Navbar, Footer, GlobalBackground, LanguageSwitcher, ThemeToggle.
- `components/motion/` — Framer Motion wrappers (FadeIn, TextReveal, SectionReveal, ParallaxSection, StaggerChildren, MagneticButton).
- `components/dashboard/` — Dashboard-specific UI (sidebar, header, shell, stat cards, admin panels).
- `components/providers/` — LenisProvider (GSAP smooth scroll), ThemeProvider, PageTransitionProvider.

### Provider Stack (Root Layout)

NextIntlClientProvider → ThemeProvider → LenisProvider → LoadingScreen + GlobalBackground + Toaster (Sonner) + ClarityScript.

### Animation Stack

Framer Motion for component animations. GSAP + Lenis for smooth scrolling and scroll-triggered effects. Both coexist — Framer for declarative UI animations, GSAP for scroll-driven sequences.

## Tailwind Theme

Custom colors: `primary` (#c2210f), `accent` (#e87121). Background is black, foreground is white. Fonts: Outfit (mapped to `--font-cygrotesk` for headings), Inter (`--font-neue-haas` for body), Poppins (`--font-poppins`). Custom marquee animations defined.

## Integrations

- **Stripe** — `src/lib/stripe.ts`, webhook at `api/stripe/webhook`, server actions in `src/lib/actions/stripe.ts`.
- **Resend** — `src/lib/resend.ts`, actions in `src/lib/actions/email.ts`.
- **Supabase Storage** — Avatar upload/delete via API routes.

## Patterns

- **Server-first**: Pages and layouts are Server Components. `'use client'` only on leaf components needing interactivity. Many sections have a server component + `-client.tsx` companion (e.g., `hero.tsx` + `hero-client.tsx`).
- **Server Actions with next-safe-action**: Form handling via server actions with Zod validation.
- **Revalidation**: Actions call `revalidatePath()` after mutations.
- **Dynamic imports**: Heavy landing sections use `next/dynamic` for code-splitting.
- **i18n**: Use `useTranslations()` in client components, `getTranslations()` in server components. Translation keys are namespaced (e.g., `Hero.title`, `Dashboard.welcome`).
