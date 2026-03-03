import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { requireAdmin } from "@/lib/auth/permissions"
import { getCampaigns, getTemplates } from "@/lib/actions/email"
import { EmailDashboardClient } from "./email-dashboard-client"

export default async function EmailPage({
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

  const [campaigns, templates] = await Promise.all([
    getCampaigns(),
    getTemplates(),
  ])

  return (
    <EmailDashboardClient
      campaigns={JSON.parse(JSON.stringify(campaigns))}
      templates={JSON.parse(JSON.stringify(templates))}
      locale={locale}
    />
  )
}
