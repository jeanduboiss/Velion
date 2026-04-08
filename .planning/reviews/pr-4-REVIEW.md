---
phase: pr-4
reviewed: 2026-04-07T00:00:00Z
depth: standard
files_reviewed: 28
files_reviewed_list:
  - src/app/api/culqi/charge/route.ts
  - src/app/[locale]/dashboard/invoices/culqi-button.tsx
  - src/app/[locale]/dashboard/invoices/invoices-client-view.tsx
  - src/app/[locale]/dashboard/layout.tsx
  - src/app/[locale]/dashboard/page.tsx
  - src/app/[locale]/dashboard/admin/audit/audit-table-client.tsx
  - src/app/[locale]/dashboard/admin/config/page.tsx
  - src/app/[locale]/dashboard/admin/docs/[projectId]/docs-admin-client.tsx
  - src/app/[locale]/dashboard/admin/email/campaigns/[id]/campaign-detail-client.tsx
  - src/app/[locale]/dashboard/admin/email/email-dashboard-client.tsx
  - src/app/[locale]/dashboard/admin/email/templates/templates-client.tsx
  - src/app/[locale]/dashboard/admin/invoices/[id]/invoice-detail-client.tsx
  - src/app/[locale]/dashboard/admin/invoices/invoices-admin-client.tsx
  - src/app/[locale]/dashboard/admin/invoices/new/invoice-form-client.tsx
  - src/app/[locale]/dashboard/admin/roadmap/roadmap-admin-client.tsx
  - src/app/[locale]/dashboard/admin/tickets/[id]/ticket-detail-admin-client.tsx
  - src/app/[locale]/dashboard/admin/tickets/tickets-admin-client.tsx
  - src/app/[locale]/dashboard/admin/users/users-table-client.tsx
  - src/app/[locale]/dashboard/documentation/[projectSlug]/documentation-client.tsx
  - src/app/[locale]/dashboard/metrics/metrics-dashboard.tsx
  - src/app/[locale]/dashboard/roadmap/roadmap-client.tsx
  - src/app/[locale]/dashboard/tickets/tickets-client.tsx
  - src/components/dashboard/dashboard-sidebar.tsx
  - src/lib/actions/admin.ts
  - src/lib/actions/demos.ts
  - src/lib/actions/documentation.ts
  - src/lib/actions/metrics.ts
  - src/lib/actions/project-admin.ts
  - src/lib/actions/tickets.ts
findings:
  critical: 3
  warning: 6
  info: 4
  total: 13
status: issues_found
---

# PR-4: Code Review Report

**Reviewed:** 2026-04-07
**Depth:** standard
**Files Reviewed:** 28
**Status:** issues_found

## Summary

This PR adds a Culqi payment gateway, a full dashboard admin section (tickets, invoices, roadmap, email campaigns, documentation, user management, metrics), and the supporting server actions. The architecture is sound — server actions are consistently guarded with `requireAdmin()` / `requireClient()`, Zod validation is applied in `project-admin.ts`, and payment processing in the Culqi route correctly scopes the invoice lookup to the authenticated user.

Three critical issues were found: an unscoped authorization gap in `documentation.ts` that lets any authenticated client read or write data belonging to other clients' projects, a stored XSS vector via `dangerouslySetInnerHTML` rendering unsanitized admin-authored HTML in `templates-client.tsx`, and a race condition in ticket numbering that will produce duplicate ticket numbers under concurrent load.

Six warnings cover silent error swallowing in `documentation.ts`, a missing `useEffect` cleanup that leaks a `<script>` element across navigations in `culqi-button.tsx`, unvalidated enum inputs passed directly to the database in several ticket mutation actions, and a few other edge cases.

---

## Critical Issues

### CR-01: Authorization gap — clients can read/write any project's documentation data

**File:** `src/lib/actions/documentation.ts:27-45, 48-79, 207-214, 289-316, 362-382, 407-428, 474-489, 632-665`

**Issue:** Every client-facing read function (`getOnboardingData`, `getResources`, `getLegalDocuments`, `getSectionsData`, `saveSectionFormAnswer`, `saveOnboardingAnswer`, `acceptLegalDocument`, `uploadClientFile`) calls `requireClient()` to verify the caller is authenticated but never checks that the supplied `projectId` belongs to that client. An authenticated client can pass any arbitrary UUID as `projectId` and read or mutate onboarding answers, legal documents, and resources belonging to other clients' projects.

