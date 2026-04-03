'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useCallback } from 'react'
import Image from 'next/image'
import { Clock, Activity } from 'lucide-react'
import { MetricsKpiCard } from './metrics-kpi-card'
import { MetricsTrafficChart } from './metrics-traffic-chart'
import { MetricsBehaviorCards } from './metrics-behavior-cards'
import { MetricsTopPages } from './metrics-top-pages'
import { MetricsDevices } from './metrics-devices'
import { MetricsEvents } from './metrics-events'
import { MetricsFunnel } from './metrics-funnel'
import type { ClarityDashboardData, MetricsPeriod, ProjectForMetrics } from '@/types/metrics'

const PERIODS: MetricsPeriod[] = ['7d', '30d', '90d']

interface MetricsDashboardProps {
  title: string
  projects: ProjectForMetrics[]
  selectedProjectSlug: string | null
  period: MetricsPeriod
  data: ClarityDashboardData | null
}

function formatSeconds(s: number): string {
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}m ${r}s`
}

function formatNum(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return n.toLocaleString()
}

export function MetricsDashboard({
  title,
  projects,
  selectedProjectSlug,
  period,
  data,
}: MetricsDashboardProps) {
  const t = useTranslations('dashboard.metrics')
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const navigate = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(updates).forEach(([k, v]) => params.set(k, v))
      router.push(`${pathname}?${params.toString()}`)
    },
    [router, pathname, searchParams],
  )

  const selectedProject = projects.find((p) => p.project_slug === selectedProjectSlug)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-white">{title}</h1>
          {data && (
            <p className="text-xs text-white/30 mt-1 flex items-center gap-1">
              <Clock className="size-3" />
              {t('dataDelay')}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Project selector */}
          {projects.length > 1 && (
            <div className="flex items-center bg-[#141414] border border-white/[0.06] rounded-xl p-1 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
              {projects.map((p) => (
                <button
                  key={p.project_slug}
                  onClick={() => navigate({ project: p.project_slug })}
                  className={`flex items-center gap-2 px-3 h-8 rounded-lg text-sm transition-all ${
                    selectedProjectSlug === p.project_slug
                      ? 'bg-white/[0.08] text-white font-semibold shadow-md shadow-black/30'
                      : 'text-white/40 hover:text-white/70 font-medium'
                  }`}
                >
                  {p.logo_url && (
                    <Image
                      src={p.logo_url}
                      alt={p.project_name}
                      width={16}
                      height={16}
                      className="rounded-sm size-4 object-cover"
                    />
                  )}
                  {p.project_name}
                </button>
              ))}
            </div>
          )}

          {/* Period selector */}
          <div className="flex items-center bg-[#141414] border border-white/[0.06] rounded-xl p-1 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
            {PERIODS.map((p) => (
              <button
                key={p}
                onClick={() => navigate({ period: p })}
                className={`px-4 h-8 rounded-lg text-sm transition-all ${
                  period === p
                    ? 'bg-white/[0.08] text-white font-semibold shadow-md shadow-black/30'
                    : 'text-white/40 hover:text-white/70 font-medium'
                }`}
              >
                {t(`period.${p}` as Parameters<typeof t>[0])}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* No project selected */}
      {!selectedProjectSlug && projects.length > 1 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
            <Activity className="size-6 text-white/30" />
          </div>
          <p className="text-white/30 text-sm">{t('selectProject')}</p>
        </div>
      )}

      {/* No projects configured */}
      {projects.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
            <Activity className="size-6 text-white/30" />
          </div>
          <p className="text-white/30 text-sm">{t('noProjectsConfigured')}</p>
          <p className="text-white/20 text-xs mt-1">{t('contactAdmin')}</p>
        </div>
      )}

      {/* No data yet */}
      {selectedProjectSlug && !data && projects.length > 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
            <Activity className="size-6 text-white/30" />
          </div>
          <p className="text-white/30 text-sm">{t('noData')}</p>
          {selectedProject && (
            <p className="text-white/20 text-xs mt-1">{selectedProject.project_name}</p>
          )}
        </div>
      )}

      {/* Dashboard content — Bento grid */}
      {data && (
        <div className="space-y-3">
          {/* Row 1: Traffic KPIs — 3 equal columns, bar chart inside each card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <MetricsKpiCard
              label={t('kpi.pageviews')}
              value={formatNum(data.kpis.pageviews)}
              color="#ff7a2e"
              chartType="bar"
              numericValue={data.kpis.pageviews}
              delta={data.kpisDelta.pageviews}
              delay={0}
            />
            <MetricsKpiCard
              label={t('kpi.sessions')}
              value={formatNum(data.kpis.sessions)}
              color="#f472b6"
              chartType="area"
              numericValue={data.kpis.sessions}
              delta={data.kpisDelta.sessions}
              delay={0.07}
            />
            <MetricsKpiCard
              label={t('kpi.uniqueUsers')}
              value={formatNum(data.kpis.uniqueUsers)}
              color="#4ade80"
              chartType="area"
              numericValue={data.kpis.uniqueUsers}
              delta={data.kpisDelta.uniqueUsers}
              delay={0.14}
            />
          </div>

          {/* Row 2: Bounce Rate (2col area) + Avg Time (1col bar) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <MetricsKpiCard
                label={t('kpi.bounceRate')}
                value={`${data.kpis.bounceRate}`}
                suffix="%"
                color="#fbbf24"
                chartType="area"
                numericValue={data.kpis.bounceRate}
                delta={data.kpisDelta.bounceRate}
                className="h-full"
                delay={0.21}
              />
            </div>
            <MetricsKpiCard
              label={t('kpi.avgTimeOnPage')}
              value={formatSeconds(data.kpis.avgTimeOnPage)}
              color="#34d399"
              chartType="area"
              numericValue={data.kpis.avgTimeOnPage}
              delta={data.kpisDelta.avgTimeOnPage}
              delay={0.28}
            />
          </div>

          {/* Traffic chart (only if timeSeries exists) */}
          {data.timeSeries.length > 0 && (
            <MetricsTrafficChart
              data={data.timeSeries}
              labels={{
                pageviews: t('kpi.pageviews'),
                sessions: t('kpi.sessions'),
                users: t('kpi.uniqueUsers'),
                title: t('traffic.title'),
                subtitle: t('traffic.subtitle'),
              }}
            />
          )}

          {/* Row 3: Behavior — 3 equal columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <MetricsBehaviorCards
              behavior={data.behavior}
              behaviorDelta={data.behaviorDelta}
              labels={{
                title: t('behavior.title'),
                scrollDepth: t('behavior.scrollDepth'),
                rageClicks: t('behavior.rageClicks'),
                deadClicks: t('behavior.deadClicks'),
                excessiveScrolls: t('behavior.excessiveScrolls'),
              }}
              delay={0.35}
            />
          </div>

          {/* Row 4: Top Pages (2col) + Devices (1col) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="lg:col-span-2">
              <MetricsTopPages
                pages={data.topPages}
                labels={{
                  title: t('topPages.title'),
                  page: t('topPages.page'),
                  views: t('topPages.views'),
                  time: t('topPages.time'),
                  bounce: t('topPages.bounce'),
                }}
                delay={0.42}
              />
            </div>
            <MetricsDevices
              devices={data.devices}
              labels={{
                title: t('devices.title'),
                desktop: t('devices.desktop'),
                mobile: t('devices.mobile'),
                tablet: t('devices.tablet'),
              }}
              delay={0.49}
            />
          </div>

          {/* Row 5: Events (1col) + Funnel (2col) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <MetricsEvents
              events={data.events}
              labels={{
                title: t('events.title'),
                name: t('events.name'),
                count: t('events.count'),
                users: t('events.users'),
              }}
              delay={0.56}
            />
            <div className="lg:col-span-2">
              <MetricsFunnel
                steps={data.pageFunnel}
                labels={{
                  title: t('funnel.title'),
                  dropoff: t('funnel.dropoff'),
                }}
                delay={0.63}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
