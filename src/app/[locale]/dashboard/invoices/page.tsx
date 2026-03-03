import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { getClientInvoices } from "@/lib/actions/invoices"
import { InvoicesClientView } from "./invoices-client-view"

export default async function ClientInvoicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const invoices = await getClientInvoices()
  const t = await getTranslations({ locale, namespace: "dashboard.invoices" })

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

      <InvoicesClientView
        invoices={JSON.parse(JSON.stringify(invoices))}
        locale={locale}
      />
    </div>
  )
}
