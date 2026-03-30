'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { DemoFavoriteButton } from './demo-favorite-button'
import { getLocalized } from '@/lib/utils/get-localized'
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
  tech_stack?: string[]
  demo_type?: string
  price_label?: string | null
  is_featured?: boolean
  _count?: { favorites: number }
}

interface ShowcaseHeroProps {
  demo: DemoData
  locale: string
  isFavorited: boolean
}

const TYPE_STYLES: Record<string, string> = {
  template:  'text-purple-400 border-purple-500/30 bg-purple-500/10',
  landing:   'text-blue-400 border-blue-500/30 bg-blue-500/10',
  dashboard: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  ecommerce: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  saas:      'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  mobile:    'text-pink-400 border-pink-500/30 bg-pink-500/10',
}

export function ShowcaseHero({ demo, locale, isFavorited }: ShowcaseHeroProps) {
  const title = getLocalized(demo.title, locale)
  const description = getLocalized(demo.description, locale)
  const typeStyle = TYPE_STYLES[demo.demo_type ?? ''] ?? 'text-white/40 border-white/[0.08] bg-white/[0.04]'
  const detailHref = `/${locale}/dashboard/demos/${demo.slug}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative mb-10 rounded-2xl overflow-hidden border border-white/[0.07] bg-[#0e0e0e]"
    >
      {/* Gradient glow behind thumbnail */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#ff5500]/[0.04] to-transparent" />
      </div>

      <div className="grid lg:grid-cols-[1fr_45%] min-h-[300px]">
        {/* Left — info */}
        <div className="flex flex-col justify-center px-8 py-10 md:px-10 gap-5">
          {/* Tags */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-[#ff5500]/12 text-[#ff7a2e] border border-[#ff5500]/25">
              {demo.industry}
            </span>
            {demo.demo_type && (
              <span className={cn('px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider border', typeStyle)}>
                {demo.demo_type}
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="font-title text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight max-w-md">
            {title}
          </h2>

          {/* Description */}
          <p className="text-[13px] text-zinc-500 leading-relaxed max-w-sm line-clamp-3">
            {description}
          </p>

          {/* Tech stack */}
          {demo.tech_stack && demo.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {demo.tech_stack.map((tech) => (
                <span key={tech} className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] text-zinc-600 border border-white/[0.05]">
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* CTAs */}
          <div className="flex items-center gap-3 flex-wrap pt-1">
            <Link
              href={detailHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-white/[0.07] border border-white/[0.10] text-white hover:bg-white/[0.12] hover:border-white/[0.16] transition-all duration-200"
            >
              Ver detalles
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {demo.preview_url && (
              <a
                href={demo.preview_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-[#ff5500]/12 border border-[#ff5500]/25 text-[#ff7a2e] hover:bg-[#ff5500]/20 transition-all duration-200"
              >
                Preview
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <div onClick={(e) => e.preventDefault()}>
              <DemoFavoriteButton demoId={demo.id} initialFavorited={isFavorited} />
            </div>
          </div>
        </div>

        {/* Right — thumbnail */}
        <div className="relative hidden lg:block border-l border-white/[0.05]">
          {demo.thumbnail_url ? (
            <>
              <img
                src={demo.thumbnail_url}
                alt={title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e]/80 via-[#0e0e0e]/20 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#ff5500]/12 via-[#141414] to-[#c2210f]/08 flex items-center justify-center">
              <span className="text-white/10 text-xs font-mono uppercase tracking-[0.2em]">{demo.type_label}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
