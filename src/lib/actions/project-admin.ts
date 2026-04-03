'use server'

import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

/* ─── Schemas ─── */

const projectSchema = z.object({
  client_id: z.string().uuid(),
  project_name: z.string().min(1),
  project_slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  project_url: z.string().url().or(z.literal('')).optional(),
  description: z.string().optional(),
  is_active: z.boolean(),
  // Extended fields
  budget_estimated: z.number().nullable().optional(),
  budget_currency: z.string().default('USD'),
  start_date: z.string().nullable().optional(),
  end_date: z.string().nullable().optional(),
  technologies: z.array(z.string()).default([]),
  repo_url: z.string().url().or(z.literal('')).optional(),
  status: z.string().default('planning'),
  logo_url: z.string().url().or(z.literal('')).optional(),
  internal_notes: z.string().optional(),
  priority: z.string().default('medium'),
  progress: z.number().min(0).max(100).default(0),
  clarity_api_token: z.string().optional(),
})

const changelogSchema = z.object({
  project_id: z.string().uuid(),
  version: z.string().optional(),
  title: z.string().min(1),
  content: z.string().min(1),
  type: z.enum(['feature', 'fix', 'improvement', 'update']),
  is_published: z.boolean(),
})

export type ProjectInput = z.infer<typeof projectSchema>
export type ChangelogInput = z.infer<typeof changelogSchema>

/* ─── Projects ─── */

export async function getAdminProjects() {
  await requireAdmin()
  return prisma.clientProject.findMany({
    orderBy: { updated_at: 'desc' },
    include: {
      client: { select: { id: true, full_name: true, email: true } },
      _count: { select: { changelog: true, invoices: true, documents: true, roadmapItems: true } },
    },
  })
}

export async function getAdminProject(id: string) {
  await requireAdmin()
  return prisma.clientProject.findUnique({
    where: { id },
    include: {
      client: { select: { id: true, full_name: true, email: true } },
      changelog: { orderBy: { published_at: 'desc' } },
      invoices: { include: { items: true }, orderBy: { created_at: 'desc' } },
      documents: { orderBy: [{ sort_order: 'asc' }, { created_at: 'asc' }] },
      roadmapItems: { orderBy: [{ start_date: 'asc' }, { sort_order: 'asc' }] },
    },
  })
}

export async function createProject(
  data: ProjectInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const parsed = projectSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }
    const project = await prisma.clientProject.create({
      data: {
        client_id: parsed.data.client_id,
        project_name: parsed.data.project_name,
        project_slug: parsed.data.project_slug,
        project_url: parsed.data.project_url || null,
        description: parsed.data.description || null,
        is_active: parsed.data.is_active,
        budget_estimated: parsed.data.budget_estimated ?? null,
        budget_currency: parsed.data.budget_currency,
        start_date: parsed.data.start_date ? new Date(parsed.data.start_date) : null,
        end_date: parsed.data.end_date ? new Date(parsed.data.end_date) : null,
        technologies: parsed.data.technologies,
        repo_url: parsed.data.repo_url || null,
        status: parsed.data.status,
        logo_url: parsed.data.logo_url || null,
        internal_notes: parsed.data.internal_notes || null,
        priority: parsed.data.priority,
        progress: parsed.data.progress,
      },
    })
    await logAudit({
      userId: admin.id,
      action: 'create',
      entityType: 'project',
      entityId: project.id,
      metadata: { slug: parsed.data.project_slug },
    })
    revalidatePath('/dashboard/admin/projects')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function updateProject(
  id: string,
  data: ProjectInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const parsed = projectSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }
    await prisma.clientProject.update({
      where: { id },
      data: {
        client_id: parsed.data.client_id,
        project_name: parsed.data.project_name,
        project_slug: parsed.data.project_slug,
        project_url: parsed.data.project_url || null,
        description: parsed.data.description || null,
        is_active: parsed.data.is_active,
        budget_estimated: parsed.data.budget_estimated ?? null,
        budget_currency: parsed.data.budget_currency,
        start_date: parsed.data.start_date ? new Date(parsed.data.start_date) : null,
        end_date: parsed.data.end_date ? new Date(parsed.data.end_date) : null,
        technologies: parsed.data.technologies,
        repo_url: parsed.data.repo_url || null,
        status: parsed.data.status,
        logo_url: parsed.data.logo_url || null,
        internal_notes: parsed.data.internal_notes || null,
        priority: parsed.data.priority,
        progress: parsed.data.progress,
      },
    })
    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'project',
      entityId: id,
      metadata: { slug: parsed.data.project_slug },
    })
    revalidatePath('/dashboard/admin/projects')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function deleteProject(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.clientProject.delete({ where: { id } })
    await logAudit({
      userId: admin.id,
      action: 'delete',
      entityType: 'project',
      entityId: id,
    })
    revalidatePath('/dashboard/admin/projects')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Changelog Entries ─── */

export async function createChangelogEntry(
  data: ChangelogInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const parsed = changelogSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }
    const entry = await prisma.changelogEntry.create({
      data: {
        ...parsed.data,
        version: parsed.data.version || null,
        published_at: new Date(),
      },
    })
    await logAudit({
      userId: admin.id,
      action: 'create',
      entityType: 'changelog',
      entityId: entry.id,
      metadata: { title: parsed.data.title },
    })
    revalidatePath('/dashboard/admin/projects')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function updateChangelogEntry(
  id: string,
  data: ChangelogInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const parsed = changelogSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }
    await prisma.changelogEntry.update({
      where: { id },
      data: {
        ...parsed.data,
        version: parsed.data.version || null,
      },
    })
    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'changelog',
      entityId: id,
      metadata: { title: parsed.data.title },
    })
    revalidatePath('/dashboard/admin/projects')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function deleteChangelogEntry(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.changelogEntry.delete({ where: { id } })
    await logAudit({
      userId: admin.id,
      action: 'delete',
      entityType: 'changelog',
      entityId: id,
    })
    revalidatePath('/dashboard/admin/projects')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Client Users (for dropdown) ─── */

export async function getClientUsers() {
  await requireAdmin()
  return prisma.profile.findMany({
    where: { is_client: true },
    select: { id: true, full_name: true, email: true },
    orderBy: { full_name: 'asc' },
  })
}
