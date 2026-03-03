'use server'

import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'

export async function getAdminStats() {
  await requireAdmin()
  return cachedAdminStats()
}

const cachedAdminStats = unstable_cache(
  async () => {
    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    const [totalUsers, newThisMonth, activeClients, totalDemos] =
      await Promise.all([
        prisma.profile.count(),
        prisma.profile.count({
          where: { created_at: { gte: startOfMonth } },
        }),
        prisma.profile.count({
          where: { is_client: true },
        }),
        prisma.demo.count({
          where: { is_published: true },
        }),
      ])

    return { totalUsers, newThisMonth, activeClients, totalDemos }
  },
  ['admin-stats'],
  { revalidate: 60 }
)

export async function getSignupsOverTime(period: '7d' | '30d' | '90d') {
  await requireAdmin()
  return cachedSignupsOverTime(period)
}

const cachedSignupsOverTime = unstable_cache(
  async (period: '7d' | '30d' | '90d') => {
    const now = new Date()
    const daysMap = { '7d': 7, '30d': 30, '90d': 90 }
    const days = daysMap[period]
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

    const profiles = await prisma.profile.findMany({
      where: { created_at: { gte: startDate } },
      select: { created_at: true },
      orderBy: { created_at: 'asc' },
    })

    const grouped: Record<string, number> = {}
    for (
      let d = new Date(startDate);
      d <= now;
      d.setDate(d.getDate() + 1)
    ) {
      const key = d.toISOString().split('T')[0]
      grouped[key] = 0
    }
    for (const p of profiles) {
      const key = p.created_at.toISOString().split('T')[0]
      if (grouped[key] !== undefined) grouped[key]++
    }

    return Object.entries(grouped).map(([date, count]) => ({ date, count }))
  },
  ['signups-over-time'],
  { revalidate: 60 }
)

// --- Analytics Dashboard ---

function groupByDay(
  dates: Date[],
  startDate: Date,
  endDate: Date
): number[] {
  const grouped: Record<string, number> = {}
  for (
    let d = new Date(startDate);
    d <= endDate;
    d = new Date(d.getTime() + 86400000)
  ) {
    grouped[d.toISOString().split('T')[0]] = 0
  }
  for (const dt of dates) {
    const key = dt.toISOString().split('T')[0]
    if (grouped[key] !== undefined) grouped[key]++
  }
  return Object.values(grouped)
}

function groupDecimalsByDay(
  items: { date: Date; amount: number }[],
  startDate: Date,
  endDate: Date
): number[] {
  const grouped: Record<string, number> = {}
  for (
    let d = new Date(startDate);
    d <= endDate;
    d = new Date(d.getTime() + 86400000)
  ) {
    grouped[d.toISOString().split('T')[0]] = 0
  }
  for (const item of items) {
    const key = item.date.toISOString().split('T')[0]
    if (grouped[key] !== undefined) grouped[key] += item.amount
  }
  return Object.values(grouped)
}

function calcDelta(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return Math.round(((current - previous) / previous) * 1000) / 10
}

export interface AnalyticsMetric {
  key: string
  value: number
  delta: number
  sparkline: number[]
  prefix?: string
}

export interface FunnelStep {
  key: string
  value: number
  percentage: number
}

export interface Signal {
  type: 'success' | 'warning' | 'info' | 'error'
  messageKey: string
  messageArgs: Record<string, string | number>
  time: string
}

export interface EventRow {
  id: string
  action: string
  user: string
  avatarUrl: string | null
  detail: string
  entityType: string
  time: string
}

export interface AnalyticsDashboard {
  metrics: AnalyticsMetric[]
  funnel: FunnelStep[]
  signals: Signal[]
  events: EventRow[]
}

export async function getAnalyticsDashboard(): Promise<AnalyticsDashboard> {
  await requireAdmin()
  return cachedAnalyticsDashboard()
}

