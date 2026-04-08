# Codebase Concerns

**Analysis Date:** 2026-04-07

---

## Tech Debt

**Massive monolithic client components:**
- Issue: Several client components far exceed maintainable size. Three files exceed 1,000 lines of mixed UI, state, and business logic.
- Files: `src/app/[locale]/dashboard/tickets/tickets-client.tsx` (1,497 lines), `src/components/sections/what-we-do.tsx` (1,467 lines), `src/components/dashboard/documentation/tab-sections/sections-tab.tsx` (1,035 lines)
- Impact: Difficult to test, hard to review, slow to iterate on individual features. No separation between data management and rendering.
- Fix approach: Split into container + presentational components. Extract ticket list, ticket form, and ticket detail into separate files. Extract what-we-do sub-sections into their own components.

**`any[]` typed props in project hub client:**
- Issue: Four props on the main project hub component are typed as `any[]` with suppression comments.
- Files: `src/app/[locale]/dashboard/admin/projects/[id]/project-hub-client.tsx` (lines 37, 39, 41, 43)
- Impact: No type safety for changelog entries, invoices, documents, or roadmap items passed to this component. Breaks refactoring safety.
- Fix approach: Import Prisma-generated types or define explicit interfaces for each prop.

**Dual animation library dependency:**
- Issue: Both `framer-motion` (^12.34.3) and `motion` (^12.38.0) are declared as production dependencies. Virtually all code uses `framer-motion`. Only one file uses `motion/react`.
- Files: `package.json`, `src/components/animate-ui/components/backgrounds/bubble.tsx`
- Impact: Adds ~80KB+ to bundle unnecessarily. Both ship overlapping APIs.
- Fix approach: Migrate `bubble.tsx` to `framer-motion` import and remove `motion` from `package.json`.

**`clarity_api_token` field name mismatch:**
- Issue: The Prisma `ClientProject` model stores the Clarity project token in a field named `clarity_api_token`, but the returned DTO renames it to `clarity_project_id` with a comment `// reuse type field name`. The `SiteConfiguration` model has a separate `clarity_project_id` field for a different purpose (site-wide tracking).
- Files: `src/lib/actions/metrics.ts` (line 197)
- Impact: Confusing dual naming; future developers will not understand which field stores which value.
- Fix approach: Rename `ClientProject.clarity_api_token` to `clarity_project_id` in the schema (migration required) and update all references.

**`getSiteConfig` mutates database silently:**
- Issue: `getSiteConfig()` calls `prisma.siteConfiguration.create({ data: {} })` if no record exists. A read function that writes is unexpected behavior.
- Files: `src/lib/actions/config.ts` (lines 89–99)
- Impact: Any unauthenticated page load that calls this action (it is called in the root layout) can create database records.
- Fix approach: Return defaults without writing to DB, or move initialization to a seeding script.

**`getStripePaymentStatus` has no auth guard:**
- Issue: The server action `getStripePaymentStatus(invoiceId)` accepts any invoice ID without verifying the caller owns or can view it. The action is currently unused at call sites (no callers found in `src/app`), but is exported.
- Files: `src/lib/actions/stripe.ts` (lines 91–110)
- Impact: If called by a client component, any authenticated user could query the payment status of any invoice by ID.
- Fix approach: Add an ownership check matching the pattern used in `src/app/api/culqi/charge/route.ts` (verifying `project.client_id === profile.id`).

---

## Known Bugs

**Stale closure in `LoadingScreen` fallback timer:**
- Symptoms: The 4-second fallback timer checks `if (!fading)` but `fading` is captured from the initial render (always `false`) due to the empty `useEffect` dependency array.
- Files: `src/components/loading-screen.tsx` (lines 31–38)
- Trigger: Video fails to load or is very slow. The fallback fires but the stale `fading` check is always `true` (actually always `false` — the guard can never prevent double-trigger correctly).
- Workaround: None currently. Fix: use a `useRef` for the fading flag or add `fading` to the `useEffect` dependency array.

