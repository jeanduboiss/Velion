import { redirect, notFound } from "next/navigation"

import { requireAdmin } from "@/lib/auth/permissions"
import { getInvoice } from "@/lib/actions/invoices"
import { InvoiceDetailClient } from "./invoice-detail-client"

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const invoice = await getInvoice(id)
  if (!invoice) notFound()

  return (
    <InvoiceDetailClient
      invoice={{
        id: invoice.id,
        invoice_number: invoice.invoice_number,
        status: invoice.status,
        issue_date: invoice.issue_date.toISOString(),
        due_date: invoice.due_date.toISOString(),
        subtotal: invoice.subtotal.toString(),
        tax_rate: invoice.tax_rate.toString(),
        tax_amount: invoice.tax_amount.toString(),
        total: invoice.total.toString(),
        currency: invoice.currency,
        notes: invoice.notes,
        paid_at: invoice.paid_at?.toISOString() ?? null,
        stripe_checkout_url: invoice.stripe_checkout_url,
        project: invoice.project,
        items: invoice.items.map((item) => ({
          id: item.id,
          description: item.description,
          quantity: item.quantity.toString(),
          unit_price: item.unit_price.toString(),
          amount: item.amount.toString(),
        })),
      }}
      locale={locale}
    />
  )
}
