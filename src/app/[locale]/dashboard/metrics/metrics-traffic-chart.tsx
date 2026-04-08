'use client'

import { useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import type { TimeSeriesPoint } from '@/types/metrics'

interface MetricsTrafficChartProps {
  data: TimeSeriesPoint[]
  labels: { pageviews: string; sessions: string; users: string; title: string; subtitle: string }
}

const CHART_CONFIG: ChartConfig = {
  pageviews: { label: '', color: '#ff7a2e' },
  sessions: { label: '', color: '#f472b6' },
  uniqueUsers: { label: '', color: '#4ade80' },
}

type ChartKey = 'pageviews' | 'sessions' | 'uniqueUsers'
const CHART_KEYS: ChartKey[] = ['pageviews', 'sessions', 'uniqueUsers']

export function MetricsTrafficChart({ data, labels }: MetricsTrafficChartProps) {
  const [active, setActive] = useState<ChartKey>('pageviews')

  const chartData = data.map((p) => ({
    date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    pageviews: p.pageviews,
    sessions: p.sessions,
    uniqueUsers: p.uniqueUsers,
  }))

  const totals = {
    pageviews: data.reduce((a, b) => a + b.pageviews, 0),
    sessions: data.reduce((a, b) => a + b.sessions, 0),
    uniqueUsers: data.reduce((a, b) => a + b.uniqueUsers, 0),
  }

  const keyLabels: Record<ChartKey, string> = {
    pageviews: labels.pageviews,
    sessions: labels.sessions,
    uniqueUsers: labels.users,
  }

  return (
    <div className="relative bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div className="flex flex-col sm:flex-row">
        <div className="flex-1 px-6 py-5 border-b sm:border-b-0 sm:border-r border-white/[0.06]">
          <h3 className="text-[15px] font-semibold text-white">{labels.title}</h3>
          <p className="text-[13px] text-white/30 mt-0.5">{labels.subtitle}</p>
        </div>

        {CHART_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`relative flex flex-1 flex-col items-center justify-center gap-1 px-6 py-4 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/[0.06] transition-colors ${
              active === key ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
            }`}
          >
            {active === key && (
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ backgroundColor: CHART_CONFIG[key].color }}
              />
            )}
            <span className="text-[11px] text-white/40">{keyLabels[key]}</span>
            <span className="text-[24px] font-bold text-white leading-none tabular-nums tracking-tight">
              {totals[key].toLocaleString()}
            </span>
          </button>
        ))}
      </div>

      <div className="px-6 pt-4 pb-6">
        <ChartContainer
          config={CHART_CONFIG}
          className="aspect-auto h-[220px] w-full"
        >
          <AreaChart data={chartData} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="metrics-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CHART_CONFIG[active].color as string} stopOpacity={0.2} />
                <stop offset="95%" stopColor={CHART_CONFIG[active].color as string} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.2)' }}
              minTickGap={32}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="bg-[#1e1e1e] border-white/[0.08] text-white shadow-2xl rounded-lg"
                  labelClassName="text-white/50"
                  nameKey={active}
                />
              }
            />
            <Area
              type="monotone"
              dataKey={active}
              stroke={CHART_CONFIG[active].color as string}
              strokeWidth={2}
              fill="url(#metrics-area-grad)"
              dot={false}
            />
          </AreaChart>
        </ChartContainer>
      </div>
    </div>
  )
}
