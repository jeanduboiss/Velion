'use client'

import Link from 'next/link'
import { Star } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { VelionCard } from '@/components/dashboard/velion-card'
import { DemoFavoriteButton } from './demo-favorite-button'
import { getLocalized } from '@/lib/utils/get-localized'
import { cn } from '@/lib/utils'

interface DemoCardProps {
  demo: {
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
  locale: string
  isFavorited: boolean
}

const TYPE_STYLES: Record<string, string> = {
  template:  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  landing:   'bg-blue-500/10 text-blue-400 border-blue-500/20',
  dashboard: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  ecommerce: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  saas:      'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  mobile:    'bg-pink-500/10 text-pink-400 border-pink-500/20',
}

export function DemoCard({ demo, locale, isFavorited }: DemoCardProps) {
  const t = useTranslations('dashboard.demos')
  const params = useParams()
  const currentLocale = (params.locale as string) || locale

  const title = getLocalized(demo.title, locale)
  const description = getLocalized(demo.description, locale)
  const typeStyle = TYPE_STYLES[demo.demo_type ?? ''] ?? 'bg-white/[0.04] text-white/40 border-white/[0.06]'
  const detailHref = `/${currentLocale}/dashboard/demos/${demo.slug}`
  const contactHref = `/${currentLocale}#contact`

  return (
    <VelionCard className="flex flex-col group" bubbleOffset="bottom-right">
      {/* Thumbnail */}
      <div className="relative m-3 mb-0 aspect-[16/10] rounded-xl overflow-hidden">
        {demo.thumbnail_url ? (
          <img
            src={demo.thumbnail_url}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#ff5500]/20 via-[#1a1a1a] to-[#ff5500]/5 flex items-center justify-center">
            <span className="text-white/10 text-xs font-mono uppercase tracking-widest">
              {demo.type_label}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Favorite */}
        <div className="absolute top-2.5 right-2.5" onClick={(e) => e.preventDefault()}>
          <DemoFavoriteButton demoId={demo.id} initialFavorited={isFavorited} />
        </div>

        {/* Featured badge */}
        {demo.is_featured && (
          <div className="absolute top-2.5 left-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-[9px] text-yellow-400 font-medium uppercase tracking-wider">
              <Star className="h-2.5 w-2.5 fill-yellow-400" />
              Featured
            </span>
          </div>
        )}

        {/* Price */}
        {demo.price_label && (
          <div className="absolute bottom-2.5 left-2.5">
            <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/[0.12] text-[10px] text-white/80 backdrop-blur-sm">
              {demo.price_label}
            </span>
          </div>
        )}

        {/* Favorites count */}
        {demo._count && demo._count.favorites > 0 && (
          <div className="absolute bottom-2.5 right-2.5">
            <span className="text-[10px] text-white/30">♥ {demo._count.favorites}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-[#ff5500]/10 text-[#ff7a2e] border border-[#ff5500]/20">
            {demo.industry}
          </span>
          {demo.demo_type && (
            <span className={cn('px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border', typeStyle)}>
              {demo.demo_type}
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={detailHref}>
          <h3 className="font-title font-bold text-white text-base leading-tight hover:text-white/80 transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-white/40 leading-relaxed line-clamp-2 flex-1">
          {description}
        </p>

        {/* Tech stack */}
        {demo.tech_stack && demo.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {demo.tech_stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 rounded text-[9px] bg-white/[0.05] text-white/35 border border-white/[0.06]"
              >
                {tech}
              </span>
            ))}
            {demo.tech_stack.length > 5 && (
              <span className="text-[9px] text-white/20 self-center">+{demo.tech_stack.length - 5}</span>
            )}
          </div>
        )}

        {/* CTAs */}
        <div className="flex gap-2 pt-4 border-t border-white/[0.05]">
          <Link
            href={detailHref}
            className="flex-1 text-center py-2 rounded-xl text-xs font-medium border border-white/[0.08] bg-white/[0.04] text-white/60 hover:text-white hover:border-white/[0.14] hover:bg-white/[0.07] transition-all duration-300"
          >
            {t('marketplace.viewDetail')}
          </Link>
          <a
            href={contactHref}
            className="flex-1 text-center py-2 rounded-xl text-xs font-medium border border-[#ff5500]/20 bg-[#ff5500]/10 text-[#ff7a2e] hover:bg-[#ff5500]/[0.18] hover:border-[#ff5500]/30 transition-all duration-300"
          >
            Contactar
          </a>
        </div>
      </div>
    </VelionCard>
  )
}
