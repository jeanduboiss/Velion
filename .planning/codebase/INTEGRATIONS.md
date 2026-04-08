# External Integrations

**Analysis Date:** 2026-04-07

## APIs & External Services

### Supabase (Auth + Storage)
- **Purpose:** User authentication, session management, avatar file storage
- **SDK/Client:**
  - `@supabase/supabase-js` ^2.95.3 — base JS client
  - `@supabase/ssr` ^0.8.0 — SSR-safe session handling
- **Client files:**
  - `src/lib/supabase/client.ts` — browser client (`createBrowserClient`)
  - `src/lib/supabase/server.ts` — server client with cookie handling (`createServerClient`)
  - `src/lib/supabase/admin.ts` — service-role admin client (bypasses RLS)
  - `src/lib/supabase/middleware.ts` — session refresh in middleware
- **Auth:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public); `SUPABASE_SERVICE_ROLE_KEY` (server-only, admin ops)
- **Session:** Refreshed on every request via `updateSession()` in `src/middleware.ts`. Cookies transferred to intl middleware response to preserve token across the chain.
- **Storage bucket:** `avatars` — used by `src/app/api/avatar/upload/route.ts` and `src/app/api/avatar/delete/route.ts`. Upload/delete via admin client (service role) to bypass RLS.

### Stripe (Payment Processing)
- **Purpose:** Invoice payment via Stripe Checkout sessions
- **SDK:**
  - `stripe` ^20.4.0 — server SDK
  - `@stripe/stripe-js` ^8.8.0 — browser SDK (for redirect/checkout)
- **Client file:** `src/lib/stripe.ts` — lazy singleton, proxy-wrapped for safety
- **Auth:** `STRIPE_SECRET_KEY` (server), `STRIPE_WEBHOOK_SECRET` (webhook verification)
- **API routes:**
  - `src/app/api/stripe/webhook/route.ts` — receives Stripe events, verifies signature with `stripe.webhooks.constructEvent()`, marks invoices paid on `checkout.session.completed`
  - `src/app/api/stripe/success/route.ts` — post-payment success redirect handler
  - `src/app/api/stripe/cancel/route.ts` — post-payment cancel redirect handler
- **Server actions:** `src/lib/actions/stripe.ts` — `createCheckoutSession(invoiceId)` generates Checkout sessions with line items from invoice data. Admin-only.
- **Flow:** Admin creates checkout session → client receives shareable payment URL → Stripe redirects back → webhook marks invoice as `paid`

### Culqi (Alternative Payment Processor)
- **Purpose:** Invoice payment via Culqi (Peruvian payment gateway, supports PEN currency)
- **SDK:** No SDK — direct REST API calls to `https://api.culqi.com/v2`
- **Client file:** None — logic entirely in `src/app/api/culqi/charge/route.ts`
- **Auth:** `CULQI_SECRET_KEY` (server-only, `Authorization: Bearer` header)
- **Endpoint:** `POST /api/culqi/charge` — accepts `{ token, invoiceId, email }`, charges via Culqi `/charges`, marks invoice paid in Prisma on success
- **Currencies:** PEN or USD depending on invoice currency field

### Resend (Transactional Email)
- **Purpose:** Email campaign delivery and transactional emails
- **SDK:** `resend` ^6.9.3
- **Client file:** `src/lib/resend.ts` — lazy singleton via `getResend()`
- **Auth:** `RESEND_API_KEY`
- **Email templates:** Stored in DB (`EmailTemplate` Prisma model), composed with `@react-email/components` ^1.0.8
- **Server actions:** `src/lib/actions/email.ts` — manages templates (CRUD), campaigns, and sending. Admin-only via `requireAdmin()`.
- **Campaign model:** `EmailCampaign` Prisma model tracks send history

## Data Storage

### Databases

