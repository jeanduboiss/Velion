import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'

import { requireAdmin } from '@/lib/auth/permissions'
import { getAdminProject, getClientUsers } from '@/lib/actions/project-admin'
import { Button } from '@/components/ui/button'
import { ProjectHubClient } from './project-hub-client'

export default async function AdminProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>
  searchParams: Promise<{ tab?: string }>
}) {
  const { locale, id } = await params
  const { tab } = await searchParams

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'admin.manageProjects' })
  const [project, clients] = await Promise.all([
    getAdminProject(id),
    getClientUsers(),
  ])

  if (!project) {
    notFound()
  }

  // Serialize for client components
  const serializedProject = JSON.parse(JSON.stringify(project))

  const initialData = {
    id: project.id,
    client_id: project.client_id,
    project_name: project.project_name,
    project_slug: project.project_slug,
    project_url: project.project_url,
    description: project.description,
    is_active: project.is_active,
    budget_estimated: project.budget_estimated ? String(project.budget_estimated) : null,
    budget_currency: project.budget_currency,
    start_date: project.start_date ? project.start_date.toISOString().split('T')[0] : null,
    end_date: project.end_date ? project.end_date.toISOString().split('T')[0] : null,
    technologies: project.technologies,
    repo_url: project.repo_url,
    status: project.status,
    logo_url: project.logo_url,
    internal_notes: project.internal_notes,
    priority: project.priority,
    progress: project.progress,
  }

  const changelogEntries = serializedProject.changelog
  const invoices = serializedProject.invoices
  const documents = serializedProject.documents
  const roadmapItems = serializedProject.roadmapItems

  return (
    <div className="space-y-8">
      {/* Back + Header */}
      <div>
        <Button
          variant="ghost"
          asChild
          className="text-white/40 hover:text-white hover:bg-white/[0.06] -ml-3 mb-4"
        >
          <Link href={`/${locale}/dashboard/admin/projects`}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t('title')}
          </Link>
        </Button>

        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {project.project_name}
        </h1>
        <p className="text-white/30 text-sm mt-1">
          {project.client?.full_name || project.client?.email}
        </p>
      </div>

      {/* Project Hub with Tabs */}
      <ProjectHubClient
        projectId={project.id}
        initialData={initialData}
        clients={clients}
        changelogEntries={changelogEntries}
        invoices={invoices}
        documents={documents}
        roadmapItems={roadmapItems}
        defaultTab={tab || 'overview'}
      />
    </div>
  )
}