**Fix:** Add a project ownership check after `requireClient()` in every function that accepts a `projectId` parameter:

```typescript
// Example fix for getOnboardingData — apply the same pattern to all other functions
export async function getOnboardingData(projectId: string) {
  const profile = await requireClient()

  // Verify ownership (admins can access any project)
  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  const sections = await prisma.onboardingSection.findMany({ ... })
  return sections
}
```

Apply the same pattern to: `saveOnboardingAnswer`, `getResources`, `getLegalDocuments`, `acceptLegalDocument`, `uploadClientFile`, `getSectionsData`, `saveSectionFormAnswer`.

---

### CR-02: Stored XSS via unsanitized HTML preview in email templates

**File:** `src/app/[locale]/dashboard/admin/email/templates/templates-client.tsx:199-202`

**Issue:** The preview dialog renders a raw HTML string stored in `body_html` via `dangerouslySetInnerHTML` without any sanitization:

```tsx
<div
  className="mt-4"
  dangerouslySetInnerHTML={{ __html: preview ?? "" }}
/>
```

`preview` is set directly from `template.body_html` which is admin-authored content stored in the database. While this is an admin-only route, a compromised admin account or a future bug allowing non-admin writes to templates would result in arbitrary script execution in any admin browser session. Additionally, if a CSRF attack can trigger template creation, the `body_html` field becomes a persistent XSS vector.

**Fix:** Sanitize with `DOMPurify` before rendering:

```tsx
import DOMPurify from 'dompurify'

// In the render:
<div
  className="mt-4"
  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(preview ?? "") }}
/>
```

Install `dompurify` and `@types/dompurify` if not already present. For server-rendered preview use `isomorphic-dompurify`.

---

### CR-03: Race condition — duplicate ticket numbers under concurrent requests

**File:** `src/lib/actions/tickets.ts:245-254`

**Issue:** Ticket numbers are assigned using a non-atomic read-then-write pattern:

```typescript
const ticketCount = await prisma.ticket.count({
  where: { project_id: data.project_id },
})

const ticket = await prisma.ticket.create({
  data: {
    number: ticketCount + 1,
    ...
  },
})
```

Two concurrent `createTicket` calls for the same project will both read the same count and produce tickets with identical `number` values, breaking the uniqueness guarantee and any display logic that relies on ticket numbers being unique per project.

**Fix:** Use a database-level sequence or perform the operation in a transaction that locks the count. With Prisma the simplest approach is a raw query or a `skipDuplicates` retry loop. The cleanest fix is to add a unique constraint on `(project_id, number)` in the schema and retry on conflict:

```typescript
// Option: use a serializable transaction
await prisma.$transaction(async (tx) => {
  const ticketCount = await tx.ticket.count({
    where: { project_id: data.project_id },
  })
  return tx.ticket.create({
    data: { number: ticketCount + 1, ... },
  })
}, { isolationLevel: 'Serializable' })
```

Alternatively, use a PostgreSQL sequence per project or a database-enforced auto-increment via `@default(autoincrement())` scoped per project.

---

## Warnings

### WR-01: Silent error swallowing in documentation actions loses diagnostic context

**File:** `src/lib/actions/documentation.ts:76, 105, 125, 137, 166, 186, 198, 242, 266, 278, 337, 356, 379, 402, 425, 443, 465, 513, 532, 551, 563, 594, 615, 627, 662`

**Issue:** Every catch block in `documentation.ts` discards the error entirely:

```typescript
} catch {
  return { success: false, error: 'Failed to save answer' }
}
```

When Prisma throws (e.g., a foreign key constraint violation, a unique constraint conflict, a connection failure), the actual error is silently swallowed. Debugging production failures requires guessing from generic messages like "Failed to save answer". This applies to 25+ catch blocks in this file.

**Fix:** Log the underlying error at minimum:

```typescript
} catch (err) {
  console.error('[saveOnboardingAnswer]', err)
  return { success: false, error: 'Failed to save answer' }
}
```

For operations where the caller could usefully distinguish error types (e.g., unique constraint violations vs. connection errors), propagate the message:

```typescript
} catch (err) {
  const msg = err instanceof Error ? err.message : 'Unknown error'
  console.error('[saveOnboardingAnswer]', err)
  return { success: false, error: msg }
}
```

