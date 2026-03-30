'use client'

import { motion } from 'framer-motion'
import { VelionCard } from '@/components/dashboard/velion-card'

interface DemosHeaderProps {
  subtitle: string
  totalDemos: number
  totalIndustries: number
  totalFavorites: number
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
}

export function DemosHeader({ subtitle, totalDemos, totalIndustries, totalFavorites }: DemosHeaderProps) {
  return (
    <div className="grid lg:grid-cols-12 gap-5 mb-10">
      <motion.div className="lg:col-span-7" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
        <VelionCard className="h-full min-h-[160px] p-8 md:p-10 flex flex-col justify-between" glass bgPosition="30% 60%">
          <p className="text-[10px] uppercase tracking-[0.16em] text-white/25">{subtitle}</p>
          <p className="text-white/60 text-sm leading-relaxed max-w-lg mt-4">
            Explora demos reales de proyectos que hemos construido. Encuentra el estilo, la industria y el stack que mejor se adapta a tu negocio. Contáctanos y lo construimos para ti.
          </p>
        </VelionCard>
      </motion.div>

      <motion.div className="lg:col-span-5" variants={fadeUp} initial="hidden" animate="visible" custom={0.08}>
        <VelionCard className="h-full min-h-[160px] p-7 flex flex-col justify-between" bubbleOffset="top-right">
          <p className="text-[10px] uppercase tracking-[0.14em] text-white/25">En números</p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div>
              <p className="font-title text-4xl font-black text-white leading-none">{totalDemos}</p>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/30 mt-2">Demos</p>
            </div>
            <div>
              <p className="font-title text-4xl font-black text-white leading-none">{totalIndustries}</p>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/30 mt-2">Industrias</p>
            </div>
            <div>
              <p className="font-title text-4xl font-black leading-none accent-gradient-text">{totalFavorites}</p>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/30 mt-2">Guardados</p>
            </div>
          </div>
        </VelionCard>
      </motion.div>
    </div>
  )
}