**`ScrollTrigger.refresh()` polling interval:**
- Symptoms: A `setInterval` fires `ScrollTrigger.refresh()` every 2 seconds for the entire session on the landing page.
- Files: `src/components/sections/hero-credo-wrapper.tsx` (line 126)
- Trigger: Any user on the home page for more than 2 seconds.
- Impact: Continuous layout recalculation every 2 seconds, causing periodic jank and unnecessary CPU usage.
- Workaround: None. Fix: use `ResizeObserver` or Lenis' built-in resize handling instead of polling.

---

## Security Considerations

**`dangerouslySetInnerHTML` with admin-controlled email template content:**
- Risk: Email template HTML bodies stored in the database are rendered directly via `dangerouslySetInnerHTML` in a preview dialog without sanitization.
- Files: `src/app/[locale]/dashboard/admin/email/templates/templates-client.tsx` (line 201)
- Current mitigation: Only admin users can access this page (protected by `requireAdmin()` in the page server component). The risk is limited to admin self-XSS.
- Recommendations: Still add DOMPurify sanitization before setting `__html`. If a stored XSS payload is introduced via DB injection, it would execute in admin context.

**`dangerouslySetInnerHTML` for dynamic CSS variables in root layout:**
- Risk: Site configuration colors are injected as CSS variables using `dangerouslySetInnerHTML`.
- Files: `src/app/[locale]/layout.tsx` (line 71)
- Current mitigation: Colors are validated with a hex regex (`/^#[0-9a-fA-F]{6}$/`) in `siteConfigSchema` before being saved. Values come from DB which is admin-only writable.
- Recommendations: Acceptable given validation, but consider using CSS custom properties via inline `style` prop on `:root` if a pattern emerges.

**Middleware silently passes on error:**
- Risk: If `updateSession` throws (e.g., Supabase unreachable), the catch block in `src/middleware.ts` falls back to `intlMiddleware(request)`, bypassing all auth redirects. Protected routes become accessible.
- Files: `src/middleware.ts` (lines 28–32), `src/lib/supabase/middleware.ts` (catch block)
- Current mitigation: Server-side `requireAdmin()`/`requireClient()` guards in each page provide defense-in-depth for most routes.
- Recommendations: Log the error to an observability service; consider returning a 503 or redirect to an error page instead of silently passing.

**No rate limiting on auth or payment endpoints:**
- Risk: Login (`src/lib/actions/auth.ts`), signup, and the Culqi charge endpoint (`src/app/api/culqi/charge/route.ts`) have no rate limiting. Brute-force login or payment replay attacks are possible.
- Files: `src/lib/actions/auth.ts`, `src/app/api/culqi/charge/route.ts`
- Current mitigation: Supabase may apply internal rate limits on `signInWithPassword`.
- Recommendations: Add rate limiting middleware (e.g., Upstash Ratelimit) on login and payment API routes.

**Hardcoded error messages in Spanish in server actions:**
- Risk: Error strings like `'No autenticado'` and `'Acceso denegado: Se requieren permisos de administrador'` are hardcoded in Spanish inside `src/lib/auth/permissions.ts` and multiple action files. English-locale users see Spanish error messages.
- Files: `src/lib/auth/permissions.ts` (lines 62, 99), `src/lib/actions/settings.ts` (multiple), `src/lib/actions/demo-inquiry.ts`
- Fix approach: Use error codes (`'UNAUTHENTICATED'`, `'FORBIDDEN'`) and translate at the UI layer.

---

## Performance Bottlenecks

**`WhatWeDo` (1,467 lines) loaded synchronously in the hero wrapper:**
- Problem: `WhatWeDo` is a static import inside `HeroCredoWrapper` (a `'use client'` component). It is not code-split and loads as part of the initial bundle even when `showWhatWeDo` is `false`.
- Files: `src/components/sections/hero-credo-wrapper.tsx` (line 9), `src/components/sections/what-we-do.tsx`
- Cause: Unlike `Demos` (dynamically imported with `next/dynamic`), `WhatWeDo` is a regular import.
- Improvement path: Wrap in `dynamic(() => import('./what-we-do'), { ssr: false })` matching the `Demos` pattern, especially since it is conditionally rendered.

