---
phase: pr-4
fixed_at: 2026-04-07T00:00:00Z
review_path: .planning/reviews/pr-4-REVIEW.md
iteration: 1
findings_in_scope: 9
fixed: 9
skipped: 0
status: all_fixed
---

# PR-4: Code Review Fix Report

**Fixed at:** 2026-04-07
**Source review:** .planning/reviews/pr-4-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 9
- Fixed: 9
- Skipped: 0

## Fixed Issues

### CR-01: Authorization gap — clients can read/write any project's documentation data

**Files modified:** `src/lib/actions/documentation.ts`
**Commit:** 375cbb4
**Applied fix:** Added ownership check `prisma.clientProject.findFirst({ where: { id: projectId, client_id: profile.id } })` after `requireClient()` in all eight client-facing functions that accept `projectId`: `getOnboardingData`, `saveOnboardingAnswer`, `getResources`, `getLegalDocuments`, `acceptLegalDocument`, `uploadClientFile`, `getSectionsData`. For `saveSectionFormAnswer` (which uses `clientId` instead of `projectId`), added a check that `profile.id === clientId`. Admins bypass all checks via `profile.role !== 'admin'` guard.

---

### CR-02: Stored XSS via unsanitized HTML preview in email templates

**Files modified:** `src/app/[locale]/dashboard/admin/email/templates/templates-client.tsx`, `package.json`, `pnpm-lock.yaml`
**Commit:** 8027268
**Applied fix:** Installed `dompurify` package and imported `DOMPurify` in `templates-client.tsx`. Wrapped `dangerouslySetInnerHTML` value with `DOMPurify.sanitize(preview ?? "")`.

---

### CR-03: Race condition — duplicate ticket numbers under concurrent requests

**Files modified:** `src/lib/actions/tickets.ts`
**Commit:** a5bf90e
**Applied fix:** Wrapped the `ticket.count` + `ticket.create` sequence in `prisma.$transaction(async (tx) => { ... }, { isolationLevel: 'Serializable' })` so both operations run atomically, preventing duplicate ticket numbers under concurrent requests.

---

### WR-01: Silent error swallowing in documentation actions loses diagnostic context

**Files modified:** `src/lib/actions/documentation.ts`
**Commit:** 6793b1a
**Applied fix:** Replaced all 25 bare `catch {}` blocks with `catch (err) { console.error('[functionName]', err); return { success: false, error: '...' } }`, naming each with the function it wraps for easy log attribution.

---

### WR-02: Missing useEffect cleanup — script element leaked on navigation

**Files modified:** `src/app/[locale]/dashboard/invoices/culqi-button.tsx`
**Commit:** d5596b3
**Applied fix:** Added `let mounted = true` at the top of the effect, changed `script.onload` to `() => { if (mounted) setReady(true) }`, and added `return () => { mounted = false }` as the cleanup in both branches (early-return and append paths).

---

### WR-03: Unvalidated string enum values written directly to the database (tickets)

**Files modified:** `src/lib/actions/tickets.ts`
**Commit:** 6421c6f
**Applied fix:** Added allowlist check at the top of each of the four functions — `updateTicketStatus`, `updateTicketPriority`, `updateTicketCategory`, `updateTicketType` — using the already-imported constants `TICKET_STATUSES`, `TICKET_PRIORITIES`, `TICKET_CATEGORIES`, `TICKET_TYPES`. Returns `{ success: false, error: 'Invalid X value' }` immediately if the value is not in the allowlist.

---

### WR-04: Invoice form allows submit with zero-amount items and no error feedback

**Files modified:** `src/app/[locale]/dashboard/admin/invoices/new/invoice-form-client.tsx`
**Commit:** 8f213a5
**Applied fix:** Added `import { toast } from "sonner"`. Changed `await createInvoice(...)` to capture the return value in `result`, then checks `if (!result?.success)` and calls `toast.error(result?.error ?? t('createFailed'))` before returning early. Only navigates away on success.

---

### WR-05: Email campaign send has no error feedback in email-dashboard-client

**Files modified:** `src/app/[locale]/dashboard/admin/email/email-dashboard-client.tsx`
**Commit:** eb6fe6d
**Applied fix:** Added `import { toast } from "sonner"`. Changed `handleSend` to capture `sendCampaign` result, check `result?.success`, and call `toast.error(result?.error ?? t('sendFailed'))` on failure before returning early. Only refreshes the router on success.

---

### WR-06: Culqi charge route does not validate email format

**Files modified:** `src/app/api/culqi/charge/route.ts`
**Commit:** c2d549a
**Applied fix:** Added regex check `const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/` immediately after the presence check. Returns `NextResponse.json({ error: 'Email inválido' }, { status: 400 })` if the email does not match.

---

_Fixed: 2026-04-07_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_
