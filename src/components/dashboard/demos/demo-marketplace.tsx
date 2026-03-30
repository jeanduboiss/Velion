'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Search, X, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { VelionCard } from '@/components/dashboard/velion-card'
import { DemoCard } from './demo-card'
import { cn } from '@/lib/utils'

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
  tech_stack: string[]
  demo_type: string
  price_label: string | null
  is_featured: boolean
  _count?: { favorites: number }
}

interface DemoMarketplaceProps {
  demos: DemoData[]
  locale: string
  favoritedIds: string[]
  industries: string[]
  types: string[]
  techStacks: string[]
  featuredDemos: DemoData[]
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
}

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
}

export function DemoMarketplace({
  demos,
  locale,
  favoritedIds,
  industries,
  types,
  featuredDemos,
}: DemoMarketplaceProps) {
  const t = useTranslations('dashboard.demos')
  const [search, setSearch] = useState('')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  const filteredDemos = useMemo(() => {
    return demos.filter((demo) => {
      if (industryFilter !== 'all' && demo.industry !== industryFilter) return false
      if (typeFilter !== 'all' && demo.demo_type !== typeFilter) return false
      if (search) {
        const q = search.toLowerCase()
        const title = typeof demo.title === 'object' && demo.title ? JSON.stringify(demo.title).toLowerCase() : ''
        const desc = typeof demo.description === 'object' && demo.description ? JSON.stringify(demo.description).toLowerCase() : ''
        if (!demo.slug.includes(q) && !demo.industry.toLowerCase().includes(q) && !title.includes(q) && !desc.includes(q)) return false
      }
      return true
    })
  }, [demos, search, industryFilter, typeFilter])

  const hasFilters = search || industryFilter !== 'all' || typeFilter !== 'all'

  const clearFilters = () => {
    setSearch('')
    setIndustryFilter('all')
    setTypeFilter('all')
  }

  return (
    <div className="space-y-8">
      {/* Featured Section */}
      {featuredDemos.length > 0 && !hasFilters && (
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/40 font-medium">
              {t('marketplace.featured')}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {featuredDemos.map((demo) => (
              <DemoCard key={demo.id} demo={demo} locale={locale} isFavorited={favoritedIds.includes(demo.id)} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Search + Pill Filters */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.08} className="space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/25" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('marketplace.search')}
            className="pl-10 h-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff5500]/40 focus-visible:border-[#ff5500]/30 rounded-xl"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Industry pills */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setIndustryFilter('all')}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200',
              industryFilter === 'all'
                ? 'bg-white/[0.10] border-white/[0.16] text-white'
                : 'bg-white/[0.04] border-white/[0.06] text-white/40 hover:text-white/70 hover:border-white/[0.10]'
            )}
          >
            {t('filterAll')}
          </button>
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setIndustryFilter(ind === industryFilter ? 'all' : ind)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200',
                industryFilter === ind
                  ? 'bg-[#ff5500]/15 border-[#ff5500]/30 text-[#ff7a2e]'
                  : 'bg-white/[0.04] border-white/[0.06] text-white/40 hover:text-white/70 hover:border-white/[0.10]'
              )}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Type pills */}
        {types.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type === typeFilter ? 'all' : type)}
                className={cn(
                  'px-3 py-1 rounded-full text-[10px] font-medium border uppercase tracking-wider transition-all duration-200',
                  typeFilter === type
                    ? 'bg-white/[0.10] border-white/[0.16] text-white'
                    : 'bg-white/[0.03] border-white/[0.05] text-white/30 hover:text-white/50 hover:border-white/[0.08]'
                )}
              >
                {t(`types.${type}` as 'types.template')}
              </button>
            ))}
          </div>
        )}

        {/* Active filters summary */}
        {hasFilters && (
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-white/30">
              {filteredDemos.length} {filteredDemos.length === 1 ? 'resultado' : 'resultados'}
            </span>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-[11px] text-white/30 hover:text-white/60 transition-colors"
            >
              <X className="h-3 w-3" />
              {t('marketplace.clearFilters')}
            </button>
          </div>
        )}
      </motion.div>

      {/* Grid */}
      <div className="space-y-4">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.14}>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/40 font-medium">
              {hasFilters ? `${filteredDemos.length} resultados` : t('marketplace.allDemos')}
            </p>
          </div>
        </motion.div>

        {filteredDemos.length > 0 ? (
          <motion.div
            key={`${industryFilter}-${typeFilter}-${search}`}
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredDemos.map((demo) => (
              <motion.div key={demo.id} variants={cardVariants}>
                <DemoCard demo={demo} locale={locale} isFavorited={favoritedIds.includes(demo.id)} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <VelionCard className="py-20 flex items-center justify-center" glass bgPosition="50% 50%">
            <p className="text-white/30 text-sm relative z-10">{t('marketplace.noResults')}</p>
          </VelionCard>
        )}
      </div>
    </div>
  )
}
