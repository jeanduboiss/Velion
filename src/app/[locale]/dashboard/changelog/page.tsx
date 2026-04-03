import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { FileText, ExternalLink, ArrowRight, Clock } from 'lucide-react'

import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getClientProjects } from '@/lib/actions/changelog'

const TYPE_STYLES: Record<string, { pill: string; dot: string }> = {
  feature: { pill: 'bg-emerald-400/10 text-emerald-400', dot: 'bg-emerald-400' },
  fix: { pill: 'bg-red-400/10 text-red-400', dot: 'bg-red-400' },
  improvement: { pill: 'bg-white/10 text-white/50', dot: 'bg-white/40' },
  update: { pill: 'bg-[#ff7a2e]/10 text-[#ff7a2e]', dot: 'bg-[#ff7a2e]' },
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

  if (!profile) redirect(`/${locale}/auth/login`)
  if (!profile.is_client && profile.role !== 'admin') redirect(`/${locale}/dashboard`)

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-title font-bold text-white">{t('title')}</h1>
        <p className="text-sm text-white/40 mt-1">{t('subtitle')}</p>
      </div>

      {/* Empty state */}
      {(!projects || projects.length === 0) && (
        <div className="bg-[#141414] border border-white/[0.05] rounded-2xl p-16 text-center shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
          <div className="flex flex-col items-center gap-3">
            <div className="bg-white/[0.04] rounded-2xl p-4">
              <FileText className="size-6 text-white/20" />
            </div>
            <p className="text-white/30 text-sm">{t('noProjects')}</p>
          </div>
        </div>
      )}

      {/* Projects list */}
      {projects && projects.length > 0 && (
        <div className="space-y-3">
          {projects.map((project) => {
            const latestEntry = project.changelog[0] ?? null
            const entryCount = project.changelog.length
            const typeStyle = latestEntry
              ? (TYPE_STYLES[latestEntry.type] ?? TYPE_STYLES.update)
              : null

            return (
              <Link
                key={project.id}
                href={`/${locale}/dashboard/changelog/${project.project_slug}`}
                className="block"
              >
                <div className="group bg-[#141414] border border-white/[0.05] rounded-2xl shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] hover:border-white/[0.1] transition-all duration-200 overflow-hidden">
                  <div className="flex items-stretch">
                    {/* Left accent bar */}
                    <div className="w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 group-hover:via-[#ff7a2e]/70 transition-all duration-300 shrink-0" />

                    <div className="flex-1 p-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                      {/* Project info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2.5 mb-1">
                          <h3 className="text-[15px] font-semibold text-white group-hover:text-white/90 transition-colors truncate">
                            {project.project_name}
                          </h3>
                          {project.project_url && (
                            <ExternalLink className="size-3.5 text-white/20 shrink-0" />
                          )}
                        </div>
                        {project.description && (
                          <p className="text-[12px] text-white/30 leading-relaxed line-clamp-1">
                            {project.description}
                          </p>
                        )}
                        <div className="flex items-center gap-1.5 mt-2.5">
                          <span className="text-[10px] font-medium text-white/20 tabular-nums">
                            {entryCount} {t('entries')}
                          </span>
                        </div>
                      </div>

                      {/* Latest entry */}
                      {latestEntry && typeStyle && (
                        <div className="sm:w-64 shrink-0 bg-white/[0.03] border border-white/[0.04] rounded-xl p-3.5">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`size-1.5 rounded-full shrink-0 ${typeStyle.dot}`} />
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${typeStyle.pill}`}>
                              {typeLabels[latestEntry.type] ?? latestEntry.type}
                            </span>
                            {latestEntry.version && (
                              <span className="text-[10px] font-mono text-white/20 ml-auto">
                                v{latestEntry.version}
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-white/60 font-medium line-clamp-1 mb-1.5">
                            {latestEntry.title}
                          </p>
                          <div className="flex items-center gap-1 text-[10px] text-white/20">
                            <Clock className="size-2.5" />
                            <span>{formatDate(latestEntry.published_at, locale)}</span>
                          </div>
                        </div>
                      )}

                      {/* No entries state */}
                      {!latestEntry && (
                        <div className="sm:w-64 shrink-0 bg-white/[0.02] border border-white/[0.03] rounded-xl p-3.5 flex items-center justify-center">
                          <p className="text-[11px] text-white/20">{t('noEntries')}</p>
                        </div>
                      )}

                      {/* Arrow */}
                      <ArrowRight className="size-4 text-white/15 shrink-0 group-hover:text-[#ff7a2e]/60 group-hover:translate-x-0.5 transition-all hidden sm:block" />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
