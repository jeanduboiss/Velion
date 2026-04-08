'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { motion } from 'framer-motion'
import type { ClarityEvent } from '@/types/metrics'

interface MetricsEventsProps {
  events: ClarityEvent[]
  labels: { title: string; name: string; count: string; users: string }
  delay?: number
}

export function MetricsEvents({ events, labels, delay = 0 }: MetricsEventsProps) {
  if (events.length === 0) return null

  const top = events.slice(0, 8)
  const maxCount = Math.max(...top.map((e) => e.count), 1)

  const chartData = top.map((e) => ({
    name:
      e.eventName.length > 18
        ? e.eventName.slice(0, 15) + '…'
        : e.eventName,
    fullName: e.eventName,
    count: e.count,
    users: e.uniqueUsers,
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] h-full"
    >
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div className="px-5 py-4 border-b border-white/[0.04]">
        <h3 className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase">
          {labels.title}
        </h3>
      </div>

      {/* Bar chart */}
      <div className="h-[200px] px-2 pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="30%" layout="vertical">
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={90}
              tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              content={({ payload }) => {
                if (!payload?.length) return null
                const d = payload[0]?.payload as (typeof chartData)[0]
                return (
                  <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl px-3 py-2 shadow-xl text-left">
                    <p className="text-[11px] text-white/40 mb-1 font-mono truncate max-w-[180px]">
                      {d.fullName}
                    </p>
                    <p className="text-[15px] text-white font-bold">
                      {d.count.toLocaleString()}{' '}
                      <span className="text-[12px] text-white/40 font-normal">{labels.count}</span>
                    </p>
                    <p className="text-[11px] text-white/30">
                      {d.users.toLocaleString()} {labels.users}
                    </p>
                  </div>
                )
              }}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} animationDuration={900} animationBegin={300}>
              {chartData.map((entry, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={`rgba(244, 114, 182, ${0.25 + (entry.count / maxCount) * 0.75})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Mini list below chart */}
      <div className="divide-y divide-white/[0.04] mx-5 mt-2">
        {top.slice(0, 4).map((e, i) => (
          <motion.div
            key={e.eventName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay + 0.06 * i }}
            className="flex items-center gap-3 py-2.5"
          >
            <span className="size-1.5 rounded-full bg-[#f472b6]/50 shrink-0" />
            <span className="text-[12px] text-white/50 truncate font-mono flex-1 min-w-0 text-xs">
              {e.eventName}
            </span>
            <span className="text-[13px] text-white font-medium tabular-nums shrink-0">
              {e.count.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
