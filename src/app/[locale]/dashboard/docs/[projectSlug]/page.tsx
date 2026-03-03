import { redirect, notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { prisma } from "@/lib/prisma/client"
import { getProjectDocs } from "@/lib/actions/docs"
import { DocsViewer } from "./docs-viewer"

export default async function ProjectDocsPage({
  params,
}: {
  params: Promise<{ locale: string; projectSlug: string }>
}) {
  const { locale, projectSlug } = await params

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const project = await prisma.clientProject.findFirst({
    where: {
      project_slug: projectSlug,
      ...(profile.role !== "admin" ? { client_id: profile.id } : {}),
    },
  })

  if (!project) notFound()

  const docs = await getProjectDocs(project.id)

  const t = await getTranslations({ locale, namespace: "dashboard.docs" })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {project.project_name} — {t("title")}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t("description")}
        </p>
      </div>

      <DocsViewer
        docs={JSON.parse(JSON.stringify(docs))}
        projectSlug={projectSlug}
        locale={locale}
      />
    </div>
  )
}
