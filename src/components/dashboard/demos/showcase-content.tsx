'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ShowcaseFilterBar } from './showcase-filter-bar'
import { ShowcaseGrid } from './showcase-grid'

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

interface ShowcaseContentProps {
  demos: DemoData[]
  locale: string
  favoritedIds: string[]
  industries: string[]
  types: string[]
}

export function ShowcaseContent({ demos, locale, favoritedIds, industries, types }: ShowcaseContentProps) {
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
        if (
          !demo.slug.includes(q) &&
          !demo.industry.toLowerCase().includes(q) &&
          !title.includes(q) &&
          !desc.includes(q)
        ) return false
      }
      return true
    })
  }, [demos, search, industryFilter, typeFilter])

  const hasFilters = search !== '' || industryFilter !== 'all' || typeFilter !== 'all'
  const filterKey = `${industryFilter}|${typeFilter}|${search}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <ShowcaseFilterBar
        search={search}
        onSearch={setSearch}
        industryFilter={industryFilter}
        onIndustryFilter={setIndustryFilter}
        typeFilter={typeFilter}
        onTypeFilter={setTypeFilter}
        industries={industries}
        types={types}
        hasFilters={hasFilters}
        resultCount={filteredDemos.length}
        totalCount={demos.length}
        onClear={() => { setSearch(''); setIndustryFilter('all'); setTypeFilter('all') }}
      />

      <ShowcaseGrid
        demos={filteredDemos}
        locale={locale}
        favoritedIds={favoritedIds}
        filterKey={filterKey}
      />
    </motion.div>
  )
}