---

### WR-02: Missing useEffect cleanup — script element leaked on navigation

**File:** `src/app/[locale]/dashboard/invoices/culqi-button.tsx:41-53`

**Issue:** The `useEffect` appends a `<script>` element to `document.head` but returns no cleanup function. When the user navigates away from a page with a `CulqiButton` and then returns, the early-return guard (`document.getElementById('culqi-script')`) prevents a duplicate script append but the `setReady(true)` call in the `onload` handler will execute on a stale closure if the component re-mounts before the first load completes, or the script element remains in the DOM forever:

```typescript
useEffect(() => {
  if (document.getElementById('culqi-script')) {
    setReady(true)
    return  // no cleanup
  }
  const script = document.createElement('script')
  // ...
  document.head.appendChild(script)
  // No return () => { document.head.removeChild(script) }
}, [])
```

**Fix:** Return a cleanup function that removes the script element when the component unmounts, and guard the `onload` callback against calling `setReady` after unmount:

```typescript
useEffect(() => {
  let mounted = true
  if (document.getElementById('culqi-script')) {
    setReady(true)
    return
  }
  const script = document.createElement('script')
  script.id = 'culqi-script'
  script.src = 'https://checkout.culqi.com/js/v4'
  script.async = true
  script.onload = () => { if (mounted) setReady(true) }
  document.head.appendChild(script)
  return () => { mounted = false }
}, [])
```

Note: Removing the script element on unmount would also reset the `ready` state on re-mount — decide whether the script should persist globally or be component-scoped.

---

### WR-03: Unvalidated string enum values written directly to the database (tickets)

**File:** `src/lib/actions/tickets.ts:283-306, 310-325, 328-343, 347-362`

**Issue:** `updateTicketStatus`, `updateTicketPriority`, `updateTicketCategory`, and `updateTicketType` accept plain `string` parameters and write them directly to Prisma without validating that they belong to the expected set of values:

```typescript
export async function updateTicketStatus(
  ticketId: string,
  status: string,      // <-- not validated
): Promise<...> {
  ...
  await prisma.ticket.update({
    where: { id: ticketId },
    data: { status },  // <-- goes straight to DB
  })
```

The constants `TICKET_STATUSES`, `TICKET_PRIORITIES`, `TICKET_CATEGORIES`, `TICKET_TYPES` are imported in other files but not checked in the actions themselves. Since these are server actions called from client components, a crafted request could write arbitrary strings into these fields.

**Fix:** Add an allowlist check before the update:

```typescript
import { TICKET_STATUSES } from '@/lib/tickets-constants'

export async function updateTicketStatus(ticketId: string, status: string) {
  if (!TICKET_STATUSES.includes(status as typeof TICKET_STATUSES[number])) {
    return { success: false, error: 'Invalid status value' }
  }
  // ... proceed
}
```

Apply the same pattern for `updateTicketPriority`, `updateTicketCategory`, and `updateTicketType`.

---

### WR-04: Invoice form allows submit with zero-amount items and no error feedback

**File:** `src/app/[locale]/dashboard/admin/invoices/new/invoice-form-client.tsx:87-101`

**Issue:** `handleSubmit` calls `createInvoice` regardless of whether the action returns an error. There is no `try/catch` or result inspection:

```typescript
function handleSubmit() {
  startTransition(async () => {
    await createInvoice({ ... })
    router.push(`/${locale}/dashboard/admin/invoices`)
    router.refresh()
  })
}
```

If `createInvoice` returns `{ success: false, error: '...' }`, the user is silently redirected to the invoice list without knowing the invoice was not created.

**Fix:**

```typescript
function handleSubmit() {
  startTransition(async () => {
    const result = await createInvoice({ ... })
    if (!result.success) {
      toast.error(result.error ?? t('createFailed'))
      return
    }
    router.push(`/${locale}/dashboard/admin/invoices`)
    router.refresh()
  })
}
```

---

### WR-05: Email campaign send has no error feedback in email-dashboard-client

**File:** `src/app/[locale]/dashboard/admin/email/email-dashboard-client.tsx:94-99`

**Issue:** The `handleSend` function calls `sendCampaign` without inspecting the result:

