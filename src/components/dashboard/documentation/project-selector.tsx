'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { FolderOpen, ArrowRight } from 'lucide-react'

interface ProjectForSelector {
  id: string
  project_name: string
  project_slug: string
  logo_url: string | null
  client_id: string
  client: {
    full_name: string | null
    email: string | null
  }
}

interface ProjectSelectorProps {
  projects: ProjectForSelector[]
  isAdmin: boolean
  locale: string
}

export function ProjectSelector({ projects, isAdmin, locale }: ProjectSelectorProps) {
  const t = useTranslations('dashboard.documentation')

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
          <FolderOpen className="size-6 text-white/30" />
        </div>
        <p className="text-white/30 text-sm">{t('noProjects')}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white">{t('title')}</h1>
        <p className="text-sm text-white/40 mt-1">{t('selectProject')}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/${locale}/dashboard/documentation/${project.project_slug}`}
            className="bg-[#1c1c1c] border border-white/[0.06] rounded-2xl p-5 hover:bg-white/[0.03] hover:border-white/[0.1] transition-all group shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-start gap-3">
              {project.logo_url ? (
                <Image
                  src={project.logo_url}
                  alt={project.project_name}
                  width={40}
                  height={40}
                  className="rounded-xl object-cover size-10 shrink-0"
                />
              ) : (
                <div className="size-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-white/40 text-sm font-semibold shrink-0">
                  {project.project_name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-white truncate group-hover:text-[#ff5500] transition-colors">
                  {project.project_name}
                </h3>
                {isAdmin && (
                  <p className="text-xs text-white/30 truncate mt-0.5">
                    {project.client.full_name ?? project.client.email}
                  </p>
                )}
              </div>
              <ArrowRight className="size-4 text-white/10 group-hover:text-white/40 transition-colors shrink-0 mt-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
