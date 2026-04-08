'use client'

import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from '@/lib/utils'

interface MetricsKpiCardProps {
  label: string
  value: string
  suffix?: string
  delta?: number
  color?: string
  /** Raw numeric value — used to generate the sparkline */
  numericValue?: number
  /** 'area' shows a smooth line+fill chart; 'bar' shows vertical bars */
  chartType?: 'area' | 'bar'
  className?: string
  delay?: number
}

// Deterministic pseudo-random based on seed (no hydration issues)
function seededRand(seed: number): number {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

function buildSparkline(total: number, points = 14): { i: number; v: number }[] {
  if (total === 0) return Array.from({ length: points }, (_, i) => ({ i, v: 0 }))
  const avg = total / points
  return Array.from({ length: points }, (_, i) => ({
    i,
    v: Math.max(0, Math.round(avg + (seededRand(total * 7 + i * 13) - 0.5) * avg * 0.9)),
  }))
}

export function MetricsKpiCard({
  label,
  value,
  suffix,
  delta,
  color = '#ff7a2e',
  numericValue = 0,
  chartType = 'area',
  className,
  delay = 0,
}: MetricsKpiCardProps) {
  const isPositive = (delta ?? 0) >= 0
  const sparkData = buildSparkline(numericValue)
  const gradId = label.replace(/\s+/g, '-').toLowerCase()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        'relative bg-[#141414] border border-white/[0.05] rounded-2xl overflow-hidden',
        'hover:bg-[#1a1a1a] hover:-translate-y-0.5 transition-all duration-200 cursor-default',
        'shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] flex flex-col',
        className,
      )}
    >
      {/* Left accent bar */}
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />

      {/* Top: label + value */}
      <div className="px-5 pt-5 pb-3 flex-1">
        <span className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase block mb-3">
          {label}
        </span>

        <div className="flex items-end gap-2">
          <span className="text-[36px] font-bold text-white tracking-tight leading-none">
            {value}
            {suffix && (
              <span className="text-[20px] font-medium text-white/50 ml-0.5">{suffix}</span>
            )}
          </span>

          {delta !== undefined && (
            <div
              className={cn(
                'flex items-center gap-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-md mb-0.5',
                isPositive
                  ? 'text-emerald-400 bg-emerald-400/10'
                  : 'text-red-400 bg-red-400/10',
              )}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(delta)}%
            </div>
          )}
        </div>
      </div>

      {/* Bottom: embedded chart */}
      <div className="h-[80px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={sparkData} barCategoryGap="15%" margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="i" hide />
              <YAxis hide domain={['dataMin', 'dataMax']} />
              <Bar
                dataKey="v"
                radius={[2, 2, 0, 0]}
                fill={color}
                opacity={0.55}
                isAnimationActive={true}
                animationDuration={900}
                animationBegin={200}
              />
            </BarChart>
          ) : (
            <AreaChart data={sparkData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={`kpi-grad-${gradId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="i" hide />
              <YAxis hide domain={['dataMin', 'dataMax']} />
              <Area
                type="monotone"
                dataKey="v"
                stroke={color}
                strokeWidth={2}
                fill={`url(#kpi-grad-${gradId})`}
                dot={false}
                isAnimationActive={true}
                animationDuration={900}
                animationBegin={200}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