**`unstable_cache` used for admin stats without per-user cache keys:**
- Problem: `cachedAdminStats` in `stats.ts` uses a fixed key `['admin-stats']`. All admin users share one cached result. If cache is invalidated, all stats queries hit the DB simultaneously.
- Files: `src/lib/actions/stats.ts` (lines 12–35)
- Cause: No per-user or per-request segmentation.
- Improvement path: Acceptable for single-admin setups, but document the assumption. Add cache tags to enable targeted invalidation.

**`getSiteConfig()` called on every root layout render with no cache:**
- Problem: `getSiteConfig()` performs a `prisma.siteConfiguration.findFirst()` on every page render (including static pages) without `unstable_cache` or React `cache()`.
- Files: `src/lib/actions/config.ts` (lines 89–99), `src/app/[locale]/layout.tsx`
- Impact: Every page view triggers a DB query for site configuration.
- Improvement path: Wrap in `unstable_cache` with a `['site-config']` tag, invalidated on `updateSiteConfig`.

---

## Fragile Areas

**`LoadingScreen` in root layout applies to dashboard pages:**
- Files: `src/app/[locale]/layout.tsx` (line 83), `src/components/loading-screen.tsx`
- Why fragile: The loading intro video fires on every cold session, including dashboard pages and admin pages. `sessionStorage` prevents repeat plays within a session, but the check happens client-side after the component mounts, causing a brief flash.
- Safe modification: Check `sessionStorage` before rendering the video element or use a route group layout to scope `LoadingScreen` to `(public)` only.

**GSAP ScrollTrigger and Lenis co-existence:**
- Files: `src/components/providers/lenis-provider.tsx`, `src/components/sections/hero-credo-wrapper.tsx`
- Why fragile: GSAP ScrollTrigger must be manually synced with Lenis via `lenis.on('scroll', ScrollTrigger.update)`. The current 2-second polling interval in `hero-credo-wrapper.tsx` suggests this sync is unreliable. Any Lenis version upgrade risks breaking scroll-triggered animations.
- Safe modification: Do not change Lenis version without testing all landing page scroll animations. Keep `ScrollTrigger.refresh()` calls inside `ResizeObserver` only.

**Documentation tab components share no abstraction:**
- Files: `src/components/dashboard/documentation/tab-sections/sections-tab.tsx` (1,035 lines), `src/components/dashboard/documentation/tab-onboarding/onboarding-tab.tsx` (429 lines), `src/components/dashboard/documentation/tab-legal/legal-tab.tsx` (711 lines), `src/components/dashboard/documentation/tab-resources/resources-tab.tsx` (414 lines)
- Why fragile: Each tab implements its own debounced-save pattern with `timerRef`, `saveStatus` state, and `debouncedSave` callback independently. Any changes to auto-save behavior must be duplicated across all tabs.
- Safe modification: Extract a `useAutosave` hook shared across all tab components.

---

## Missing Test Coverage for Critical Paths

**No unit or integration tests exist.** The only tests are 5 Playwright e2e specs covering public landing page behavior. Zero coverage for:

**Server actions — no tests:**
- All 20 action files in `src/lib/actions/` are untested.
- High-risk untested paths: `src/lib/actions/stripe.ts` (payment session creation), `src/lib/actions/tickets.ts` (ticket CRUD), `src/lib/actions/settings.ts` (password change, account deletion), `src/lib/actions/email.ts` (campaign send).

**Auth & permissions — no tests:**
- `src/lib/auth/permissions.ts` contains `requireAdmin()` and `requireClient()` — the security boundary for the entire dashboard — with no automated tests.

**Webhook handler — no tests:**
- `src/app/api/stripe/webhook/route.ts` processes payments and updates invoice status. No tests verify signature validation, event handling, or DB updates.

**Culqi payment route — no tests:**
- `src/app/api/culqi/charge/route.ts` handles invoice payments. No tests verify ownership checks or charge creation.

**E2e tests missing for:**
- Dashboard login flow.
- Admin-only route protection (non-admin accessing `/dashboard/admin/*`).
- Ticket creation and status updates.
- Invoice payment flow.

---

## Dependencies at Risk

