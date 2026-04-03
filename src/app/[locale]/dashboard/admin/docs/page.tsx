import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import Link from "next/link"
import { FileText } from "lucide-react"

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
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t("title")}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t("selectProject")}
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t("noProjects")}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/${locale}/dashboard/admin/docs/${project.id}`}
              className="group relative overflow-hidden rounded-xl border border-white/[0.05] bg-[#141414] p-5 hover:border-white/[0.12] transition-colors shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"
            >
              <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff7a2e]/10">
                  <FileText className="h-5 w-5 accent-gradient-text" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-[#ffaa33] transition-colors">
                    {project.project_name}
                  </h3>
                  <p className="text-xs text-white/40 mt-0.5">
                    {t("manageDocs")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
