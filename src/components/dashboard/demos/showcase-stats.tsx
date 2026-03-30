'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { cn } from '@/lib/utils'

interface ShowcaseStatsProps {
  totalDemos: number
  totalIndustries: number
  totalTechStacks: number
  totalFavorites: number
}

function StatItem({ value, label, delay, accent = false }: { value: number; label: string; delay: number; accent?: boolean }) {
  const numRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = numRef.current
    if (!el) return
    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration: 1.2,
      delay,
      ease: 'power2.out',
      onUpdate: () => {
        if (el) el.textContent = Math.round(obj.val).toString()
      },
    })
  }, [value, delay])

  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        ref={numRef}
        className={cn(
          'font-title text-5xl font-black leading-none',
          accent ? 'accent-gradient-text' : 'text-white'
        )}
      >
        0
      </span>
      <span className="text-[10px] uppercase tracking-[0.14em] text-white/30">{label}</span>
    </div>
  )
}

export function ShowcaseStats({ totalDemos, totalIndustries, totalTechStacks, totalFavorites }: ShowcaseStatsProps) {
  const stats = [
    { value: totalDemos, label: 'Demos', accent: false },
    { value: totalIndustries, label: 'Industrias', accent: false },
    { value: totalTechStacks, label: 'Tecnologías', accent: false },
    { value: totalFavorites, label: 'Guardados', accent: true },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="grid grid-cols-2 md:grid-cols-4 border-y border-white/[0.05] py-8 mb-10"
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            'flex flex-col items-center gap-1 py-2 md:py-0',
            i > 0 && 'border-l border-white/[0.05]'
          )}
        >
          <StatItem value={stat.value} label={stat.label} delay={i * 0.12} accent={stat.accent} />
        </div>
      ))}
    </motion.div>
  )
}
