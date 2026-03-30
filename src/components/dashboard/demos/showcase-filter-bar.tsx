'use client'

import { Search, X, SlidersHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface ShowcaseFilterBarProps {
  search: string
  onSearch: (v: string) => void
  industryFilter: string
  onIndustryFilter: (v: string) => void
  typeFilter: string
  onTypeFilter: (v: string) => void
  industries: string[]
  types: string[]
  hasFilters: boolean
  resultCount: number
  totalCount: number
  onClear: () => void
}

const TYPE_META: Record<string, { label: string; active: string }> = {
  landing:   { label: 'Landing',    active: 'bg-blue-500/12 border-blue-500/30 text-blue-400' },
  dashboard: { label: 'Dashboard',  active: 'bg-emerald-500/12 border-emerald-500/30 text-emerald-400' },
  ecommerce: { label: 'E-Commerce', active: 'bg-amber-500/12 border-amber-500/30 text-amber-400' },
  saas:      { label: 'SaaS',       active: 'bg-cyan-500/12 border-cyan-500/30 text-cyan-400' },
  mobile:    { label: 'Mobile',     active: 'bg-pink-500/12 border-pink-500/30 text-pink-400' },
  template:  { label: 'Template',   active: 'bg-purple-500/12 border-purple-500/30 text-purple-400' },
}

export function ShowcaseFilterBar({
  search, onSearch,
  industryFilter, onIndustryFilter,
  typeFilter, onTypeFilter,
  industries, types,
  hasFilters, resultCount, totalCount,
  onClear,
}: ShowcaseFilterBarProps) {
  return (
    <div className="space-y-3 mb-8">
      {/* Row 1: search + count */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600" />
          <Input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Buscar por nombre, industria, stack..."
            className="pl-10 h-10 bg-white/[0.03] border-white/[0.07] text-white placeholder:text-zinc-700 focus-visible:ring-[#ff5500]/30 focus-visible:border-[#ff5500]/25 rounded-xl text-sm"
          />
          {search && (
            <button
              onClick={() => onSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-zinc-600 flex-shrink-0">
          <SlidersHorizontal className="h-3 w-3" />
          <span>{hasFilters ? `${resultCount} / ${totalCount}` : `${totalCount} demos`}</span>
        </div>

        {hasFilters && (
          <button
            onClick={onClear}
            className="flex-shrink-0 inline-flex items-center gap-1 text-[11px] text-zinc-600 hover:text-zinc-300 transition-colors border border-white/[0.06] rounded-lg px-2.5 py-1.5"
          >
            <X className="h-3 w-3" />
            Limpiar
          </button>
        )}
      </div>

      {/* Row 2: type tabs */}
      {types.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {types.map((type) => {
            const meta = TYPE_META[type]
            const isActive = typeFilter === type
            return (
              <button
                key={type}
                onClick={() => onTypeFilter(type === typeFilter ? 'all' : type)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-[11px] font-medium border transition-all duration-200',
                  isActive
                    ? (meta?.active ?? 'bg-white/[0.10] border-white/[0.16] text-white')
                    : 'bg-white/[0.03] border-white/[0.06] text-zinc-600 hover:text-zinc-300 hover:border-white/[0.10]'
                )}
              >
                {meta?.label ?? type}
              </button>
            )
          })}
        </div>
      )}

      {/* Row 3: industry pills */}
      {industries.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => onIndustryFilter('all')}
            className={cn(
              'px-3 py-1 rounded-full text-[10px] border transition-all duration-200',
              industryFilter === 'all'
                ? 'bg-white/[0.08] border-white/[0.12] text-white/80'
                : 'bg-transparent border-white/[0.06] text-zinc-700 hover:text-zinc-400 hover:border-white/[0.09]'
            )}
          >
            Todos
          </button>
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => onIndustryFilter(ind === industryFilter ? 'all' : ind)}
              className={cn(
                'px-3 py-1 rounded-full text-[10px] border transition-all duration-200',
                industryFilter === ind
                  ? 'bg-[#ff5500]/12 border-[#ff5500]/25 text-[#ff7a2e]'
                  : 'bg-transparent border-white/[0.06] text-zinc-700 hover:text-zinc-400 hover:border-white/[0.09]'
              )}
            >
              {ind}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
