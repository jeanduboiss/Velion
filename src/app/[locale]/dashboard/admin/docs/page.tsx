import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import Link from "next/link"
import { BookOpen, ChevronRight, FileText, User } from "lucide-react"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAdminProjects } from "@/lib/actions/project-admin"

export default async function AdminDocsListPage({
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

  const projects = await getAdminProjects()
  const t = await getTranslations({ locale, namespace: "admin.docs" })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-title font-black tracking-tight text-white">
            {t("title")}
          </h1>
          <p className="text-white/40 mt-2 leading-relaxed text-sm">
            {t("selectProject")}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#141414] border border-white/[0.05] rounded-xl px-4 py-2.5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] shrink-0">
          <BookOpen className="h-4 w-4 accent-gradient-text" />
          <span className="text-sm text-white/70">
            {t("totalProjects")}{" "}
            <span className="text-white font-semibold">{projects.length}</span>
          </span>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.06] rounded-2xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t("noProjects")}</p>
        </div>
      ) : (
        <div className="bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
          {projects.map((project, i) => (
            <Link
              key={project.id}
              href={`/${locale}/dashboard/admin/docs/${project.id}`}
              className={`group flex items-center justify-between px-3 py-3 md:px-5 md:py-4 hover:bg-white/[0.02] transition-colors ${
                i < projects.length - 1 ? "border-b border-white/[0.05]" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#ff7a2e]/20 bg-[#ff7a2e]/[0.07]">
                  <FileText className="h-4 w-4 text-[#ff7a2e]" />
                </div>

                {/* Info */}
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#ffaa33] transition-colors">
                    {project.project_name}
                  </p>
                  <div className="flex items-center gap-3 mt-0.5">
                    {project.client && (
                      <span className="flex items-center gap-1 text-[11px] text-white/35">
                        <User className="h-3 w-3" />
                        {project.client.full_name}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-[11px] text-white/35">
                      <FileText className="h-3 w-3" />
                      {project._count.documents}{" "}
                      {project._count.documents === 1 ? t("docSingular") : t("docPlural")}
                    </span>
                  </div>
                </div>
              </div>

              <ChevronRight className="h-4 w-4 text-white/20 group-hover:text-white/50 transition-colors shrink-0" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
