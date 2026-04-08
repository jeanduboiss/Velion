"use client"

import { motion } from "framer-motion"
import { VelionCard } from "@/components/dashboard/velion-card"

interface Metric {
  label: string
  value: string | number
}

interface MetricsGridProps {
  metrics: Metric[]
}

const SPARKLINE_SETS: Array<[number, number][]> = [
  [[0,28],[10,18],[20,32],[30,20],[40,26],[50,14],[60,22]],
  [[0,20],[10,32],[20,24],[30,36],[40,28],[50,40],[60,30]],
  [[0,34],[10,22],[20,30],[30,18],[40,26],[50,34],[60,20]],
  [[0,18],[10,28],[20,16],[30,32],[40,24],[50,36],[60,28]],
]

function Sparkline({ index }: { index: number }) {
  const points = SPARKLINE_SETS[index % SPARKLINE_SETS.length]
  const pathD = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ")

  return (
    <svg
      viewBox="0 0 60 40"
      className="h-8 w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`sparkGrad${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff7a2e" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffaa33" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path
        d={pathD}
        fill="none"
        stroke={`url(#sparkGrad${index})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

const DELTAS = ["+12%", "+4", "+2", "+7"]
const DELTA_POSITIVE = [true, true, true, true]

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <motion.div
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {metrics.map((metric, i) => (
        <motion.div key={metric.label} variants={itemVariants}>
          <VelionCard className="p-5">
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/30 mb-2">
              {metric.label}
            </p>
            <p className="font-title text-2xl sm:text-3xl font-black text-white leading-none mb-3">
              {metric.value}
            </p>
            <div className="flex items-center justify-between mb-2">
              <span
                className={`text-xs font-medium ${
                  DELTA_POSITIVE[i] ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {DELTA_POSITIVE[i] ? "+" : ""}{DELTAS[i]}
              </span>
            </div>
            <Sparkline index={i} />
          </VelionCard>
        </motion.div>
      ))}
    </motion.div>
  )
}
