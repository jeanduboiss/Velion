'use client'

import { useState, useTransition } from 'react'
import type { ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getSignupsOverTime } from '@/lib/actions/stats'

type Period = '7d' | '30d' | '90d'

interface StatsChartProps {
  initialData: { date: string; count: number }[]
}

export function StatsChart({ initialData }: StatsChartProps) {
  const t = useTranslations('admin.stats')
  const [data, setData] = useState(initialData)
  const [period, setPeriod] = useState<Period>('30d')
  const [isPending, startTransition] = useTransition()

  function handlePeriodChange(value: string) {
    const newPeriod = value as Period
    setPeriod(newPeriod)
    startTransition(async () => {
      const result = await getSignupsOverTime(newPeriod)
      setData(result)
    })
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  const hasData = data.some((d) => d.count > 0)

  return (
    <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-title font-bold text-white">
          {t('chart.title')}
        </h3>
        <Select value={period} onValueChange={handlePeriodChange}>
          <SelectTrigger className="w-[130px] bg-white/[0.04] border-white/[0.05] text-white text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[#1a1a1a] border-white/[0.05]">
            <SelectItem value="7d" className="text-white/80 focus:bg-white/[0.06] focus:text-white">
              {t('period.7d')}
            </SelectItem>
            <SelectItem value="30d" className="text-white/80 focus:bg-white/[0.06] focus:text-white">
              {t('period.30d')}
            </SelectItem>
            <SelectItem value="90d" className="text-white/80 focus:bg-white/[0.06] focus:text-white">
              {t('period.90d')}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Chart */}
      <div className={`h-[320px] ${isPending ? 'opacity-50' : 'opacity-100'} transition-opacity`}>
        {!hasData ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-white/40">{t('chart.noData')}</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="signupGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff7a2e" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#ff7a2e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
                tickLine={false}
                dy={8}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  padding: '8px 12px',
                }}
                labelStyle={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}
                itemStyle={{ color: '#ff7a2e', fontSize: 13, fontWeight: 600 }}
                labelFormatter={(label: ReactNode) => formatDate(String(label))}
                formatter={(value) => [String(value ?? 0), t('chart.signups')]}
                cursor={{ stroke: 'rgba(255,122,46,0.2)' }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#ff7a2e"
                strokeWidth={2}
                fill="url(#signupGradient)"
                dot={false}
                activeDot={{
                  r: 5,
                  fill: '#ff7a2e',
                  stroke: '#141414',
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
