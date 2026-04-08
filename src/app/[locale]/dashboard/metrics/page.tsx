import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getClientProjectsForMetrics, getProjectMetrics } from '@/lib/actions/metrics'
import { MetricsDashboard } from './metrics-dashboard'
import type { MetricsPeriod } from '@/types/metrics'

export default async function MetricsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ project?: string; period?: string }>
}) {
  const { locale } = await params
  const { project: projectSlug, period = '30d' } = await searchParams

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== 'admin')) {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'dashboard.metrics' })
  const projects = await getClientProjectsForMetrics()

  const selectedSlug = projectSlug ?? (projects.length === 1 ? projects[0].project_slug : null)

  let data = null
  if (selectedSlug) {
    try {
      data = await getProjectMetrics(selectedSlug, period as MetricsPeriod)
    } catch {
      // BigQuery not configured yet — show empty state
    }
  }

  return (
    <MetricsDashboard
      title={t('title')}
      projects={projects}
      selectedProjectSlug={selectedSlug}
      period={period as MetricsPeriod}
      data={data}
    />
  )
}
