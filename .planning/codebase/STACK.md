# Technology Stack

**Analysis Date:** 2026-04-07

## Languages

**Primary:**
- TypeScript 5.x - All application code (strict mode enabled, target ES2017)

**Secondary:**
- CSS (Tailwind utility classes) - All styling

## Runtime

**Environment:**
- Node.js v24.14.1 (runtime environment; no pinned `.nvmrc`)

**Package Manager:**
- pnpm 10.32.1 (declared in `packageManager` field)
- Lockfile: `pnpm-lock.yaml` present

## Frameworks

**Core:**
- Next.js 15.5.14 - App Router, full-stack framework (`next.config.ts`)
- React 19.0.0 - UI library
- next-intl 4.8.3 - i18n with `[locale]` dynamic segment (locales: `es`, `en`; default: `es`). Plugin configured in `next.config.ts` pointing to `src/i18n/request.ts`.

**Forms & Validation:**
- react-hook-form 7.71.1 - Form state management
- @hookform/resolvers 5.2.2 - Zod adapter for react-hook-form
- zod 4.3.6 - Schema validation
- next-safe-action 8.0.11 - Type-safe server actions with Zod integration

**UI Components:**
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, collapsible, dialog, dropdown-menu, label, popover, select, separator, slider, slot, switch, tabs, tooltip) - Unstyled accessible primitives
- shadcn/ui pattern (new-york style) built on Radix - `src/components/ui/`
- lucide-react 0.563.0 - Icon library
- cmdk 1.1.1 - Command palette
- class-variance-authority 0.7.1 - Variant-based className generation
- clsx 2.1.1 + tailwind-merge 3.5.0 - className utilities

**Styling:**
- Tailwind CSS 3.4.x - Utility-first CSS (`tailwind.config.ts`)
- @tailwindcss/typography 0.5.19 - Prose styling for markdown content
- postcss 8.4.x - CSS processing (`postcss.config.mjs`)
- Dark mode via class strategy; black background (#000000), primary red (#c2210f), accent orange (#e87121)

**Animation:**
- framer-motion 12.34.3 - Declarative component animations (FadeIn, TextReveal, SectionReveal, StaggerChildren, MagneticButton in `src/components/motion/`)
- motion 12.38.0 - Companion motion library
- gsap 3.14.2 - Scroll-driven sequences
- lenis 1.3.17 - Smooth scroll (wrapped by `LenisProvider` in `src/components/providers/lenis-provider.tsx`)

**Data Display:**
- @tanstack/react-table 8.21.3 - Headless table for dashboard data grids
- recharts 2.15.4 - Charts for metrics dashboard
- react-day-picker 9.14.0 - Date picker component
- react-markdown 10.1.0 + remark-gfm 4.0.1 - Markdown rendering in docs

**State/URL:**
- nuqs 2.8.9 - URL-based state (query params), adapted for Next.js App Router via `NuqsAdapter`

**Notifications:**
- sonner 2.0.7 - Toast notifications (`src/components/ui/sonner.tsx`, rendered in root layout)
- next-themes 0.4.6 - Theme switching

**Fonts:**
- Google Fonts via `next/font/google`: Outfit (`--font-cygrotesk`, headings), Inter (`--font-neue-haas`, body), Poppins (`--font-poppins`)

**Testing:**
- @playwright/test 1.58.2 - E2E tests (`e2e/` dir, config in `playwright.config.ts`)
- No unit/component test runner configured

## Data Layer

**ORM:**
- Prisma 7.4.2 - Schema at `prisma/schema.prisma`, generated client at `src/generated/prisma/`
- @prisma/adapter-pg 7.4.2 - PrismaPg adapter for direct PostgreSQL connection (bypasses Prisma's default connection handling)
- Singleton client in `src/lib/prisma/client.ts`

**Database Config:**
- Connection via `DATABASE_URL` env var
- Prisma config in `prisma.config.ts` (uses `dotenv/config`)

## Key Dependencies (versions from package.json)

| Package | Version | Purpose |
|---------|---------|---------|
| next | 15.5.14 | Core framework |
| react / react-dom | ^19.0.0 | UI runtime |
| typescript | ^5.0.0 | Language |
| prisma + @prisma/client | ^7.4.2 | ORM |
| @prisma/adapter-pg | ^7.4.2 | PG adapter |
| @supabase/supabase-js | ^2.95.3 | Auth + storage client |
| @supabase/ssr | ^0.8.0 | SSR-compatible Supabase session |
| stripe | ^20.4.0 | Stripe server SDK |
| @stripe/stripe-js | ^8.8.0 | Stripe browser SDK |
| resend | ^6.9.3 | Email API |
| next-intl | ^4.8.3 | i18n |
| next-safe-action | ^8.0.11 | Type-safe server actions |
| zod | ^4.3.6 | Validation |
| framer-motion | ^12.34.3 | Animations |
| gsap | ^3.14.2 | Scroll animations |
| lenis | ^1.3.17 | Smooth scroll |
| tailwindcss | ^3.4.0 | Styling |
| @tanstack/react-table | ^8.21.3 | Data tables |
| recharts | ^2.15.4 | Charts |
| @react-email/components | ^1.0.8 | Email templates |
| date-fns | ^4.1.0 | Date utilities |
| nuqs | ^2.8.9 | URL state |

## Configuration

**Environment:**
- Environment variables loaded via `dotenv/config` for Prisma CLI operations
- Key vars required: `DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `CULQI_SECRET_KEY`
- `.env` file presence noted (contents not read)

**Build:**
- `pnpm build` = `prisma generate && next build`
- TypeScript config: `tsconfig.json` (strict, `@/*` → `./src/*` path alias, `moduleResolution: bundler`)
- ESLint config via `eslint-config-next` (Next.js recommended rules)
- No Prettier config detected

## Platform Requirements

**Development:**
- Node.js (v24 observed in environment)
- pnpm 10.32.1
- PostgreSQL database (via Supabase)

**Production:**
- Deployment target: Not explicitly declared (Next.js supports Vercel, Node.js server, Docker)
- No Dockerfile or platform config detected

---

*Stack analysis: 2026-04-07*
