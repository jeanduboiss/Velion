import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAdminInvoices } from "@/lib/actions/invoices"
import { getAdminProjects } from "@/lib/actions/project-admin"
import { InvoicesAdminClient } from "./invoices-admin-client"

export default async function AdminInvoicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const [invoices, projects] = await Promise.all([
    getAdminInvoices(),
    getAdminProjects(),
  ])

  const t = await getTranslations({ locale, namespace: "admin.invoices" })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t("title")}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t("description")}
        </p>
      </div>

      <InvoicesAdminClient
        invoices={invoices.map((inv) => ({
          id: inv.id,
          invoice_number: inv.invoice_number,
          status: inv.status,
          issue_date: inv.issue_date.toISOString(),
          due_date: inv.due_date.toISOString(),
          total: inv.total.toString(),
          currency: inv.currency,
          project: inv.project,
        }))}
        projects={projects.map((p) => ({ id: p.id, project_name: p.project_name }))}
        locale={locale}
      />
    </div>
  )
}
