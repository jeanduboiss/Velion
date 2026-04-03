'use client'

import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'
import { MousePointerClick, Mouse } from 'lucide-react'
import { motion } from 'framer-motion'
import type { BehaviorMetrics } from '@/types/metrics'

interface MetricsBehaviorCardsProps {
  behavior: BehaviorMetrics
  behaviorDelta: Partial<BehaviorMetrics>
  labels: {
    title: string
    scrollDepth: string
    rageClicks: string
    deadClicks: string
    excessiveScrolls: string
  }
  delay?: number
}

function RadialCard({
  label,
  value,
  color,
  delay,
}: {
  label: string
  value: number
  color: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] flex flex-col items-center overflow-hidden"
    >
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />
      <span className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase self-start mb-3">
        {label}
      </span>

      <div className="relative w-full h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="62%"
            outerRadius="88%"
            data={[{ value }]}
            startAngle={210}
            endAngle={-30}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar
              background={{ fill: 'rgba(255,255,255,0.04)' }}
              dataKey="value"
              angleAxisId={0}
              fill={color}
              cornerRadius={6}
              animationBegin={300}
              animationDuration={900}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
          <span className="text-[30px] font-bold text-white leading-none">{value}</span>
          <span className="text-[13px] text-white/30 mt-0.5">%</span>
        </div>
      </div>
    </motion.div>
  )
}

function CountCard({
  label,
  value,
  icon,
  color,
  delay,
}: {
  label: string
  value: number
  icon: React.ReactNode
  color: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] overflow-hidden"
    >
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />
      <div className="absolute right-3 bottom-3 opacity-[0.06]" style={{ color }}>
        <div className="[&>svg]:size-20">{icon}</div>
      </div>
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
        style={{ backgroundColor: color, opacity: 0.5 }}
      />
      <div className="relative z-10">
        <span className="text-[10px] font-semibold text-white/30 tracking-[0.15em] uppercase">
          {label}
        </span>
        <p
          className="text-[42px] font-bold leading-none mt-3 tracking-tight"
          style={{ color: value === 0 ? 'rgba(255,255,255,0.5)' : color }}
        >
          {value.toLocaleString()}
        </p>
        <p className="text-[11px] text-white/20 mt-2">
          {value === 0 ? 'Sin incidentes' : 'sesiones afectadas'}
        </p>
      </div>
    </motion.div>
  )
}

export function MetricsBehaviorCards({
  behavior,
  labels,
  delay = 0,
}: MetricsBehaviorCardsProps) {
  return (
    <>
      <RadialCard
        label={labels.scrollDepth}
        value={behavior.avgScrollDepth}
        color="#c084fc"
        delay={delay}
      />
      <CountCard
        label={labels.rageClicks}
        value={behavior.rageClicks}
        icon={<MousePointerClick />}
        color="#f87171"
        delay={delay + 0.08}
      />
      <CountCard
        label={labels.deadClicks}
        value={behavior.deadClicks}
        icon={<Mouse />}
        color="#a1a1aa"
        delay={delay + 0.16}
      />
    </>
  )
}
