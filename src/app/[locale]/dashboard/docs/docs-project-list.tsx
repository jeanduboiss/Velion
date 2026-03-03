"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { FileText, ExternalLink } from "lucide-react"

interface Project {
  id: string
  project_name: string
  project_slug: string
  project_url: string | null
}

export function DocsProjectList({
  projects,
  locale,
}: {
  projects: Project[]
  locale: string
}) {
  const t = useTranslations("dashboard.docs")

  if (projects.length === 0) {
    return (
      <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
        <p className="text-white/40">{t("noProjects")}</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Link
          key={project.id}
          href={`/${locale}/dashboard/docs/${project.project_slug}`}
          className="group rounded-xl border border-white/[0.06] bg-[#16181f] p-5 hover:border-white/[0.12] transition-colors"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff7a2e]/10">
                <FileText className="h-5 w-5 accent-gradient-text" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white group-hover:text-[#ffaa33] transition-colors">
                  {project.project_name}
                </h3>
                <p className="text-xs text-white/40 mt-0.5">{t("viewDocs")}</p>
              </div>
            </div>
            {project.project_url && (
              <ExternalLink className="h-3.5 w-3.5 text-white/20" />
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}
