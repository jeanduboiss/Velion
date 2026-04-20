'use server'

import { prisma } from '@/lib/prisma/client'
import type { InputJsonValue } from '@/generated/prisma/internal/prismaNamespace'
import {
  getCurrentUserProfile,
  requireAdmin,
  requireClient,
} from '@/lib/auth/permissions'
import { revalidatePath } from 'next/cache'

/* ─── Helpers ─── */

function revalidateDocumentation() {
  revalidatePath('/dashboard/documentation')
  revalidatePath('/[locale]/dashboard/documentation', 'layout')
}

type ActionResult<T = undefined> = T extends undefined
  ? { success: true } | { success: false; error: string }
  : { success: true; data: T } | { success: false; error: string }

/* ═══════════════════════════════════════════════════════
   ONBOARDING
   ═══════════════════════════════════════════════════════ */

export async function getOnboardingData(projectId: string) {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  const sections = await prisma.onboardingSection.findMany({
    where: { project_id: projectId },
    orderBy: { sort_order: 'asc' },
    include: {
      questions: {
        orderBy: { sort_order: 'asc' },
        include: {
          answers: {
            where: { project_id: projectId },
          },
        },
      },
    },
  })

  return sections
}

export async function saveOnboardingAnswer(
  questionId: string,
  projectId: string,
  content: string,
): Promise<ActionResult> {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) return { success: false, error: 'Access denied' }
  }

  try {
    await prisma.onboardingAnswer.upsert({
      where: {
        question_id_project_id: {
          question_id: questionId,
          project_id: projectId,
        },
      },
      create: {
        question_id: questionId,
        project_id: projectId,
        client_id: profile.id,
        content,
      },
      update: {
        content,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[saveOnboardingAnswer]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save answer' }
  }
}

export async function createOnboardingSection(
  projectId: string,
  title: string,
  description?: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    const maxOrder = await prisma.onboardingSection.aggregate({
      where: { project_id: projectId },
      _max: { sort_order: true },
    })

    await prisma.onboardingSection.create({
      data: {
        project_id: projectId,
        title,
        description: description ?? null,
        sort_order: (maxOrder._max.sort_order ?? -1) + 1,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[createOnboardingSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create section' }
  }
}

export async function updateOnboardingSection(
  id: string,
  title: string,
  description?: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.onboardingSection.update({
      where: { id },
      data: { title, description: description ?? null },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[updateOnboardingSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update section' }
  }
}

export async function deleteOnboardingSection(id: string): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.onboardingSection.delete({ where: { id } })
    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[deleteOnboardingSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete section' }
  }
}

export async function createOnboardingQuestion(
  sectionId: string,
  text: string,
  isRequired: boolean,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    const maxOrder = await prisma.onboardingQuestion.aggregate({
      where: { section_id: sectionId },
      _max: { sort_order: true },
    })

    await prisma.onboardingQuestion.create({
      data: {
        section_id: sectionId,
        text,
        is_required: isRequired,
        sort_order: (maxOrder._max.sort_order ?? -1) + 1,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[createOnboardingQuestion]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create question' }
  }
}

export async function updateOnboardingQuestion(
  id: string,
  text: string,
  isRequired: boolean,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.onboardingQuestion.update({
      where: { id },
      data: { text, is_required: isRequired },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[updateOnboardingQuestion]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update question' }
  }
}

export async function deleteOnboardingQuestion(id: string): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.onboardingQuestion.delete({ where: { id } })
    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[deleteOnboardingQuestion]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete question' }
  }
}

/* ═══════════════════════════════════════════════════════
   RESOURCES
   ═══════════════════════════════════════════════════════ */

export async function getResources(projectId: string) {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  return prisma.documentationResource.findMany({
    where: { project_id: projectId },
    orderBy: { sort_order: 'asc' },
  })
}

export async function createResource(
  projectId: string,
  data: { title: string; description?: string; url: string; platform: string },
): Promise<ActionResult> {
  const profile = await requireAdmin()

  try {
    const maxOrder = await prisma.documentationResource.aggregate({
      where: { project_id: projectId },
      _max: { sort_order: true },
    })

    await prisma.documentationResource.create({
      data: {
        project_id: projectId,
        title: data.title,
        description: data.description ?? null,
        url: data.url,
        platform: data.platform,
        sort_order: (maxOrder._max.sort_order ?? -1) + 1,
        created_by: profile.id,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[createResource]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create resource' }
  }
}

export async function updateResource(
  id: string,
  data: { title: string; description?: string; url: string; platform: string },
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.documentationResource.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description ?? null,
        url: data.url,
        platform: data.platform,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[updateResource]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update resource' }
  }
}

export async function deleteResource(id: string): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.documentationResource.delete({ where: { id } })
    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[deleteResource]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete resource' }
  }
}

/* ═══════════════════════════════════════════════════════
   LEGAL
   ═══════════════════════════════════════════════════════ */

const LEGAL_TYPES = ['contract', 'terms', 'privacy'] as const

export async function getLegalDocuments(projectId: string) {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  const existing = await prisma.legalDocument.findMany({
    where: { project_id: projectId },
  })

  const existingTypes = existing.map((d) => d.type)
  const missing = LEGAL_TYPES.filter((t) => !existingTypes.includes(t))

  if (missing.length > 0) {
    await prisma.legalDocument.createMany({
      data: missing.map((type) => ({
        project_id: projectId,
        type,
        title: '',
        status: 'draft',
      })),
    })

    return prisma.legalDocument.findMany({
      where: { project_id: projectId },
      orderBy: { type: 'asc' },
    })
  }

  return existing.sort((a, b) => a.type.localeCompare(b.type))
}

export async function updateLegalContent(
  projectId: string,
  type: string,
  data: { title: string; version: string; content_markdown: string },
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type } },
      data: {
        title: data.title,
        version: data.version,
        content_markdown: data.content_markdown,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[updateLegalContent]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update legal content' }
  }
}

export async function publishLegalDocument(
  projectId: string,
  type: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type } },
      data: { status: 'pending_client' },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[publishLegalDocument]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to publish document' }
  }
}

export async function acceptLegalDocument(
  projectId: string,
  type: string,
): Promise<ActionResult> {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) return { success: false, error: 'Access denied' }
  }

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type } },
      data: {
        status: 'accepted',
        accepted_at: new Date(),
        accepted_by_id: profile.id,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[acceptLegalDocument]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to accept document' }
  }
}

