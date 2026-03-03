'use client'

import Link from 'next/link'
import { ExternalLink, Star } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { DemoFavoriteButton } from './demo-favorite-button'
import { getLocalized } from '@/lib/utils/get-localized'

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

const TYPE_COLORS: Record<string, string> = {
  template: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  landing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  dashboard: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  ecommerce: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  saas: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  mobile: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
}

export function DemoCard({ demo, locale, isFavorited }: DemoCardProps) {
  const t = useTranslations('dashboard.demos')
  const params = useParams()
  const currentLocale = (params.locale as string) || locale

  const title = getLocalized(demo.title, locale)
  const description = getLocalized(demo.description, locale)

  return (
    <Link
      href={`/${currentLocale}/dashboard/demos/${demo.slug}`}
      className="bg-[#16181f] border border-white/[0.06] rounded-2xl overflow-hidden flex flex-col group hover:border-white/[0.12] transition-colors"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {demo.thumbnail_url ? (
          <img
            src={demo.thumbnail_url}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#ff7a2e]/20 via-[#141414] to-[#ff7a2e]/5 flex items-center justify-center">
            <span className="text-white/10 text-sm font-mono uppercase tracking-widest">
              {demo.type_label}
            </span>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-60" />
        {/* Favorite button overlay */}
        <div className="absolute top-3 right-3" onClick={(e) => e.preventDefault()}>
          <DemoFavoriteButton demoId={demo.id} initialFavorited={isFavorited} />
        </div>
        {/* Featured badge */}
        {demo.is_featured && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-[9px] gap-1">
              <Star className="h-2.5 w-2.5 fill-yellow-400" />
              Featured
            </Badge>
          </div>
        )}
        {/* Price label */}
        {demo.price_label && (
          <div className="absolute bottom-3 right-3">
            <Badge className="bg-white/10 text-white border-white/20 text-[10px] backdrop-blur-sm">
              {demo.price_label}
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Badges row */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className="bg-[#ff7a2e]/10 accent-gradient-text border-[#ff7a2e]/20 hover:bg-[#ff7a2e]/15 text-[10px] uppercase tracking-wider font-bold">
            {demo.industry}
          </Badge>
          {demo.demo_type && (
            <Badge className={`text-[10px] uppercase tracking-wider ${TYPE_COLORS[demo.demo_type] ?? 'bg-white/[0.04] text-white/40 border-white/[0.06]'}`}>
              {demo.demo_type}
            </Badge>
          )}
          {demo._count && demo._count.favorites > 0 && (
            <span className="text-[10px] text-white/25 ml-auto">
              {t('favoriteCount', { count: demo._count.favorites })}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-title font-bold text-white leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/40 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Tech stack badges */}
        {demo.tech_stack && demo.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {demo.tech_stack.slice(0, 4).map((tech) => (
              <span key={tech} className="text-[9px] px-1.5 py-0.5 rounded bg-white/[0.06] text-white/40 border border-white/[0.06]">
                {tech}
              </span>
            ))}
            {demo.tech_stack.length > 4 && (
              <span className="text-[9px] text-white/25 px-1">+{demo.tech_stack.length - 4}</span>
            )}
          </div>
        )}

        {/* Features */}
        {demo.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
            {demo.features.slice(0, 3).map((feature) => (
              <span key={feature} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-white/30 border border-white/[0.06]">
                {feature}
              </span>
            ))}
            {demo.features.length > 3 && (
              <span className="text-[10px] text-white/20">+{demo.features.length - 3}</span>
            )}
          </div>
        )}

        {/* View detail + Preview */}
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs font-medium accent-gradient-text">
            {t('marketplace.viewDetail')}
          </span>
          {demo.preview_url && (
            <span
              role="link"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                window.open(demo.preview_url!, '_blank', 'noopener,noreferrer')
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  e.stopPropagation()
                  window.open(demo.preview_url!, '_blank', 'noopener,noreferrer')
                }
              }}
              className="inline-flex items-center gap-1 text-xs text-white/40 hover:text-white/60 transition-colors ml-auto cursor-pointer"
            >
              {t('viewPreview')}
              <ExternalLink className="h-3 w-3" />
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
