import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAdminProjects } from "@/lib/actions/project-admin"
import { InvoiceFormClient } from "./invoice-form-client"

export default async function NewInvoicePage({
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

  const projects = await getAdminProjects()
  const t = await getTranslations({ locale, namespace: "admin.invoices" })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t("createTitle")}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t("createDescription")}
        </p>
      </div>

      <InvoiceFormClient
        projects={JSON.parse(JSON.stringify(projects.map((p) => ({ id: p.id, project_name: p.project_name }))))}
        locale={locale}
      />
    </div>
  )
}
