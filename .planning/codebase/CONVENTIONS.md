# Coding Conventions

**Analysis Date:** 2026-04-07

## Naming Patterns

**Files:**
- Kebab-case for all source files: `dashboard-shell.tsx`, `hero-credo-wrapper.tsx`, `tickets-constants.ts`
- `-client.tsx` suffix for client-side dynamic import wrappers: `hero-client.tsx`, `services-client.tsx`, `navbar-client.tsx`
- `.spec.ts` suffix for Playwright e2e tests: `home.spec.ts`, `i18n.spec.ts`
- Domain-named action files: `tickets.ts`, `invoices.ts`, `auth.ts` inside `src/lib/actions/`
- Type files: `[domain].type.ts` (e.g., `project.type.ts`) or `types.ts` within a lib subfolder

**Directories:**
- Kebab-case throughout: `hero-credo-wrapper/`, `project-stack/`
- Route group names use parentheses: `(public)`, `(auth)` for Next.js route groups

**Functions and exports:**
- PascalCase for React components: `DashboardShell`, `Hero`, `HeroClient`
- camelCase for non-component functions: `getCurrentUserProfile`, `getSiteConfig`, `requireAdmin`
- Named exports preferred over default exports for components in `src/components/`
- Zod schemas named with `Schema` suffix: `loginSchema`, `siteConfigSchema`, `profileSchema`
- Zod inferred types named with `Input` suffix: `SiteConfigInput`
- Interface types: PascalCase, e.g., `ProfileWithRole`, `TicketFilters`, `ActionResult`

**Constants:**
- SCREAMING_SNAKE_CASE for animation constants extracted to module scope:
  ```typescript
  const CTA_INITIAL = { opacity: 0, y: 14 } as const
  const CTA_ANIMATE = { opacity: 1, y: 0 } as const
  ```

## Server Component + Client Companion Pattern

The dominant pattern for landing sections that require client-side features (animations, hooks):

1. **Server component** — fetches data, renders layout, no interactivity: `hero.tsx` (but here marked `"use client"` due to hooks)
2. **Client wrapper** — thin file using `next/dynamic` with `ssr: false`: `hero-client.tsx`

```typescript
// hero-client.tsx
"use client"
import dynamic from "next/dynamic"

const Hero = dynamic(
    () => import("./hero").then((m) => ({ default: m.Hero })),
    { ssr: false, loading: () => <section className="min-h-[100dvh] w-full bg-background" aria-hidden /> }
)

export function HeroClient() {
    return <Hero />
}
```

The server component page imports the `-client.tsx` wrapper, keeping SSR output clean while the heavy animated component loads client-side.

**For server pages:** Components are Server Components by default. `"use client"` is added only at leaf components that need React hooks, event handlers, or browser APIs.

## Server Actions Pattern

All server actions live in `src/lib/actions/[domain].ts`. No `next-safe-action` wrapper is used — actions call Zod `safeParse` directly.

**Standard action structure:**
```typescript
'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma/client'
import { requireAdmin, requireClient } from '@/lib/auth/permissions'

const schema = z.object({
  field: z.string().min(1),
})

export async function doSomething(formData: FormData): Promise<{ success: boolean; error?: string }> {
  const profile = await requireAdmin() // or requireClient()

  const parsed = schema.safeParse({
    field: formData.get('field'),
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input' }
  }

  try {
    await prisma.model.create({ data: parsed.data })
    revalidatePath('/dashboard/relevant-path')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}
```

**Key rules:**
- Always start with `'use server'` directive
- Auth check before any data access via `requireAdmin()` or `requireClient()`
- Return `{ success: boolean; error?: string }` shape for mutations
- Call `revalidatePath()` after successful mutations — call multiple paths if needed (e.g., list + detail routes)
- Use `redirect()` after auth operations (login, logout)
- Cache read-only data functions with React `cache()`:
  ```typescript
  export const getUser = cache(async () => { ... })
  ```

**`useFormState` pattern** (legacy but used in profile forms):
```typescript
// Action file — wrap action to accept prevState
export async function updateProfileWithState(
  prevState: UpdateProfileState,
  formData: FormData
): Promise<UpdateProfileState> {
  return await updateProfile(formData)
}

// Client component
const [state, formAction] = useFormState(updateProfileWithState, {})
```

## i18n Conventions

**Locales:** `es` (default) and `en`. Config in `src/i18n/request.ts`. Messages in `messages/es.json` and `messages/en.json`.

**In server components and async functions (pages, layouts, `generateMetadata`):**
```typescript
import { getTranslations } from 'next-intl/server'

const t = await getTranslations({ locale, namespace: 'dashboard.tickets' })
// or without namespace:
const t = await getTranslations('admin')
```

**In client components (`"use client"`):**
```typescript
import { useTranslations } from 'next-intl'

const t = useTranslations('home.hero')
// usage:
t('headlineLine1')
```

**Namespace key structure** (dot-separated hierarchy):
- Top-level sections: `metadata`, `errors`, `Navbar`, `Hero`, `Services` (public pages use PascalCase namespaces)
- Dashboard: `dashboard.tickets`, `dashboard.docs`, `dashboard.invoices`, `dashboard.changelog`
- Admin panel: `admin`, `admin.audit`, `admin.email`, `admin.docs`
- Profile: `profile`
- Nested: `home.hero` (component-level within a route)

