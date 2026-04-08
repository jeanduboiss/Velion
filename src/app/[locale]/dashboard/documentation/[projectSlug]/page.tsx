import { redirect, notFound } from 'next/navigation'
import { getCurrentUserProfile, requireClient } from '@/lib/auth/permissions'
import { prisma } from '@/lib/prisma/client'
import {
  getOnboardingData,
  getResources,
  getLegalDocuments,
  getSectionsData,
} from '@/lib/actions/documentation'
import { DocumentationClient } from './documentation-client'

type ValidTab = 'onboarding' | 'resources' | 'legal' | 'sections'

const VALID_TABS: ValidTab[] = ['onboarding', 'resources', 'legal', 'sections']

export default async function DocumentationProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; projectSlug: string }>
  searchParams: Promise<{ tab?: string }>
}) {
  const { locale, projectSlug } = await params
  const { tab } = await searchParams

  const profile = await getCurrentUserProfile()
  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  await requireClient()

  const project = await prisma.clientProject.findUnique({
    where: { project_slug: projectSlug },
    select: {
      id: true,
      project_name: true,
      project_slug: true,
      logo_url: true,
      client_id: true,
    },
  })

  if (!project) {
    notFound()
  }

  if (profile.role !== 'admin' && project.client_id !== profile.id) {
    notFound()
  }

  const activeTab: ValidTab = VALID_TABS.includes(tab as ValidTab)
    ? (tab as ValidTab)
    : 'onboarding'

  const [onboardingData, resources, legalDocs, sectionsData] = await Promise.all([
    activeTab === 'onboarding' ? getOnboardingData(project.id) : Promise.resolve([]),
    activeTab === 'resources' ? getResources(project.id) : Promise.resolve([]),
    activeTab === 'legal' ? getLegalDocuments(project.id) : Promise.resolve([]),
    activeTab === 'sections' ? getSectionsData(project.id) : Promise.resolve([]),
  ])

  return (
    <DocumentationClient
      project={{
        id: project.id,
        name: project.project_name,
        slug: project.project_slug,
        logoUrl: project.logo_url,
      }}
      activeTab={activeTab}
      isAdmin={profile.role === 'admin'}
      profileId={profile.id}
      locale={locale}
      onboardingData={JSON.parse(JSON.stringify(onboardingData))}
      resources={JSON.parse(JSON.stringify(resources))}
      legalDocs={JSON.parse(JSON.stringify(legalDocs))}
      sectionsData={JSON.parse(JSON.stringify(sectionsData))}
    />
  )
}