const cachedAnalyticsDashboard = unstable_cache(
  async (): Promise<AnalyticsDashboard> => {
  const now = new Date()
  const fourteenDaysAgo = new Date(now.getTime() - 14 * 86400000)
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 86400000)
  const sixtyDaysAgo = new Date(now.getTime() - 60 * 86400000)

  // --- Parallel data fetch ---
  const [
    totalUsers,
    usersCurrentPeriod,
    usersPrevPeriod,
    recentSignups,
    activeProjects,
    projectsCurrentPeriod,
    projectsPrevPeriod,
    recentProjects,
    openTickets,
    ticketsCurrentPeriod,
    ticketsPrevPeriod,
    recentTickets,
    paidInvoicesCurrent,
    paidInvoicesPrev,
    recentPaidInvoices,
    onboardingCompleted,
    activeClients,
    clientsWithProjects,
    recentAuditLogs,
    urgentTickets,
    overdueInvoices,
    newSignupsToday,
    recentCompletedProjects,
  ] = await Promise.all([
    // Users
    prisma.profile.count(),
    prisma.profile.count({ where: { created_at: { gte: thirtyDaysAgo } } }),
    prisma.profile.count({
      where: { created_at: { gte: sixtyDaysAgo, lt: thirtyDaysAgo } },
    }),
    prisma.profile.findMany({
      where: { created_at: { gte: fourteenDaysAgo } },
      select: { created_at: true },
      orderBy: { created_at: 'asc' },
    }),
    // Projects
    prisma.clientProject.count({ where: { is_active: true } }),
    prisma.clientProject.count({
      where: { created_at: { gte: thirtyDaysAgo } },
    }),
    prisma.clientProject.count({
      where: { created_at: { gte: sixtyDaysAgo, lt: thirtyDaysAgo } },
    }),
    prisma.clientProject.findMany({
      where: { created_at: { gte: fourteenDaysAgo } },
      select: { created_at: true },
      orderBy: { created_at: 'asc' },
    }),
    // Tickets
    prisma.ticket.count({ where: { status: 'open' } }),
    prisma.ticket.count({ where: { created_at: { gte: thirtyDaysAgo } } }),
    prisma.ticket.count({
      where: { created_at: { gte: sixtyDaysAgo, lt: thirtyDaysAgo } },
    }),
    prisma.ticket.findMany({
      where: { created_at: { gte: fourteenDaysAgo } },
      select: { created_at: true },
      orderBy: { created_at: 'asc' },
    }),
    // Revenue
    prisma.invoice.findMany({
      where: { status: 'paid', paid_at: { gte: thirtyDaysAgo } },
      select: { total: true },
    }),
    prisma.invoice.findMany({
      where: {
        status: 'paid',
        paid_at: { gte: sixtyDaysAgo, lt: thirtyDaysAgo },
      },
      select: { total: true },
    }),
    prisma.invoice.findMany({
      where: { status: 'paid', paid_at: { gte: fourteenDaysAgo } },
      select: { total: true, paid_at: true },
      orderBy: { paid_at: 'asc' },
    }),
    // Funnel
    prisma.profile.count({ where: { onboarding_completed: true } }),
    prisma.profile.count({ where: { is_client: true } }),
    prisma.clientProject.findMany({
      distinct: ['client_id'],
      select: { client_id: true },
    }),
    // Events + signals
    prisma.auditLog.findMany({
      orderBy: { created_at: 'desc' },
      take: 30,
      include: {
        user: {
          select: {
            full_name: true,
            email: true,
            avatar_url: true,
          },
        },
      },
    }),
    prisma.ticket.count({
      where: { priority: 'urgent', status: 'open' },
    }),
    prisma.invoice.count({
      where: { status: 'overdue' },
    }),
    prisma.profile.count({
      where: {
        created_at: {
          gte: new Date(now.getTime() - 86400000),
        },
      },
    }),
    prisma.clientProject.count({
      where: { status: 'live' },
    }),
  ])

  // --- Build metrics ---
  const revenueCurrent = paidInvoicesCurrent.reduce(
    (sum, inv) => sum + Number(inv.total),
    0
  )
  const revenuePrev = paidInvoicesPrev.reduce(
    (sum, inv) => sum + Number(inv.total),
    0
  )

  const metrics: AnalyticsMetric[] = [
    {
      key: 'activeUsers',
      value: totalUsers,
      delta: calcDelta(usersCurrentPeriod, usersPrevPeriod),
      sparkline: groupByDay(
        recentSignups.map((p) => p.created_at),
        fourteenDaysAgo,
        now
      ),
    },
    {
      key: 'activeProjects',
      value: activeProjects,
      delta: calcDelta(projectsCurrentPeriod, projectsPrevPeriod),
      sparkline: groupByDay(
        recentProjects.map((p) => p.created_at),
        fourteenDaysAgo,
        now
      ),
    },
    {
      key: 'openTickets',
      value: openTickets,
      delta: calcDelta(ticketsCurrentPeriod, ticketsPrevPeriod),
      sparkline: groupByDay(
        recentTickets.map((t) => t.created_at),
        fourteenDaysAgo,
        now
      ),
    },
    {
      key: 'revenue',
      value: revenueCurrent,
      delta: calcDelta(revenueCurrent, revenuePrev),
      sparkline: groupDecimalsByDay(
        recentPaidInvoices
          .filter((inv) => inv.paid_at !== null)
          .map((inv) => ({
            date: inv.paid_at!,
            amount: Number(inv.total),
          })),
        fourteenDaysAgo,
        now
      ),
      prefix: '$',
    },
  ]

  // --- Funnel ---
  const funnel: FunnelStep[] = [
    {
      key: 'signedUp',
      value: totalUsers,
      percentage: 100,
    },
    {
      key: 'onboardingDone',
      value: onboardingCompleted,
      percentage: totalUsers > 0
        ? Math.round((onboardingCompleted / totalUsers) * 100)
        : 0,
    },
    {
      key: 'activeClient',
      value: activeClients,
      percentage: totalUsers > 0
        ? Math.round((activeClients / totalUsers) * 100)
        : 0,
    },
    {
      key: 'hasProject',
      value: clientsWithProjects.length,
      percentage: totalUsers > 0
        ? Math.round((clientsWithProjects.length / totalUsers) * 100)
        : 0,
    },
  ]

  // --- Signals ---
  const signals: Signal[] = []

  if (newSignupsToday > 0) {
    signals.push({
      type: 'success',
      messageKey: 'newSignups',
      messageArgs: { count: newSignupsToday },
      time: new Date().toISOString(),
    })
  }
  if (urgentTickets > 0) {
    signals.push({
      type: 'error',
      messageKey: 'urgentTickets',
      messageArgs: { count: urgentTickets },
      time: new Date().toISOString(),
    })
  }
  if (overdueInvoices > 0) {
    signals.push({
      type: 'warning',
      messageKey: 'overdueInvoices',
      messageArgs: { count: overdueInvoices },
      time: new Date().toISOString(),
    })
  }
  if (recentCompletedProjects > 0) {
    signals.push({
      type: 'info',
      messageKey: 'liveProjects',
      messageArgs: { count: recentCompletedProjects },
      time: new Date().toISOString(),
    })
  }
  if (activeProjects > 0) {
    signals.push({
      type: 'info',
      messageKey: 'activeProjectsSignal',
      messageArgs: { count: activeProjects },
      time: new Date().toISOString(),
    })
  }

  // --- Event feed ---
  const events: EventRow[] = recentAuditLogs.slice(0, 20).map((log) => ({
    id: log.id,
    action: log.action,
    user: log.user.full_name || log.user.email || 'Unknown',
    avatarUrl: log.user.avatar_url,
    detail: log.entity_id ?? '',
    entityType: log.entity_type,
    time: log.created_at.toISOString(),
  }))

  return { metrics, funnel, signals, events }
  },
  ['analytics-dashboard'],
  { revalidate: 30 }
)
