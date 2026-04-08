import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'

import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { DashboardOverview } from '@/components/dashboard/overview/dashboard-overview'

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const displayName = profile.full_name?.split(" ")[0] || profile.email?.split("@")[0] || ""

  return <DashboardOverview userName={displayName} isAdmin={profile.role === 'admin'} />
}
