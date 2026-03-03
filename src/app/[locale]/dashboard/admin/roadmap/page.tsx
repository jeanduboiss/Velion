import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAllRoadmapItems } from "@/lib/actions/roadmap"
import { getAdminProjects } from "@/lib/actions/project-admin"
import { RoadmapAdminClient } from "./roadmap-admin-client"

export default async function AdminRoadmapPage({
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

  const [items, projects] = await Promise.all([
    getAllRoadmapItems(),
    getAdminProjects(),
  ])

  const t = await getTranslations({ locale, namespace: "admin.roadmap" })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t("title")}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t("description")}
        </p>
      </div>

      <RoadmapAdminClient
        items={JSON.parse(JSON.stringify(items))}
        projects={JSON.parse(JSON.stringify(projects.map((p) => ({ id: p.id, project_name: p.project_name }))))}
        locale={locale}
      />
    </div>
  )
}
