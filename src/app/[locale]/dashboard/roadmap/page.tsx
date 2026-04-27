import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { getClientProjectsForTickets } from "@/lib/actions/tickets"
import { getRoadmapItemsForProjects } from "@/lib/actions/roadmap"
import { RoadmapClient } from "./roadmap-client"

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const projects = await getClientProjectsForTickets()
  const roadmapItems = await getRoadmapItemsForProjects(projects.map((p) => p.id))

  const itemsByProject = new Map<string, typeof roadmapItems>()
  for (const item of roadmapItems) {
    const current = itemsByProject.get(item.project_id) ?? []
    current.push(item)
    itemsByProject.set(item.project_id, current)
  }

  const projectsWithRoadmap = projects.map((p) => ({
    ...p,
    items: itemsByProject.get(p.id) ?? [],
  }))

  const t = await getTranslations({ locale, namespace: "dashboard.roadmap" })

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

      <RoadmapClient
        projects={JSON.parse(JSON.stringify(projectsWithRoadmap))}
        locale={locale}
      />
    </div>
  )
}
