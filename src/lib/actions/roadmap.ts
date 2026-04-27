'use server'

import { prisma } from '@/lib/prisma/client'
import { requireAdmin, requireClient } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import { revalidatePath } from 'next/cache'

export async function getRoadmapItems(projectId: string) {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  return prisma.roadmapItem.findMany({
    where: { project_id: projectId },
    orderBy: [{ start_date: 'asc' }, { sort_order: 'asc' }],
  })
}

export async function getRoadmapItemsForProjects(projectIds: string[]) {
  const profile = await requireClient()
  const uniqueProjectIds = [...new Set(projectIds)]

  if (uniqueProjectIds.length === 0) return []

  if (profile.role !== 'admin') {
    const allowedProjects = await prisma.clientProject.count({
      where: { id: { in: uniqueProjectIds }, client_id: profile.id },
    })
    if (allowedProjects !== uniqueProjectIds.length) throw new Error('Access denied')
  }

  return prisma.roadmapItem.findMany({
    where: { project_id: { in: uniqueProjectIds } },
    orderBy: [{ project_id: 'asc' }, { start_date: 'asc' }, { sort_order: 'asc' }],
  })
}

export async function getAllRoadmapItems() {
  await requireAdmin()
  return prisma.roadmapItem.findMany({
    orderBy: [{ start_date: 'asc' }, { sort_order: 'asc' }],
    include: {
      project: { select: { id: true, project_name: true, project_slug: true } },
    },
  })
}

export async function createRoadmapItem(data: {
  project_id: string
  title: string
  description?: string
  status: string
  category: string
  start_date?: string | null
  end_date?: string | null
}): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    const item = await prisma.roadmapItem.create({
      data: {
        project_id: data.project_id,
        title: data.title,
        description: data.description || null,
        status: data.status,
        category: data.category,
        start_date: data.start_date ? new Date(data.start_date) : null,
        end_date: data.end_date ? new Date(data.end_date) : null,
      },
    })

    await logAudit({
      userId: admin.id,
      action: 'create',
      entityType: 'roadmap_item',
      entityId: item.id,
      metadata: { title: data.title },
    })

    revalidatePath('/dashboard/roadmap')
    revalidatePath('/dashboard/admin/roadmap')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function updateRoadmapItem(
  id: string,
  data: {
    title: string
    description?: string
    status: string
    category: string
    start_date?: string | null
    end_date?: string | null
  }
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    await prisma.roadmapItem.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description || null,
        status: data.status,
        category: data.category,
        start_date: data.start_date ? new Date(data.start_date) : null,
        end_date: data.end_date ? new Date(data.end_date) : null,
      },
    })

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'roadmap_item',
      entityId: id,
      metadata: { title: data.title },
    })

    revalidatePath('/dashboard/roadmap')
    revalidatePath('/dashboard/admin/roadmap')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function deleteRoadmapItem(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.roadmapItem.delete({ where: { id } })

    await logAudit({
      userId: admin.id,
      action: 'delete',
      entityType: 'roadmap_item',
      entityId: id,
    })

    revalidatePath('/dashboard/roadmap')
    revalidatePath('/dashboard/admin/roadmap')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
