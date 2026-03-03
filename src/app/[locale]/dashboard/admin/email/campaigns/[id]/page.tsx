import { redirect, notFound } from "next/navigation"

import { requireAdmin } from "@/lib/auth/permissions"
import { getCampaign } from "@/lib/actions/email"
import { CampaignDetailClient } from "./campaign-detail-client"

export default async function CampaignDetailPage({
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

  const campaign = await getCampaign(id)
  if (!campaign) notFound()

  return (
    <CampaignDetailClient
      campaign={JSON.parse(JSON.stringify(campaign))}
      locale={locale}
    />
  )
}
