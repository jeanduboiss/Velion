import { redirect, notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { requireAdmin } from "@/lib/auth/permissions"
import { prisma } from "@/lib/prisma/client"
import { getAdminProjectDocs } from "@/lib/actions/docs"
import { DocsAdminClient } from "./docs-admin-client"

export default async function AdminDocsPage({
  params,
}: {
  params: Promise<{ locale: string; projectId: string }>
}) {
  const { locale, projectId } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const project = await prisma.clientProject.findUnique({
    where: { id: projectId },
  })

  if (!project) notFound()

  const docs = await getAdminProjectDocs(projectId)
  const t = await getTranslations({ locale, namespace: "admin.docs" })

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

      <DocsAdminClient
        docs={JSON.parse(JSON.stringify(docs))}
        projectId={projectId}
        locale={locale}
      />
    </div>
  )
}
