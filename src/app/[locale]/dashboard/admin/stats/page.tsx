import { redirect } from "next/navigation"
import { getLocale } from "next-intl/server"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAnalyticsDashboard } from "@/lib/actions/stats"
import { AnalyticsClient } from "./analytics-client"

export default async function AdminStatsPage() {
  const locale = await getLocale()

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const data = await getAnalyticsDashboard()

  return (
    <AnalyticsClient
      metrics={data.metrics}
      funnel={data.funnel}
      signals={data.signals}
      events={data.events}
    />
  )
}
