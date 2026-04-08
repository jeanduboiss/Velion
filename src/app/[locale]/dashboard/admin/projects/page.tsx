import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Pencil, FileText, CheckCircle, XCircle } from 'lucide-react'

import { requireAdmin } from '@/lib/auth/permissions'
import { getAdminProjects, getClientUsers } from '@/lib/actions/project-admin'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProjectDeleteButton } from './project-delete-button'
import { ProjectCreateDialog } from './project-create-dialog'

const STATUS_COLORS: Record<string, string> = {
  planning: 'border-zinc-500/30 text-zinc-400',
  development: 'border-[#ff7a2e]/30 text-[#ff7a2e]',
  review: 'border-yellow-500/30 text-yellow-400',
  live: 'border-emerald-500/30 text-emerald-400',
  maintenance: 'border-orange-500/30 text-orange-400',
  archived: 'border-white/10 text-white/30',
}

const PRIORITY_COLORS: Record<string, string> = {
  high: 'border-orange-500/30 text-orange-400',
  urgent: 'border-red-500/30 text-red-400',
}

export default async function AdminProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'admin.manageProjects' })
  const [projects, clients] = await Promise.all([
    getAdminProjects(),
    getClientUsers(),
  ])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-title font-black tracking-tight text-white">
            {t('title')}
          </h1>
          <p className="text-white/40 mt-2 leading-relaxed text-sm">
            {t('description')}
          </p>
        </div>
        <ProjectCreateDialog clients={clients} />
      </div>

      {/* Projects list */}
      {projects.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-2xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t('noProjects')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-4 sm:p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-3"
            >
              <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href={`/${locale}/dashboard/admin/projects/${project.id}`}
                      className="text-white font-semibold truncate hover:text-[#ffaa33] transition-colors"
                    >
                      {project.project_name}
                    </Link>
                    {project.is_active ? (
                      <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-[10px] shrink-0">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-white/10 text-white/30 text-[10px] shrink-0">
                        <XCircle className="h-3 w-3 mr-1" />
                        Inactive
                      </Badge>
                    )}
                    {/* Status badge */}
                    <Badge variant="outline" className={`text-[10px] shrink-0 ${STATUS_COLORS[project.status] ?? STATUS_COLORS.planning}`}>
                      {project.status}
                    </Badge>
                    {/* Priority badge (only high/urgent) */}
                    {(project.priority === 'high' || project.priority === 'urgent') && (
                      <Badge variant="outline" className={`text-[10px] shrink-0 ${PRIORITY_COLORS[project.priority]}`}>
                        {project.priority}
                      </Badge>
                    )}
                  </div>

                  {/* Progress bar */}
                  {project.progress > 0 && (
                    <div className="w-full max-w-xs h-1 bg-white/[0.06] rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full accent-gradient rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-4 mt-1.5 text-xs text-white/30 flex-wrap">
                    <span>{project.client?.full_name || project.client?.email || '---'}</span>
                    <span className="font-mono">{project.project_slug}</span>
                    <span className="flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      {t('changelogCount', { count: project._count.changelog })}
                    </span>
                    {/* Technologies badges */}
                    {project.technologies.length > 0 && (
                      <span className="flex items-center gap-1">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-[9px] bg-white/[0.06] text-white/50 px-1.5 py-0">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-[10px] text-white/30">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="text-white/40 hover:text-white hover:bg-white/[0.06]"
                  >
                    <Link href={`/${locale}/dashboard/admin/projects/${project.id}`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <ProjectDeleteButton
                    projectId={project.id}
                    confirmMessage={t('confirmDelete')}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
