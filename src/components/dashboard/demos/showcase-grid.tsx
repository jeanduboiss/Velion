'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ShowcaseCard } from './showcase-card'

interface DemoData {
  id: string
  slug: string
  industry: string
  type_label: string
  title: unknown
  description: unknown
  features: string[]
  thumbnail_url: string | null
  preview_url: string | null
  tech_stack?: string[]
  demo_type?: string
  price_label?: string | null
  is_featured?: boolean
  _count?: { favorites: number }
}

interface ShowcaseGridProps {
  demos: DemoData[]
  locale: string
  favoritedIds: string[]
  filterKey: string
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
}

export function ShowcaseGrid({ demos, locale, favoritedIds, filterKey }: ShowcaseGridProps) {
  if (demos.length === 0) {
    return (
      <div className="py-24 flex flex-col items-center justify-center border border-white/[0.05] rounded-2xl bg-white/[0.02]">
        <p className="text-zinc-600 text-sm">Sin resultados para los filtros seleccionados</p>
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={filterKey}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {demos.map((demo, i) => {
          // Bento: first card is wide (spans 2 cols)
          const isWide = i === 0

          return (
            <motion.div
              key={demo.id}
              variants={itemVariants}
              className={isWide ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <ShowcaseCard
                demo={demo}
                locale={locale}
                isFavorited={favoritedIds.includes(demo.id)}
                priority={i < 3}
                wide={isWide}
              />
            </motion.div>
          )
        })}
      </motion.div>
    </AnimatePresence>
  )
}
