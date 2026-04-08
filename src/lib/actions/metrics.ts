'use server'

import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/prisma/client'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import type {
  MetricsPeriod,
  TrafficKPI,
  BehaviorMetrics,
  TopPage,
  DeviceBreakdown,
  ClarityDashboardData,
  ProjectForMetrics,
} from '@/types/metrics'

const CLARITY_API = 'https://www.clarity.ms/export-data/api/v1/project-live-insights'

/* ─── Date helpers ─── */

function getDateRange(period: MetricsPeriod): { startDate: string; endDate: string } {
  const days = { '7d': 7, '30d': 30, '90d': 90 }[period]
  const end = new Date()
  const start = new Date()
  start.setDate(start.getDate() - days)
  const fmt = (d: Date) => d.toISOString().split('T')[0]
  return { startDate: fmt(start), endDate: fmt(end) }
}

/* ─── Clarity API fetch ─── */

interface ClarityMetric {
  metricName: string
  information: Record<string, unknown>[]
}

async function fetchClarityInsights(
  token: string,
  period: MetricsPeriod,
): Promise<ClarityMetric[]> {
  const { startDate, endDate } = getDateRange(period)
  const url = `${CLARITY_API}?startDate=${startDate}&endDate=${endDate}`

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 0 }, // caching handled by unstable_cache below
  })

  if (!res.ok) throw new Error(`Clarity API error: ${res.status}`)
  return res.json() as Promise<ClarityMetric[]>
}

/* ─── Parse helpers ─── */

function findMetric(data: ClarityMetric[], name: string): Record<string, unknown> {
  return data.find((m) => m.metricName === name)?.information[0] ?? {}
}

function findMetricAll(data: ClarityMetric[], name: string): Record<string, unknown>[] {
  return data.find((m) => m.metricName === name)?.information ?? []
}

function num(v: unknown): number {
  if (v === null || v === undefined) return 0
  const n = typeof v === 'string' ? parseFloat(v) : Number(v)
  return isNaN(n) ? 0 : Math.round(n)
}

function pct(v: unknown): number {
  if (v === null || v === undefined) return 0
  const n = Number(v)
  return isNaN(n) ? 0 : Math.round(n)
}

function parseInsights(data: ClarityMetric[]): ClarityDashboardData {
  const traffic = findMetric(data, 'Traffic')
  const engagement = findMetric(data, 'EngagementTime')
  const scroll = findMetric(data, 'ScrollDepth')

  const sessions = num(traffic.totalSessionCount)
  const uniqueUsers = num(traffic.distinctUserCount)
  const pagesPerSession = pct(traffic.pagesPerSessionPercentage)

  // Engagement time is in ms → convert to seconds
  const totalTimeMs = num(engagement.totalTime)
  const avgTimeOnPage = sessions > 0 ? Math.round(totalTimeMs / sessions / 1000) : 0

  const kpis: TrafficKPI = {
    pageviews: sessions > 0 ? Math.round(sessions * Math.max(pagesPerSession / 100, 1)) : 0,
    sessions,
    uniqueUsers,
    bounceRate: sessions > 0 ? Math.round((1 - Math.min(pagesPerSession / 100, 1)) * 100) : 0,
    avgTimeOnPage,
  }

  const behavior: BehaviorMetrics = {
    avgScrollDepth: pct(scroll.averageScrollDepth),
    rageClicks: num(findMetric(data, 'RageClickCount').sessionsCount),
    deadClicks: num(findMetric(data, 'DeadClickCount').sessionsCount),
    excessiveScrolls: num(findMetric(data, 'ExcessiveScroll').sessionsCount),
  }

  // Top pages
  const topPages: TopPage[] = findMetricAll(data, 'PopularPages').map((p) => ({
    pagePath: String(p.url ?? p.pageTitle ?? '/'),
    pageviews: num(p.sessionCount ?? p.sessions),
    avgTimeOnPage: Math.round(num(p.averageTime ?? p.avgEngagementTime) / 1000),
    bounceRate: pct(p.bounceRate ?? p.bounceRatePercentage),
  }))

  // Devices
  const devices: DeviceBreakdown[] = findMetricAll(data, 'Device').map((d) => {
    const label = String(d.deviceType ?? d.device ?? '').toLowerCase()
    const deviceType: 'desktop' | 'mobile' | 'tablet' =
      label.includes('phone') || label.includes('mobile')
        ? 'mobile'
        : label.includes('tablet')
        ? 'tablet'
        : 'desktop'
    return {
      device: deviceType,
      sessions: num(d.sessionCount ?? d.sessions),
      percentage: pct(d.sessionPercentage ?? d.percentage),
    }
  })

  // Page titles as events proxy (Clarity doesn't have custom events in this endpoint)
  const events = findMetricAll(data, 'PageTitle').slice(0, 10).map((p) => ({
    eventName: String(p.pageTitle ?? p.title ?? ''),
    count: num(p.sessionCount ?? p.sessions),
    uniqueUsers: num(p.distinctUserCount ?? p.uniqueUsers ?? 0),
  }))

  // Page funnel from popular pages
  const pageFunnel = topPages.slice(0, 8).map((p, i, arr) => {
    const prev = arr[i - 1]?.pageviews ?? p.pageviews
    return {
      pagePath: p.pagePath,
      pageviews: p.pageviews,
      dropoffRate: prev > 0 ? Math.round(((prev - p.pageviews) / prev) * 100) : 0,
    }
  })

  return {
    kpis,
    kpisDelta: {},
    timeSeries: [], // not available in this endpoint
    behavior,
    behaviorDelta: {},
    topPages,
    devices,
    events,
    pageFunnel,
  }
}

/* ─── Cached fetch ─── */

const fetchProjectMetrics = unstable_cache(
  async (token: string, period: MetricsPeriod): Promise<ClarityDashboardData> => {
    const raw = await fetchClarityInsights(token, period)
    return parseInsights(raw)
  },
  ['project-metrics'],
  { revalidate: 10800 }, // 3h — respects 10 calls/day limit; Clarity pipeline has ~24-48h delay
)

/* ─── Public server actions ─── */

export async function getClientProjectsForMetrics(): Promise<ProjectForMetrics[]> {
  const profile = await getCurrentUserProfile()
  if (!profile) return []

  const where =
    profile.role === 'admin'
      ? { clarity_api_token: { not: null } }
      : { client_id: profile.id, clarity_api_token: { not: null } }

  const projects = await prisma.clientProject.findMany({
    where,
    select: {
      id: true,
      project_name: true,
      project_slug: true,
      logo_url: true,
      clarity_api_token: true,
    },
    orderBy: { project_name: 'asc' },
  })

  return projects
    .filter((p): p is typeof p & { clarity_api_token: string } => p.clarity_api_token !== null)
    .map((p) => ({
      id: p.id,
      project_name: p.project_name,
      project_slug: p.project_slug,
      logo_url: p.logo_url,
      clarity_project_id: p.clarity_api_token, // reuse type field name
    }))
}

export async function getProjectMetrics(
  projectSlug: string,
  period: MetricsPeriod,
): Promise<ClarityDashboardData | null> {
  const profile = await getCurrentUserProfile()
  if (!profile) return null

  const project = await prisma.clientProject.findUnique({
    where: { project_slug: projectSlug },
    select: { client_id: true, clarity_api_token: true },
  })

  if (!project?.clarity_api_token) return null
  if (profile.role !== 'admin' && project.client_id !== profile.id) return null

  return fetchProjectMetrics(project.clarity_api_token, period)
}
