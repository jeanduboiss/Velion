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
import type { TopPage } from '@/types/metrics'

interface MetricsTopPagesProps {
  pages: TopPage[]
  labels: { title: string; page: string; views: string; time: string; bounce: string }
  delay?: number
}

function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

export function MetricsTopPages({ pages, labels, delay = 0 }: MetricsTopPagesProps) {
  if (pages.length === 0) return null

  const chartData = pages.slice(0, 8).map((p) => ({
    name: p.pagePath === '/' ? 'Home' : p.pagePath.replace(/^\//, '').split('/')[0],
    fullPath: p.pagePath || '/',
    pageviews: p.pageviews,
    time: p.avgTimeOnPage,
    bounce: p.bounceRate,
  }))

  const maxViews = Math.max(...chartData.map((d) => d.pageviews), 1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] h-full"
    >
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div className="px-5 py-4 flex items-baseline justify-between border-b border-white/[0.04]">
        <h3 className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase">
          {labels.title}
        </h3>
        <span className="text-[11px] text-white/20 tabular-nums">{pages.length}</span>
      </div>

      {/* Bar chart */}
      <div className="h-[180px] px-2 pt-4 pb-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="30%">
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.25)', fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
              interval={0}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              content={({ payload }) => {
                if (!payload?.length) return null
                const d = payload[0]?.payload as (typeof chartData)[0]
                return (
                  <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-xl px-3 py-2 shadow-xl text-left">
                    <p className="text-[11px] text-white/40 mb-1 font-mono">{d.fullPath}</p>
                    <p className="text-[15px] text-white font-bold">
                      {d.pageviews.toLocaleString()}{' '}
                      <span className="text-[12px] text-white/40 font-normal">views</span>
                    </p>
                    <p className="text-[11px] text-white/30">{formatTime(d.time)} · {d.bounce}% bounce</p>
                  </div>
                )
              }}
            />
            <Bar dataKey="pageviews" radius={[4, 4, 0, 0]} animationDuration={900} animationBegin={300}>
              {chartData.map((entry, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={`rgba(255, 122, 46, ${0.3 + (entry.pageviews / maxViews) * 0.7})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table rows */}
      <div className="divide-y divide-white/[0.04] mt-1">
        {pages.slice(0, 6).map((p, i) => {
          const barPct = Math.round((p.pageviews / maxViews) * 100)
          return (
            <motion.div
              key={p.pagePath}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + 0.05 * i }}
              className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/[0.02] transition-colors group"
            >
              <span className="text-[11px] text-white/25 tabular-nums w-4 shrink-0">{i + 1}</span>
              <span className="text-[12px] text-white/60 truncate font-mono flex-1 min-w-0">
                {p.pagePath || '/'}
              </span>
              <div className="w-[80px] h-[3px] bg-white/[0.06] rounded-full overflow-hidden shrink-0 hidden md:block">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${barPct}%`, backgroundColor: '#ff7a2e' }}
                />
              </div>
              <span className="text-[13px] text-white font-medium tabular-nums shrink-0 w-14 text-right">
                {p.pageviews.toLocaleString()}
              </span>
              <span className="text-[11px] text-white/30 tabular-nums shrink-0 w-12 text-right hidden sm:block">
                {p.bounceRate}%
              </span>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
