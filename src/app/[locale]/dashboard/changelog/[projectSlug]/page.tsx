import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'

import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getChangelogsByProject } from '@/lib/actions/changelog'
import { ChangelogTimeline } from '@/components/dashboard/changelog/changelog-timeline'

export default async function ProjectChangelogPage({
  params,
}: {
  params: Promise<{ locale: string; projectSlug: string }>
}) {
  const { locale, projectSlug } = await params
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

  let project: Awaited<ReturnType<typeof getChangelogsByProject>>
  try {
    project = await getChangelogsByProject(projectSlug)
  } catch {
    redirect(`/${locale}/dashboard/changelog`)
  }

  if (!project) {
    redirect(`/${locale}/dashboard/changelog`)
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href={`/${locale}/dashboard/changelog`}
        className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-[#ffaa33] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('backToProjects')}
      </Link>

      {/* Project header */}
      <div className="bg-[#1c1c1c] border border-white/[0.06] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-title font-bold text-white">
              {project.project_name}
            </h1>
            {project.description && (
              <p className="text-sm text-white/40 mt-2 leading-relaxed max-w-2xl">
                {project.description}
              </p>
            )}
          </div>
          {project.project_url && (
            <a
              href={project.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 shrink-0 text-sm text-white/40 hover:text-[#ffaa33] transition-colors border border-white/[0.06] rounded-lg px-3 py-1.5 hover:border-[#ff7a2e]/30"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {t('visitSite')}
            </a>
          )}
        </div>
      </div>

      {/* Timeline */}
      <ChangelogTimeline
        entries={project.changelog}
        locale={locale}
        typeLabels={typeLabels}
        publishedAtLabel={t('publishedAt')}
        noEntriesLabel={t('noEntries')}
      />
    </div>
  )
}
