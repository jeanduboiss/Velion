# Testing Patterns

**Analysis Date:** 2026-04-07

## Test Framework

**Runner:**
- Playwright `^1.58.2`
- Config: `playwright.config.ts` (project root)

**Assertion Library:**
- `@playwright/test` built-in `expect`

**No unit test framework is configured.** There is no Vitest, Jest, or other unit/integration test runner. The only automated tests are Playwright e2e tests.

**Run Commands:**
```bash
pnpm exec playwright test              # Run all e2e tests
pnpm exec playwright test e2e/home.spec.ts  # Run a single spec
pnpm exec playwright test --ui         # Open Playwright UI mode
pnpm exec playwright show-report       # View HTML report after a run
```

The `playwright.config.ts` sets `webServer.reuseExistingServer: true`, so if `pnpm dev` is already running on port 3000, tests attach to it automatically.

## Playwright Configuration

**Base URL:** `http://localhost:3000`

**Projects (browsers):**
- `chromium` — Desktop Chrome
- `mobile-chrome` — Pixel 5 (412×915)

**Timeouts:**
- Global test timeout: 60 000 ms
- Navigation timeout: 30 000 ms
- Individual `expect` assertions: varies per call (default Playwright 5 000 ms unless overridden with `{ timeout: N }`)

**CI behavior:**
- `forbidOnly: true` in CI (prevents committed `test.only`)
- `retries: 2` in CI, `retries: 0` locally
- `workers: 1` in CI for stability

**Reporter:** `html` (generates `playwright-report/index.html`)

**Trace:** `on-first-retry` (captures trace on flaky retries for debugging)

## Test File Organization

**Location:** `e2e/` directory at project root (not co-located with source).

**Naming:** `[feature].spec.ts`

```
e2e/
├── home.spec.ts         # Public home page smoke tests
├── i18n.spec.ts         # Locale switching and lang attribute
├── navigation.spec.ts   # Navbar interactions
├── responsive.spec.ts   # Viewport-based layout checks
└── scroll.spec.ts       # Scroll behavior
```

No test fixtures directory, no page object models, no shared helpers.

## Test Structure

**Suite organization:**
```typescript
import { test, expect } from "@playwright/test"

test.describe("Feature Name", () => {
    test("specific behavior description", async ({ page }) => {
        await page.goto("/es")
        await page.waitForLoadState("networkidle")
        // assertions
    })
})
```

**Viewport override pattern** (used in `responsive.spec.ts`):
```typescript
const viewports = [
    { name: "mobile (375)", width: 375, height: 812 },
    { name: "desktop (1440)", width: 1440, height: 900 },
]

for (const vp of viewports) {
    test.describe(`Responsive: ${vp.name}`, () => {
        test.use({ viewport: { width: vp.width, height: vp.height } })

        test("no horizontal overflow", async ({ page }) => {
            await page.goto("/es", { waitUntil: "domcontentloaded" })
            const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
            const windowWidth = await page.evaluate(() => window.innerWidth)
            expect(scrollWidth).toBeLessThanOrEqual(windowWidth)
        })
    })
}
```

## What IS Tested

**Public home page (`/es`):**
- No critical JS console errors on load (filters out benign favicon/HMR/hydration errors)
- `<h1>` renders after dynamic import resolves
- `<header>` is visible
- `<footer>` is attached to DOM

**i18n:**
- `/es` sets `<html lang="es">`, `/en` sets `<html lang="en">`
- Language switcher button navigates from `/es` to `/en`
- Page `<title>` changes with locale (ES title differs from EN title)

**Navigation:**
- Menu button opens nav panel showing links (e.g., "Nosotros")
- Logo `<a>` href contains current locale segment

**Responsive layout (7 viewports: 320px → 1440px):**
- No horizontal overflow (`scrollWidth <= windowWidth`)
- `<h1>` renders
- `<footer>` is in DOM
- `<header>` is visible

**Scroll:**
- `document.body.scrollHeight > window.innerHeight` (page has scrollable content)
- `window.scrollY > 0` after keyboard PageDown presses

## What is NOT Tested

**No tests cover:**
- Dashboard routes (login required — no auth fixture/setup exists)
- All admin routes (`/dashboard/admin/*`, `/admin/*`)
- Server actions (no unit tests — zero test coverage on mutations)
- Prisma query correctness
- Stripe webhook handling (`/api/stripe/webhook`)
- Supabase auth flows (login, signup, OAuth, signOut)
- Email sending (Resend integration)
- Avatar upload/delete API routes
- Ticket CRUD operations
- Invoice creation and management
- Roadmap, changelog, docs, and metrics pages
- Settings update flows
- Error boundary behavior
- i18n completeness (missing translation keys)
- Middleware redirect logic (unauthenticated → login, authenticated → away from auth)

## Test Coverage Status

**Overall: Very low.** Only the public landing page (`/es`, `/en`) and basic navigation are covered. The entire authenticated dashboard, all server actions, and all API routes have zero automated test coverage.

**Test count:** 5 spec files, approximately 20 individual test cases, all e2e on the public home page.

**No coverage tooling** is configured (no Istanbul, c8, or Playwright coverage). Running `pnpm lint` only runs ESLint — there is no coverage report command.

## Running Tests

**Prerequisites:**
1. Install Playwright browsers (first time): `pnpm exec playwright install`
2. Ensure `DATABASE_URL` and Supabase env vars are set (tests hit the live dev server)
3. Dev server can be running or Playwright will start it via `webServer` config

**Full test run:**
```bash
pnpm exec playwright test
```

**Single file:**
```bash
pnpm exec playwright test e2e/responsive.spec.ts
```

**Headed mode (see browser):**
```bash
pnpm exec playwright test --headed
```

**View report after run:**
```bash
pnpm exec playwright show-report
```

## Adding New Tests

**Where to add:** Create `e2e/[feature].spec.ts`.

**For authenticated flows:** Playwright has no auth setup currently. To test dashboard pages, add a `globalSetup` that logs in and saves `storageState`, then reference it in `playwright.config.ts` under `use.storageState`. Example scaffolding does not yet exist in the repo.

**Pattern to follow:**
```typescript
import { test, expect } from "@playwright/test"

test.describe("Feature", () => {
    test("behavior description", async ({ page }) => {
        await page.goto("/es/dashboard/tickets")
        await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })
    })
})
```

**Dynamic import wait pattern** (needed for any section using `ssr: false`):
```typescript
// Hero and other sections use dynamic import with ssr: false
// Always wait with explicit timeout rather than waitForLoadState("networkidle")
await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })
```

**Console error filtering pattern** (used in `home.spec.ts`):
```typescript
const errors: string[] = []
page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text())
})
// after navigation:
const criticalErrors = errors.filter(
    (e) => !e.includes("favicon") && !e.includes("HMR") && !e.includes("hydration")
)
expect(criticalErrors).toHaveLength(0)
```

---

*Testing analysis: 2026-04-07*
