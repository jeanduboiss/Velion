'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ExternalLink, Star } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DemoFavoriteButton } from '@/components/dashboard/demos/demo-favorite-button'
import { getLocalized } from '@/lib/utils/get-localized'

interface DemoDetailClientProps {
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
    long_description: unknown
    screenshots: string[]
    tech_stack: string[]
    demo_type: string
    price_label: string | null
    is_featured: boolean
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

export function DemoDetailClient({ demo, locale, isFavorited }: DemoDetailClientProps) {
  const t = useTranslations('dashboard.demos')
  const params = useParams()
  const currentLocale = (params.locale as string) || locale

  const title = getLocalized(demo.title, locale)
  const description = getLocalized(demo.description, locale)
  const longDescription = getLocalized(demo.long_description, locale)

  return (
    <div className="space-y-6">
      {/* Back */}
      <Button
        variant="ghost"
        asChild
        className="text-white/40 hover:text-white hover:bg-white/[0.06] -ml-3"
      >
        <Link href={`/${currentLocale}/dashboard/demos`}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t('detail.back')}
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Image */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#16181f] border border-white/[0.06]">
            {demo.thumbnail_url ? (
              <img
                src={demo.thumbnail_url}
                alt={title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#ff7a2e]/20 via-[#141414] to-[#ff7a2e]/5 flex items-center justify-center">
                <span className="text-white/10 text-2xl font-mono uppercase tracking-widest">
                  {demo.type_label}
                </span>
              </div>
            )}
            {demo.is_featured && (
              <div className="absolute top-4 left-4">
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 gap-1">
                  <Star className="h-3 w-3 fill-yellow-400" />
                  Featured
                </Badge>
              </div>
            )}
          </div>

          {/* Title + Description */}
          <div>
            <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
              {title}
            </h1>
            <p className="text-white/50 mt-3 leading-relaxed">{description}</p>
          </div>

          {/* Long Description (markdown) */}
          {longDescription && (
            <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6">
              <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">
                {t('detail.overview')}
              </h2>
              <div className="prose prose-invert prose-sm max-w-none prose-headings:font-title prose-a:text-[#ff7a2e] prose-code:text-[#ff7a2e]/80">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {longDescription}
                </ReactMarkdown>
              </div>
            </div>
          )}

          {/* Screenshots Gallery */}
          {demo.screenshots.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider">
                {t('detail.screenshots')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {demo.screenshots.map((url, idx) => (
                  <div key={idx} className="rounded-xl overflow-hidden border border-white/[0.06]">
                    <img src={url} alt={`Screenshot ${idx + 1}`} className="w-full h-auto object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Actions Card */}
          <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-5 space-y-4">
            {/* Price */}
            {demo.price_label && (
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider">{t('detail.price')}</p>
                <p className="text-xl font-bold text-white mt-1">{demo.price_label}</p>
              </div>
            )}

            {/* View Demo button */}
            {demo.preview_url && (
              <a
                href={demo.preview_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 accent-gradient hover:brightness-110 text-white font-semibold rounded-xl transition-colors"
              >
                {t('detail.viewDemo')}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {/* Favorite */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/40">
                {demo._count ? t('favoriteCount', { count: demo._count.favorites }) : ''}
              </span>
              <DemoFavoriteButton demoId={demo.id} initialFavorited={isFavorited} />
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-5 space-y-3">
            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider">{t('detail.type')}</p>
              <Badge className={`mt-1 text-xs ${TYPE_COLORS[demo.demo_type] ?? 'bg-white/[0.04] text-white/40 border-white/[0.06]'}`}>
                {t(`types.${demo.demo_type}` as 'types.template')}
              </Badge>
            </div>

            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider">{t('detail.industry')}</p>
              <Badge className="mt-1 bg-[#ff7a2e]/10 accent-gradient-text border-[#ff7a2e]/20 text-xs">
                {demo.industry}
              </Badge>
            </div>

            {/* Features */}
            {demo.features.length > 0 && (
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-2">{t('detail.features')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {demo.features.map((feature) => (
                    <span key={feature} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-white/40 border border-white/[0.06]">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            {demo.tech_stack.length > 0 && (
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-2">{t('detail.techStack')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {demo.tech_stack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-[10px] bg-white/[0.06] text-white/60">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
