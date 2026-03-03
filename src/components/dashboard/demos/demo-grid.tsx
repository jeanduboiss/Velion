'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import { DemoCard } from './demo-card'
import { cn } from '@/lib/utils'

interface DemoGridProps {
  demos: Array<{
    id: string
    slug: string
    industry: string
    type_label: string
    title: unknown
    description: unknown
    features: string[]
    thumbnail_url: string | null
    preview_url: string | null
    _count?: { favorites: number }
  }>
  locale: string
  favoritedIds: string[]
  industries: string[]
}

export function DemoGrid({
  demos,
  locale,
  favoritedIds,
  industries,
}: DemoGridProps) {
  const t = useTranslations('dashboard.demos')
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredDemos =
    activeFilter === 'all'
      ? demos
      : demos.filter((demo) => demo.industry === activeFilter)

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveFilter('all')}
        >
          <Badge
            className={cn(
              'cursor-pointer text-xs px-3 py-1.5 transition-all',
              activeFilter === 'all'
                ? 'accent-gradient text-white border-[#ff7a2e] hover:brightness-110'
                : 'bg-white/[0.04] text-white/40 border-white/[0.06] hover:bg-white/[0.08] hover:text-white/60'
            )}
          >
            {t('filterAll')}
          </Badge>
        </button>
        {industries.map((industry) => (
          <button
            key={industry}
            type="button"
            onClick={() => setActiveFilter(industry)}
          >
            <Badge
              className={cn(
                'cursor-pointer text-xs px-3 py-1.5 transition-all',
                activeFilter === industry
                  ? 'accent-gradient text-white border-[#ff7a2e] hover:brightness-110'
                  : 'bg-white/[0.04] text-white/40 border-white/[0.06] hover:bg-white/[0.08] hover:text-white/60'
              )}
            >
              {industry}
            </Badge>
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredDemos.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDemos.map((demo) => (
            <DemoCard
              key={demo.id}
              demo={demo}
              locale={locale}
              isFavorited={favoritedIds.includes(demo.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-white/30 text-sm">{t('noResults')}</p>
        </div>
      )}
    </div>
  )
}
