import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
}

export function StatCard({ title, value, icon: Icon, description }: StatCardProps) {
  return (
    <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff7a2e]/10">
          <Icon className="h-5 w-5 accent-gradient-text" />
        </div>
      </div>
      <div>
        <p className="text-3xl font-title font-black tracking-tight text-white">
          {value}
        </p>
        <p className="text-sm text-white/40 mt-1">{title}</p>
      </div>
      {description && (
        <p className="text-xs text-white/25 leading-relaxed">{description}</p>
      )}
    </div>
  )
}