**Locale in URLs:** Always prefix routes with `/${locale}/`. Read locale from `useParams()` in client components or from the `params` prop in server pages.

## Tailwind Usage Patterns

**Custom token reference:**
- Brand primary (red): `brand-primary` (#c2210f) or `primary` / `ring` tokens
- Brand accent (orange): `brand-accent` (#e87121); Tailwind's `accent` token maps to `#2a2430` (dark surface — not the orange)
- Background: `bg-background` (#000000)
- Foreground: `text-foreground` (#ffffff)
- Card surface: `bg-card` (#221d25)
- Muted surface: `bg-muted` / `bg-secondary` (#2a2430)
- Border: `border-border` (#333333)

**Font classes:**
- Headings/display: `font-title` (Outfit, mapped to `--font-cygrotesk`)
- Body: `font-sans` (Inter, mapped to `--font-neue-haas`)
- Dashboard UI: `font-poppins` (Poppins, used on `SidebarProvider`)

**Typography conventions observed:**
- Large display text: `font-title font-medium leading-[0.92] tracking-[-0.04em]` (or `tracking-premium`)
- Body text: `font-sans text-[15px] leading-relaxed`
- Opacity variants for hierarchy: `text-white/55`, `text-white/90`, `border-white/25`
- `clamp()` via inline `style` for responsive type: `fontSize: "clamp(2.6rem, 5vw, 4.6rem)"`

**Animation tokens:**
- `animate-marquee` and `animate-marquee-vertical` with `--duration` CSS var
- `animate-accordion-down` / `animate-accordion-up` for Radix accordion

**Responsive pattern:** Mobile-first with `sm:`, `md:`, `lg:` breakpoints. Dashboard uses `p-4 md:p-5 lg:p-6` progression.

## TypeScript Conventions

**Compiler settings:** `strict: true`, `target: "ES2017"`, `moduleResolution: "bundler"`.

**Path alias:** `@/*` maps to `./src/*`. Use `@/` for all internal imports.

**`as const` for static objects:**
```typescript
const CTA_INITIAL = { opacity: 0, y: 14 } as const
```

**Prisma client types:** Import generated types from `@/generated/prisma/client`. Define domain types separately in `src/lib/auth/types.ts` or `src/types/`.

**Type exports pattern:**
```typescript
// permissions.ts re-exports types from types.ts
export type { UserRole, ProfileWithRole }
```

**Avoid `any`:** Not observed in application code. Generated Prisma types used directly.

**Date serialization:** `Date` objects from Prisma are always `.toISOString()`'d before returning from server actions/cache functions, since `Date` objects cannot cross the server→client boundary.

## Import Organization

**Order (observed in files):**
1. `'use server'` or `"use client"` directive (first line)
2. React and framework imports (`react`, `next/*`, `next-intl`)
3. Third-party libraries (`framer-motion`, `zod`, `lucide-react`)
4. Internal `@/lib/*` imports (actions, prisma, auth, supabase)
5. Internal `@/components/*` imports
6. Relative imports (`./component-name`)

**Dynamic imports** for code-splitting heavy components:
```typescript
import dynamic from "next/dynamic"

// With ssr: false for client-only components (GSAP/Lenis animations)
const Hero = dynamic(
    () => import("./hero").then((m) => ({ default: m.Hero })),
    { ssr: false, loading: () => <section className="min-h-[100dvh]" aria-hidden /> }
)

// Without ssr: false for Server Component lazy loading (below-fold sections)
const TechStack = dynamic(
    () => import("@/components/sections/tech-stack").then((m) => ({ default: m.TechStack }))
)
```

`optimizePackageImports` in `next.config.ts` covers `lucide-react` and specific `@radix-ui` packages — no need for manual subpath imports from those.

## Prisma Model Conventions

**Model naming:** PascalCase singular in schema (`Profile`, `ClientProject`, `Ticket`). Table names snake_case plural via `@@map`: `@@map("profiles")`, `@@map("client_projects")`.

**Field naming:** `snake_case` throughout. Foreign key fields follow `[relation]_id` convention: `client_id`, `project_id`, `assigned_to_id`.

**UUID pattern:** `@id @default(dbgenerated("gen_random_uuid()")) @db.Uuid`

**Timestamps:** All models have `created_at DateTime @default(now()) @db.Timestamptz` and `updated_at DateTime @default(now()) @updatedAt @db.Timestamptz`.

**JSON fields for i18n content:**
```prisma
title       Json    // {"es": "...", "en": "..."}
description Json    // {"es": "...", "en": "..."}
```

**Accessing Prisma:** Always use the singleton from `src/lib/prisma/client.ts`:
```typescript
import { prisma } from '@/lib/prisma/client'
```
Never instantiate `PrismaClient` directly.

**Generated client location:** `src/generated/prisma/` (not the default `node_modules/.prisma`). Import generated types from `@/generated/prisma/client`.

## Error Handling in Actions

**Standard pattern:**
- Return `{ error: string }` on validation failure
- Wrap DB/service calls in `try/catch`, return `{ success: false, error: message }`
- Use `error instanceof Error ? error.message : 'Unknown error'` for safe message extraction
- Auth failures throw (`requireAdmin()` throws — callers let it propagate as unhandled 500, or actions catch it)

---

*Convention analysis: 2026-04-07*
