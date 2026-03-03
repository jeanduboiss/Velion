import { Users, UserPlus, Building2, Layers } from 'lucide-react'
import { StatCard } from '@/components/dashboard/stat-card'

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
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title={labels.totalUsers}
        value={stats.totalUsers}
        icon={Users}
      />
      <StatCard
        title={labels.newThisMonth}
        value={stats.newThisMonth}
        icon={UserPlus}
      />
      <StatCard
        title={labels.activeClients}
        value={stats.activeClients}
        icon={Building2}
      />
      <StatCard
        title={labels.totalDemos}
        value={stats.totalDemos}
        icon={Layers}
      />
    </div>
  )
}
