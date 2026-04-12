'use client'

import { motion } from 'framer-motion'
import type { MetricsFunnelStep } from '@/types/metrics'

interface MetricsFunnelProps {
  steps: MetricsFunnelStep[]
  labels: { title: string; dropoff: string }
  delay?: number
}

export function MetricsFunnel({ steps, labels, delay = 0 }: MetricsFunnelProps) {
  if (steps.length === 0) return null

  const maxViews = steps[0]?.pageviews ?? 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] h-full overflow-hidden"
    >
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />
      <h3 className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase mb-5">
        {labels.title}
      </h3>

      <div className="space-y-3">
        {steps.map((step, i) => {
          const widthPct = maxViews > 0 ? Math.round((step.pageviews / maxViews) * 100) : 0
          const isFirst = i === 0

          return (
            <motion.div
              key={step.pagePath}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: delay + i * 0.07 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="text-[10px] font-bold tabular-nums shrink-0 w-4 text-center"
                    style={{ color: isFirst ? '#ff7a2e' : 'rgba(255,255,255,0.25)' }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-[12px] text-white/50 font-mono truncate">
                    {step.pagePath || '/'}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-2">
                  <span className="text-[13px] text-white font-medium tabular-nums">
                    {step.pageviews.toLocaleString()}
                  </span>
                  {i > 0 && step.dropoffRate > 0 && (
                    <span className="text-[11px] text-red-400/70 tabular-nums font-medium">
                      −{step.dropoffRate}%
                    </span>
                  )}
                </div>
              </div>

              <div className="h-[6px] bg-white/[0.05] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${widthPct}%` }}
                  transition={{ duration: 0.7, delay: delay + i * 0.07 + 0.2, ease: 'easeOut' }}
                  style={{
                    background: isFirst
                      ? 'linear-gradient(90deg, #ff7a2e, #ff5500)'
                      : `rgba(255, 122, 46, ${0.2 + widthPct / 100 * 0.5})`,
                  }}
                />
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Summary */}
      {steps.length >= 2 && (
        <div className="mt-5 pt-4 border-t border-white/[0.05] flex items-center justify-between">
          <span className="text-[11px] text-white/25">Conversión total</span>
          <span className="text-[14px] font-bold text-white">
            {steps[0]
              ? Math.round(
                  ((steps[steps.length - 1]?.pageviews ?? 0) / steps[0].pageviews) * 100,
                )
              : 0}
            %
          </span>
        </div>
      )}
    </motion.div>
  )
}