export async function uploadAdminFile(
  projectId: string,
  type: string,
  fileUrl: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type } },
      data: {
        admin_file_url: fileUrl,
        status: 'pending_client',
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[uploadAdminFile]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to upload file' }
  }
}

export async function uploadClientFile(
  projectId: string,
  type: string,
  fileUrl: string,
): Promise<ActionResult> {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) return { success: false, error: 'Access denied' }
  }

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type } },
      data: {
        client_file_url: fileUrl,
        status: 'client_uploaded',
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[uploadClientFile]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to upload file' }
  }
}

export async function confirmContractSigned(
  projectId: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type: 'contract' } },
      data: { status: 'signed' },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[confirmContractSigned]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to confirm signature' }
  }
}

export async function rejectClientFile(
  projectId: string,
  reason?: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.legalDocument.update({
      where: { project_id_type: { project_id: projectId, type: 'contract' } },
      data: {
        status: 'pending_client',
        client_file_url: null,
        rejection_reason: reason ?? null,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[rejectClientFile]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to reject file' }
  }
}

/* ═══════════════════════════════════════════════════════
   SECTIONS
   ═══════════════════════════════════════════════════════ */

export async function getSectionsData(projectId: string) {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  return prisma.documentationSection.findMany({
    where: { project_id: projectId },
    orderBy: { sort_order: 'asc' },
    include: {
      blocks: {
        orderBy: { sort_order: 'asc' },
        include: {
          formAnswers: true,
        },
      },
    },
  })
}

export async function createDocSection(
  projectId: string,
  title: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    const maxOrder = await prisma.documentationSection.aggregate({
      where: { project_id: projectId },
      _max: { sort_order: true },
    })

    await prisma.documentationSection.create({
      data: {
        project_id: projectId,
        title,
        sort_order: (maxOrder._max.sort_order ?? -1) + 1,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[createDocSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create section' }
  }
}

export async function updateDocSection(
  id: string,
  title: string,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.documentationSection.update({
      where: { id },
      data: { title },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[updateDocSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update section' }
  }
}

export async function toggleDocSection(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.documentationSection.update({
      where: { id },
      data: { is_active: isActive },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[toggleDocSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to toggle section' }
  }
}

export async function deleteDocSection(id: string): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.documentationSection.delete({ where: { id } })
    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[deleteDocSection]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete section' }
  }
}

export async function createSectionBlock(
  sectionId: string,
  type: string,
  content: Record<string, unknown>,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    const maxOrder = await prisma.sectionBlock.aggregate({
      where: { section_id: sectionId },
      _max: { sort_order: true },
    })

    const jsonContent = JSON.parse(JSON.stringify(content)) as InputJsonValue

    await prisma.sectionBlock.create({
      data: {
        section_id: sectionId,
        type,
        content: jsonContent,
        sort_order: (maxOrder._max.sort_order ?? -1) + 1,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[createSectionBlock]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create block' }
  }
}

export async function updateSectionBlock(
  id: string,
  content: Record<string, unknown>,
): Promise<ActionResult> {
  await requireAdmin()

  try {
    const jsonContent = JSON.parse(JSON.stringify(content)) as InputJsonValue

    await prisma.sectionBlock.update({
      where: { id },
      data: { content: jsonContent },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[updateSectionBlock]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update block' }
  }
}

export async function deleteSectionBlock(id: string): Promise<ActionResult> {
  await requireAdmin()

  try {
    await prisma.sectionBlock.delete({ where: { id } })
    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[deleteSectionBlock]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete block' }
  }
}

export async function saveSectionFormAnswer(
  blockId: string,
  clientId: string,
  questionId: string,
  content: string,
): Promise<ActionResult> {
  const profile = await requireClient()

  // Verify the caller is only submitting answers for themselves
  if (profile.role !== 'admin' && profile.id !== clientId) {
    return { success: false, error: 'Access denied' }
  }

  try {
    await prisma.sectionFormAnswer.upsert({
      where: {
        block_id_client_id_question_id: {
          block_id: blockId,
          client_id: clientId,
          question_id: questionId,
        },
      },
      create: {
        block_id: blockId,
        client_id: clientId,
        question_id: questionId,
        content,
      },
      update: {
        content,
      },
    })

    revalidateDocumentation()
    return { success: true }
  } catch (err) {
    console.error('[saveSectionFormAnswer]', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save answer' }
  }
}
