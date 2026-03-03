import { redirect, notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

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
      invoice={JSON.parse(JSON.stringify(invoice))}
      locale={locale}
    />
  )
}
