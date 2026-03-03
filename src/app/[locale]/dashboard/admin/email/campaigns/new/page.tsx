import { redirect } from "next/navigation"

import { requireAdmin } from "@/lib/auth/permissions"
import { getTemplates } from "@/lib/actions/email"
import { NewCampaignClient } from "./new-campaign-client"

export default async function NewCampaignPage({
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

  const templates = await getTemplates()

  return (
    <NewCampaignClient
      templates={JSON.parse(JSON.stringify(templates))}
      locale={locale}
    />
  )
}
