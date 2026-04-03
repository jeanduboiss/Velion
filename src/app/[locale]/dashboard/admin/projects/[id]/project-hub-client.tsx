'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, useParams } from 'next/navigation'

import { ProjectForm } from '@/components/dashboard/admin/project-form'
import { ProjectChangelogSection } from './project-changelog-section'
import { ProjectDocsSection } from './project-docs-section'
import { ProjectInvoicesSection } from './project-invoices-section'
import { ProjectRoadmapSection } from './project-roadmap-section'

interface ProjectHubClientProps {
  projectId: string
  initialData: {
    id: string
    client_id: string
    project_name: string
    project_slug: string
    project_url: string | null
    description: string | null
    is_active: boolean
    budget_estimated: string | number | null
    budget_currency: string
    start_date: string | null
    end_date: string | null
    technologies: string[]
    repo_url: string | null
    status: string
    logo_url: string | null
    internal_notes: string | null
    priority: string
    progress: number
  }
  clients: { id: string; full_name: string | null; email: string | null }[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  changelogEntries: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  invoices: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  documents: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  roadmapItems: any[]
  defaultTab: string
}

const tabs = ['overview', 'changelog', 'docs', 'invoices', 'roadmap'] as const

export function ProjectHubClient({
  projectId,
  initialData,
  clients,
  changelogEntries,
  invoices,
  documents,
  roadmapItems,
  defaultTab,
}: ProjectHubClientProps) {
  const t = useTranslations('admin.manageProjects')
  const router = useRouter()
  const params = useParams()
  const locale = params.locale as string
  const [activeTab, setActiveTab] = useState(
    tabs.includes(defaultTab as typeof tabs[number]) ? defaultTab : 'overview'
  )

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    router.replace(`/${locale}/dashboard/admin/projects/${projectId}?tab=${tab}`, { scroll: false })
  }

  return (
    <div className="space-y-6">
      {/* Tab Bar */}
      <div className="flex gap-1 p-1 bg-[#141414] border border-white/[0.05] rounded-xl overflow-x-auto shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-white/[0.08] text-white'
                : 'text-white/40 hover:text-white/60 hover:bg-white/[0.04]'
            }`}
          >
            {t(`tabs.${tab}` as 'tabs.overview')}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <ProjectForm initialData={initialData} clients={clients} />
      )}

      {activeTab === 'changelog' && (
        <ProjectChangelogSection projectId={projectId} entries={changelogEntries} />
      )}

      {activeTab === 'docs' && (
        <ProjectDocsSection projectId={projectId} docs={documents} />
      )}

      {activeTab === 'invoices' && (
        <ProjectInvoicesSection projectId={projectId} invoices={invoices} />
      )}

      {activeTab === 'roadmap' && (
        <ProjectRoadmapSection projectId={projectId} items={roadmapItems} />
      )}
    </div>
  )
}
