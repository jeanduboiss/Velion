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
        <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
          <p className="text-white/40">{t("noProjects")}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/${locale}/dashboard/admin/docs/${project.id}`}
              className="group rounded-xl border border-white/[0.06] bg-[#16181f] p-5 hover:border-white/[0.12] transition-colors"
            >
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
