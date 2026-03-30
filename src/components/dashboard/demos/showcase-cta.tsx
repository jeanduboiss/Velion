'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { VelionCard } from '@/components/dashboard/velion-card'

interface ShowcaseCTAProps {
  locale: string
}

export function ShowcaseCTA({ locale }: ShowcaseCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mt-14"
    >
      <VelionCard className="overflow-hidden" glass bgPosition="60% 40%">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 p-10 md:p-14">
          <div className="max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-3">¿Listo para empezar?</p>
            <h2 className="font-title text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              Construimos tu demo<br />a medida.
            </h2>
            <p className="text-white/45 text-sm leading-relaxed">
              Elige el estilo que más te gusta y contáctanos. Te entregamos una demo funcional de tu producto en tiempo récord.
            </p>
          </div>

          <a
            href={`/${locale}#contact`}
            className="flex-shrink-0 inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-sm font-semibold bg-[#ff5500] text-white hover:bg-[#ff6a1a] transition-all duration-300 shadow-[0_0_30px_rgba(255,85,0,0.25)] hover:shadow-[0_0_40px_rgba(255,85,0,0.35)]"
          >
            Hablemos
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </VelionCard>
    </motion.div>
  )
}
