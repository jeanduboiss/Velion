import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { FileText, ExternalLink, ArrowRight } from 'lucide-react'

import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getClientProjects } from '@/lib/actions/changelog'
import { Badge } from '@/components/ui/badge'

const TYPE_STYLES: Record<string, string> = {
  feature: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  fix: 'bg-red-500/10 text-red-400 border-red-500/20',
  improvement: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  update: 'bg-[#ff7a2e]/10 accent-gradient-text border-[#ff7a2e]/20',
}

function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-CL' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export default async function ChangelogPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  if (!profile.is_client && profile.role !== 'admin') {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'dashboard.changelog' })
  const typeLabels: Record<string, string> = {
    feature: t('types.feature'),
    fix: t('types.fix'),
    improvement: t('types.improvement'),
    update: t('types.update'),
  }

  let projects: Awaited<ReturnType<typeof getClientProjects>>
  try {
    projects = await getClientProjects()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-title font-bold text-white">
            {t('title')}
          </h1>
          <p className="text-sm text-white/40 mt-1">{t('subtitle')}</p>
        </div>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] mb-4">
            <FileText className="h-7 w-7 text-white/20" />
          </div>
          <p className="text-sm text-white/30">{t('noProjects')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-title font-bold text-white">
          {t('title')}
        </h1>
        <p className="text-sm text-white/40 mt-1">{t('subtitle')}</p>
      </div>

      {/* Projects grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const latestEntry = project.changelog[0] ?? null
          const entryCount = project.changelog.length

          return (
            <Link
              key={project.id}
              href={`/${locale}/dashboard/changelog/${project.project_slug}`}
            >
              <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-5 hover:border-[#ff7a2e]/30 transition-colors group h-full flex flex-col">
                {/* Project name + URL */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-semibold text-white text-sm group-hover:text-[#ffaa33] transition-colors">
                    {project.project_name}
                  </h3>
                  {project.project_url && (
                    <span className="shrink-0 text-white/20">
                      <ExternalLink className="h-4 w-4" />
                    </span>
                  )}
                </div>

                {/* Description */}
                {project.description && (
                  <p className="text-xs text-white/30 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                )}

                {/* Latest entry preview */}
                <div className="mt-auto">
                  {latestEntry ? (
                    <div className="border-t border-white/[0.04] pt-3">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Badge
                          className={`text-[10px] px-1.5 py-0 ${
                            TYPE_STYLES[latestEntry.type] ?? TYPE_STYLES.update
                          }`}
                        >
                          {typeLabels[latestEntry.type] ?? latestEntry.type}
                        </Badge>
                        {latestEntry.version && (
                          <span className="text-[10px] font-mono text-white/20">
                            v{latestEntry.version}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/50 line-clamp-1 mb-1">
                        {latestEntry.title}
                      </p>
                      <p className="text-[10px] text-white/20">
                        {t('latestUpdate')} &middot;{' '}
                        {formatDate(latestEntry.published_at, locale)}
                      </p>
                    </div>
                  ) : (
                    <div className="border-t border-white/[0.04] pt-3">
                      <p className="text-xs text-white/20">{t('noEntries')}</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
                  <span className="text-[10px] text-white/20">
                    {entryCount} {t('entries')}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-white/30 group-hover:text-[#ffaa33] transition-colors">
                    {t('viewAll')}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
