'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getLocalized } from '@/lib/utils/get-localized'
import { DemoFavoriteButton } from './demo-favorite-button'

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

interface ShowcaseCardProps {
  demo: DemoData
  locale: string
  isFavorited: boolean
  priority?: boolean
  wide?: boolean
}

const TYPE_STYLES: Record<string, string> = {
  template:  'text-purple-400 border-purple-500/30 bg-purple-500/10',
  landing:   'text-blue-400 border-blue-500/30 bg-blue-500/10',
  dashboard: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  ecommerce: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  saas:      'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  mobile:    'text-pink-400 border-pink-500/30 bg-pink-500/10',
}

export function ShowcaseCard({ demo, locale, isFavorited, priority = false, wide = false }: ShowcaseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const title = getLocalized(demo.title, locale)
  const description = getLocalized(demo.description, locale)
  const typeStyle = TYPE_STYLES[demo.demo_type ?? ''] ?? 'text-white/40 border-white/[0.08] bg-white/[0.04]'
  const detailHref = `/${locale}/dashboard/demos/${demo.slug}`
  const contactHref = `/${locale}#contact`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    cardRef.current?.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    cardRef.current?.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#111111] border border-white/[0.07] hover:border-white/[0.18] hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-colors duration-300"
    >
      {/* Mouse spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background:
            'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(255,85,0,0.055), transparent 50%)',
        }}
      />

      {/* Thumbnail */}
      <div className={cn('relative overflow-hidden flex-shrink-0', wide ? 'aspect-[21/9]' : 'aspect-[16/10]')}>
        {demo.thumbnail_url ? (
          <img
            src={demo.thumbnail_url}
            alt={title}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#ff5500]/15 via-[#141414] to-[#c2210f]/10 flex items-center justify-center">
            <span className="text-white/10 text-xs font-mono uppercase tracking-[0.2em]">{demo.type_label}</span>
          </div>
        )}

        {/* Top-left: badges */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 flex-wrap">
          <span className="px-2 py-0.5 rounded-md text-[9px] uppercase tracking-wider font-semibold bg-black/70 text-[#ff7a2e] border border-[#ff5500]/35 backdrop-blur-md">
            {demo.industry}
          </span>
          {demo.demo_type && (
            <span className={cn('px-2 py-0.5 rounded-md text-[9px] uppercase tracking-wider border backdrop-blur-md bg-black/70', typeStyle)}>
              {demo.demo_type}
            </span>
          )}
          {demo.is_featured && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 border border-yellow-500/30 text-[9px] text-yellow-400 backdrop-blur-md">
              <Star className="h-2 w-2 fill-yellow-400" />
              Featured
            </span>
          )}
        </div>

        {/* Top-right: favorite */}
        <div className="absolute top-2 right-2 z-20" onClick={(e) => e.preventDefault()}>
          <DemoFavoriteButton demoId={demo.id} initialFavorited={isFavorited} />
        </div>

        {/* Gradient at bottom of image → seamless transition to content */}
        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-[#111111] to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 px-5 pb-5 pt-3 gap-2 relative z-10">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-title font-bold text-white text-[15px] leading-tight line-clamp-1 flex-1">
            {title}
          </h3>
          {demo._count && demo._count.favorites > 0 && (
            <span className="text-[10px] text-zinc-600 flex-shrink-0 pt-0.5">♥ {demo._count.favorites}</span>
          )}
        </div>

        <p className={cn('text-[13px] text-zinc-500 leading-relaxed', wide ? 'line-clamp-2' : 'line-clamp-2')}>
          {description}
        </p>

        {demo.tech_stack && demo.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-0.5">
            {demo.tech_stack.slice(0, wide ? 7 : 4).map((tech) => (
              <span key={tech} className="px-1.5 py-0.5 rounded text-[9px] bg-white/[0.04] text-zinc-600 border border-white/[0.05]">
                {tech}
              </span>
            ))}
            {demo.tech_stack.length > (wide ? 7 : 4) && (
              <span className="text-[9px] text-zinc-700 self-center">+{demo.tech_stack.length - (wide ? 7 : 4)}</span>
            )}
          </div>
        )}

        {/* Bottom row */}
        <div className="flex items-center justify-between pt-3.5 border-t border-white/[0.05] mt-auto">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1 text-[12px] text-zinc-500 hover:text-white transition-colors duration-200"
          >
            Ver detalles
            <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
          </Link>
          <a
            href={contactHref}
            className="px-3.5 py-1.5 rounded-lg text-[11px] font-medium border border-[#ff5500]/20 bg-[#ff5500]/10 text-[#ff7a2e] hover:bg-[#ff5500]/20 hover:border-[#ff5500]/30 transition-all duration-200"
          >
            Contactar
          </a>
        </div>
      </div>
    </motion.div>
  )
}
