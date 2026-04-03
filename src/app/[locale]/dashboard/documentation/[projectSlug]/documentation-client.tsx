'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useCallback } from 'react'
import { OnboardingTab } from '@/components/dashboard/documentation/tab-onboarding/onboarding-tab'
import { ResourcesTab } from '@/components/dashboard/documentation/tab-resources/resources-tab'
import { LegalTab } from '@/components/dashboard/documentation/tab-legal/legal-tab'
import { SectionsTab } from '@/components/dashboard/documentation/tab-sections/sections-tab'
import type {
  OnboardingSectionWithQuestions,
  ResourceData,
  LegalDocData,
  SectionWithBlocks,
} from '@/components/dashboard/documentation/types'

type ValidTab = 'onboarding' | 'resources' | 'legal' | 'sections'

interface DocumentationClientProps {
  project: {
    id: string
    name: string
    slug: string
    logoUrl: string | null
  }
  activeTab: ValidTab
  isAdmin: boolean
  profileId: string
  locale: string
  onboardingData: OnboardingSectionWithQuestions[]
  resources: ResourceData[]
  legalDocs: LegalDocData[]
  sectionsData: SectionWithBlocks[]
}

const TABS: ValidTab[] = ['onboarding', 'resources', 'legal', 'sections']

export function DocumentationClient({
  project,
  activeTab,
  isAdmin,
  profileId,
  locale,
  onboardingData,
  resources,
  legalDocs,
  sectionsData,
}: DocumentationClientProps) {
  const t = useTranslations('dashboard.documentation')
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleTabChange = useCallback(
    (tab: ValidTab) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set('tab', tab)
      router.push(`${pathname}?${params.toString()}`)
    },
    [router, pathname, searchParams],
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg md:text-xl font-semibold text-white">
          {t('title')} — {project.name}
        </h1>
      </div>

      {/* Tab bar */}
      <div className="flex gap-0 border-b border-white/[0.06] overflow-x-auto scrollbar-none -mx-1 px-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`px-4 sm:px-5 py-3 text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-all border-b-2 -mb-px shrink-0 ${
              activeTab === tab
                ? 'border-[#ff7a2e] text-white'
                : 'border-transparent text-white/35 hover:text-white/60'
            }`}
          >
            {t(`tabs.${tab}` as Parameters<typeof t>[0])}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'onboarding' && (
        <OnboardingTab
          projectId={project.id}
          sections={onboardingData}
          isAdmin={isAdmin}
        />
      )}
      {activeTab === 'resources' && (
        <ResourcesTab
          projectId={project.id}
          resources={resources}
          isAdmin={isAdmin}
        />
      )}
      {activeTab === 'legal' && (
        <LegalTab
          projectId={project.id}
          documents={legalDocs}
          isAdmin={isAdmin}
          profileId={profileId}
        />
      )}
      {activeTab === 'sections' && (
        <SectionsTab
          projectId={project.id}
          sections={sectionsData}
          isAdmin={isAdmin}
          profileId={profileId}
        />
      )}
    </div>
  )
}
