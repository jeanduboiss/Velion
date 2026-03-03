'use client'

import { useState, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { Search, Grid3X3, List, X, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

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
    <div className="space-y-6">
      {/* Featured Section */}
      {featuredDemos.length > 0 && !hasFilters && (
        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Star className="h-4 w-4 text-yellow-400" />
            {t('marketplace.featured')}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {featuredDemos.map((demo) => (
              <DemoCard key={demo.id} demo={demo} locale={locale} isFavorited={favoritedIds.includes(demo.id)} />
            ))}
          </div>
        </div>
      )}

      {/* Search + Filters Bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('marketplace.search')}
            className="pl-9 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]"
          />
        </div>
        <Select value={industryFilter} onValueChange={setIndustryFilter}>
          <SelectTrigger className="w-[160px] bg-white/[0.04] border-white/[0.08] text-white">
            <SelectValue placeholder={t('marketplace.filters')} />
          </SelectTrigger>
          <SelectContent className="bg-[#1e2028] border-white/[0.08]">
            <SelectItem value="all" className="text-white/80">{t('filterAll')}</SelectItem>
            {industries.map((ind) => (
              <SelectItem key={ind} value={ind} className="text-white/80">{ind}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[160px] bg-white/[0.04] border-white/[0.08] text-white">
            <SelectValue placeholder={t('marketplace.type')} />
          </SelectTrigger>
          <SelectContent className="bg-[#1e2028] border-white/[0.08]">
            <SelectItem value="all" className="text-white/80">{t('filterAll')}</SelectItem>
            {types.map((type) => (
              <SelectItem key={type} value={type} className="text-white/80">
                {t(`types.${type}` as 'types.template')}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode('grid')}
            className={cn('h-9 w-9', viewMode === 'grid' ? 'text-white bg-white/[0.08]' : 'text-white/30')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode('list')}
            className={cn('h-9 w-9', viewMode === 'list' ? 'text-white bg-white/[0.08]' : 'text-white/30')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Active filters */}
      {hasFilters && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/30">{filteredDemos.length} results</span>
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-6 px-2 text-xs text-white/40 hover:text-white">
            <X className="h-3 w-3 mr-1" />
            {t('marketplace.clearFilters')}
          </Button>
        </div>
      )}

      {/* All Demos */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">{t('marketplace.allDemos')}</h2>
        {filteredDemos.length > 0 ? (
          <div className={cn(
            'gap-5',
            viewMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col'
          )}>
            {filteredDemos.map((demo) => (
              <DemoCard key={demo.id} demo={demo} locale={locale} isFavorited={favoritedIds.includes(demo.id)} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-white/30 text-sm">{t('marketplace.noResults')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
