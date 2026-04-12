/* ─── Onboarding ─── */

export interface OnboardingAnswerData {
  id: string
  question_id: string
  project_id: string
  client_id: string
  content: string
  updated_at: string
}

export interface OnboardingQuestionData {
  id: string
  section_id: string
  text: string
  is_required: boolean
  sort_order: number
  created_at: string
  answers: OnboardingAnswerData[]
}

export interface OnboardingSectionWithQuestions {
  id: string
  project_id: string
  title: string
  description: string | null
  sort_order: number
  created_at: string
  updated_at: string
  questions: OnboardingQuestionData[]
}

/* ─── Resources ─── */

export interface ResourceData {
  id: string
  project_id: string
  title: string
  description: string | null
  url: string
  platform: string
  sort_order: number
  created_by: string
  created_at: string
  updated_at: string
}

/* ─── Legal ─── */

export interface LegalDocData {
  id: string
  project_id: string
  type: string
  title: string
  version: string
  content_markdown: string
  admin_file_url: string | null
  client_file_url: string | null
  status: string
  accepted_at: string | null
  accepted_by_id: string | null
  created_at: string
  updated_at: string
}

/* ─── Sections ─── */

export interface SectionFormAnswerData {
  id: string
  block_id: string
  client_id: string
  question_id: string
  content: string
  updated_at: string
}

export interface SectionBlockData {
  id: string
  section_id: string
  type: string
  content: Record<string, unknown>
  sort_order: number
  created_at: string
  updated_at: string
  formAnswers: SectionFormAnswerData[]
}

export interface SectionWithBlocks {
  id: string
  project_id: string
  title: string
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
  blocks: SectionBlockData[]
}

/* ─── Platforms ─── */

export const PLATFORMS = [
  'google_drive',
  'onedrive',
  'dropbox',
  'youtube',
  'notion',
  'figma',
  'loom',
  'miro',
  'link',
] as const

export type Platform = (typeof PLATFORMS)[number]

export function detectPlatform(url: string): Platform {
  try {
    const hostname = new URL(url).hostname.toLowerCase()
    if (hostname.includes('drive.google') || hostname.includes('docs.google')) return 'google_drive'
    if (hostname.includes('onedrive') || hostname.includes('sharepoint')) return 'onedrive'
    if (hostname.includes('dropbox')) return 'dropbox'
    if (hostname.includes('youtube') || hostname.includes('youtu.be')) return 'youtube'
    if (hostname.includes('notion')) return 'notion'
    if (hostname.includes('figma')) return 'figma'
    if (hostname.includes('loom')) return 'loom'
    if (hostname.includes('miro')) return 'miro'
  } catch {
    // invalid URL
  }
  return 'link'
}
