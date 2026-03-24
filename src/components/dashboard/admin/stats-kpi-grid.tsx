import { InlineMetrics } from '@/components/dashboard/stat-card'

interface StatsKpiGridProps {
  stats: {
    totalUsers: number
    newThisMonth: number
    activeClients: number
    totalDemos: number
  }
  labels: {
    totalUsers: string
    newThisMonth: string
    activeClients: string
    totalDemos: string
  }
}

export function StatsKpiGrid({ stats, labels }: StatsKpiGridProps) {
  const metrics = [
    { label: labels.totalUsers, value: stats.totalUsers },
    { label: labels.newThisMonth, value: stats.newThisMonth },
    { label: labels.activeClients, value: stats.activeClients },
    { label: labels.totalDemos, value: stats.totalDemos },
  ]

  return (
    <div className="border-b border-white/[0.06]">
      <InlineMetrics metrics={metrics} />
    </div>
  )
}