```typescript
function handleSend(campaignId: string) {
  startTransition(async () => {
    await sendCampaign(campaignId)
    router.refresh()
  })
}
```

If `sendCampaign` fails (e.g., Resend API error, missing recipients), the UI refreshes silently without informing the admin.

**Fix:**

```typescript
function handleSend(campaignId: string) {
  startTransition(async () => {
    const result = await sendCampaign(campaignId)
    if (!result?.success) {
      toast.error(result?.error ?? t('sendFailed'))
      return
    }
    router.refresh()
  })
}
```

---

### WR-06: Culqi charge route does not validate email format

**File:** `src/app/api/culqi/charge/route.ts:12-19`

**Issue:** The `email` field extracted from the request body is only checked for presence (`if (!token || !invoiceId || !email)`), then forwarded directly to the Culqi API without any format validation. An invalid or adversarially crafted email string is sent to the external payment processor. While Culqi will reject malformed values, this creates unnecessary error paths and leaks internal error messages from Culqi back to the client.

**Fix:** Add a basic format check before calling Culqi:

```typescript
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
if (!EMAIL_RE.test(email)) {
  return NextResponse.json({ error: 'Email inválido' }, { status: 400 })
}
```

---

## Info

### IN-01: Array index used as React key in invoice line items

**File:** `src/app/[locale]/dashboard/admin/invoices/new/invoice-form-client.tsx:194-235`

**Issue:** Line items in the invoice creation form use the array index `i` as the React key:

```tsx
{items.map((item, i) => (
  <div key={i} ...>
```

When items are removed via `removeItem(index)`, React uses the index to reconcile, causing input fields to retain previous values after a deletion from the middle of the list.

**Fix:** Use a stable unique identifier per item. Add a `id` field to `LineItem` and assign a value on creation:

```typescript
interface LineItem { id: string; description: string; quantity: number; unit_price: number }

function addItem() {
  setItems([...items, { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 }])
}
// Then: key={item.id}
```

---

### IN-02: Culqi public key read at click time instead of render time

**File:** `src/app/[locale]/dashboard/invoices/culqi-button.tsx:61-65`

**Issue:** `process.env.NEXT_PUBLIC_CULQI_PUBLIC_KEY` is accessed inside `handlePay` (called on click). While `NEXT_PUBLIC_*` values are baked in at build time and will always be available, the error toast ("Culqi no configurado") shown when the env var is missing gives the user no actionable information and is actually a build-time configuration error rather than a runtime one.

**Fix:** Validate the env var at module level or in the component body (not inside the event handler) and surface the issue early. Alternatively, disable the button when the key is absent:

```typescript
const PUBLIC_KEY = process.env.NEXT_PUBLIC_CULQI_PUBLIC_KEY ?? ''
// ...
disabled={loading || !ready || !PUBLIC_KEY}
```

---

### IN-03: Swallowed error in `rejectClientFile` — rejection reason parameter ignored

**File:** `src/lib/actions/documentation.ts:448-468`

**Issue:** `rejectClientFile` accepts a `_reason: string` parameter (prefixed with `_` to acknowledge it's unused) but neither stores it nor surfaces it to the client. If the business requirement is to inform the client why their file was rejected, this silently drops the information.

**Fix:** If rejection reason is intentionally not stored, remove the parameter from the signature to avoid misleading callers:

```typescript
export async function rejectClientFile(
  projectId: string,
  // reason: string  -- remove if unused
): Promise<ActionResult> {
```

If it should be stored, add a `rejection_reason` column to `LegalDocument` and persist the value.

---

### IN-04: `TicketsAdminClient` receives `adminUsers` prop but never uses it

**File:** `src/app/[locale]/dashboard/admin/tickets/tickets-admin-client.tsx:91-98`

**Issue:** The component signature declares `adminUsers: AdminUser[]` as a prop but the prop is never referenced in the component body:

```typescript
export function TicketsAdminClient({
  tickets,
  locale,
}: {
  tickets: AdminTicket[]
  adminUsers: AdminUser[]  // declared but destructured away
  locale: string
}) {
```

This is dead code that may confuse future maintainers and causes callers to fetch and serialize data unnecessarily.

**Fix:** Remove the `adminUsers` field from the props interface and the corresponding data-fetching in the parent page, unless there is an upcoming feature that will consume it.

---

_Reviewed: 2026-04-07_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