**PostgreSQL via Supabase:**
- Hosted on Supabase
- Connection via `DATABASE_URL` env var
- ORM: Prisma 7 with `PrismaPg` adapter (`@prisma/adapter-pg`) — bypasses Prisma's built-in connection pooler, uses direct PG connection
- Schema: `prisma/schema.prisma`
- Migrations: `prisma/migrations/`
- Client singleton: `src/lib/prisma/client.ts` — uses `globalThis` to prevent hot-reload connection leaks in development

### File Storage

**Supabase Storage:**
- Bucket: `avatars` — stores user profile images
- Operations via admin client (service role) to bypass RLS
- Upload: `POST /api/avatar/upload` — max 10MB, accepts JPG/PNG/WebP, upserts at path `{userId}.{ext}`
- Delete: `DELETE /api/avatar/delete`
- File paths are public URLs stored in `Profile.avatar_url` Prisma field

### Caching

- None detected. No Redis, Upstash, or in-memory cache layer.
- Next.js built-in caching (fetch cache, route segment cache) may apply implicitly.

## Authentication & Identity

**Provider:** Supabase Auth
- Implementation: Email/password (inferred from auth pages)
- Session: JWT stored in cookies, refreshed server-side on each request
- Roles: `user` | `admin` (stored in `Profile.role` Prisma field)
- Client flag: `Profile.is_client` boolean
- Permission helpers in `src/lib/auth/permissions.ts`:
  - `getCurrentUserProfile()` — fetches Profile linked to Supabase `auth.uid()`
  - `isAdmin()` / `requireAdmin()` — role checks
  - `isClient()` / `requireClient()` — client status checks
- Protected routes: `/dashboard`, `/profile`, `/admin` — middleware redirects to login if unauthenticated
- Authenticated users redirected away from auth pages (`/login`, `/register`)

## Monitoring & Observability

**Microsoft Clarity (Behavioral Analytics):**
- Component: `src/components/clarity-script.tsx`
- Loaded via `next/script` with `afterInteractive` strategy on public pages only
- Disabled on `/dashboard` routes — `clarity('stop')` called on navigation
- Project ID loaded from `SiteConfiguration` DB record (configurable by admin)
- Env var: None — ID stored in database (`SiteConfiguration` model)

**Error Tracking:**
- None detected (no Sentry, Datadog, or similar)

**Logs:**
- `console.error` for critical errors (e.g., middleware errors, Stripe signature failures)
- Audit log via `src/lib/audit.ts` — `logAudit()` called from server actions and API routes for admin operations (create/update/delete). Stored in DB (`AuditLog` Prisma model).

## CI/CD & Deployment

**Hosting:**
- Not explicitly declared. No Vercel config, Dockerfile, or deployment manifests detected.

**CI Pipeline:**
- None detected.

## Environment Configuration

**Required environment variables:**

| Variable | Scope | Purpose |
|----------|-------|---------|
| `DATABASE_URL` | Server | Supabase PostgreSQL connection string |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server | Supabase admin operations (bypass RLS) |
| `STRIPE_SECRET_KEY` | Server | Stripe API secret |
| `STRIPE_WEBHOOK_SECRET` | Server | Stripe webhook signature verification |
| `CULQI_SECRET_KEY` | Server | Culqi payment gateway secret |
| `RESEND_API_KEY` | Server | Resend email API key |

**Secrets location:**
- `.env` file (local development)
- Prisma CLI loads env via `dotenv/config` in `prisma.config.ts`

## Webhooks & Callbacks

**Incoming:**
- `POST /api/stripe/webhook` — Stripe events (signature-verified). Handles `checkout.session.completed` → marks invoice paid.

**Outgoing:**
- None explicitly configured (no webhook dispatch detected)

## Image Domains (next.config.ts)

Remote image patterns allowed in Next.js Image component:
- `images.unsplash.com`
- `source.unsplash.com`
- `picsum.photos`

Supabase Storage public URLs would need to be added here to use `next/image` with avatars.

---

*Integration audit: 2026-04-07*