**`next-safe-action` v8 with `zod` v4:**
- Risk: `next-safe-action` ^8.0.11 and `zod` ^4.3.6 are both very recent major versions. The ecosystem (e.g., `@hookform/resolvers`) may lag behind Zod v4 compatibility. `@hookform/resolvers` ^5.2.2 is also a major version bump — verify it fully supports Zod v4 schema output.
- Impact: Type errors or silent validation failures if resolvers are not compatible.

**`prisma` v7 with custom `@prisma/adapter-pg`:**
- Risk: Prisma 7 is a recent major version. The `@prisma/adapter-pg` adapter is still marked as a non-standard integration. Generated code is placed in `src/generated/prisma/` rather than the default `node_modules/.prisma/client`, which is non-standard and may break tooling that expects the default output location.
- Files: `src/lib/prisma/client.ts`, `src/generated/prisma/`
- Impact: IDE type inference, migrations, and studio tooling may behave unexpectedly.

**`framer-motion` and `motion` as separate deps:**
- Risk: Both are at version ^12.x. `motion` is the rebranded standalone package; `framer-motion` wraps it. Having both means duplicate runtime code.
- Files: `package.json`
- Fix: Remove `motion`, use `framer-motion` everywhere (or vice versa).

---

## i18n Coverage Gaps

**`CulqiButton` has hardcoded Spanish UI strings:**
- Strings `'Procesando…'` and `'Pagar'` are hardcoded in the component with no translation key.
- Files: `src/app/[locale]/dashboard/invoices/culqi-button.tsx` (line 120)

**Server action error messages are hardcoded in Spanish:**
- `'No autenticado'`, `'Acceso denegado: ...'` in auth permissions and settings actions are not i18n aware. English locale users will see Spanish error messages surfaced via `toast.error()`.
- Files: `src/lib/auth/permissions.ts`, `src/lib/actions/settings.ts`, `src/lib/actions/demo-inquiry.ts`, `src/app/api/avatar/delete/route.ts`, `src/app/api/avatar/upload/route.ts`

**Email campaign form has hardcoded English placeholder text:**
- Placeholders like `"March 2026 Newsletter"`, `"Check out what's new!"`, `"Welcome email"` are hardcoded in English in the admin email UI.
- Files: `src/app/[locale]/dashboard/admin/email/campaigns/new/new-campaign-client.tsx`, `src/app/[locale]/dashboard/admin/email/templates/templates-client.tsx`

**`LoadingScreen` applies to all locales but is not locale-aware:**
- The `sessionStorage` key `"velion_intro_seen"` is shared across both locales. Not a translation gap but a UX consideration for locale-switch sessions.

**Dashboard uses i18n inconsistently:**
- Dashboard app-dir pages (17 `'use client'` components) use `useTranslations` in 113 places, suggesting good coverage. However, some admin-only client components (e.g., the Culqi button, email form placeholders) bypass the i18n system entirely.

---

## Inconsistencies

**Mixed catch patterns in server actions:**
- `src/lib/actions/documentation.ts` uses bare `} catch {` (35+ times) returning a generic error string with no logging.
- Other actions like `src/lib/actions/project-admin.ts` use `} catch (error) {` and surface the actual error message.
- `src/lib/actions/auth.ts` catches and completely swallows the Supabase `signOut` error with only a comment.
- Fix: Standardize on catching the error variable, logging to an observability layer (currently `console.error` in audit), and returning a consistent `ActionResult` shape.

**Auth guard placement inconsistency:**
- Some routes protect at the layout level (`src/app/[locale]/dashboard/layout.tsx` checks `user` session), some protect at the page server component level (`requireAdmin()` in each page), and client components re-check via server actions. The pattern is sound (defense in depth) but is not documented, making it easy to miss protection on new admin routes.

**Inline style objects in JSX vs Tailwind:**
- Landing components mix Tailwind utility classes with large inline style objects (background gradients, z-index constants).
- Files: `src/components/sections/hero-credo-wrapper.tsx` (lines 23–41)
- This is not a bug, but inconsistency makes global theme changes harder.

---

*Concerns audit: 2026-04-07*
