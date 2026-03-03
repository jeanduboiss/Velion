'use server'

import { prisma } from '@/lib/prisma/client'
import {
  getCurrentUserProfile,
  requireAdmin,
  requireClient,
} from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import { revalidatePath } from 'next/cache'

/* ─── Types ─── */

export interface TicketFilters {
  status?: string
  priority?: string
  labelId?: string
  assigneeId?: string
}

/* ─── Projects for ticket creation ─── */

export async function getClientProjectsForTickets() {
  const profile = await requireClient()

  if (profile.role === 'admin') {
    return prisma.clientProject.findMany({
      where: { is_active: true },
      select: { id: true, project_name: true, project_slug: true },
      orderBy: { project_name: 'asc' },
    })
  }

  return prisma.clientProject.findMany({
    where: { client_id: profile.id, is_active: true },
    select: { id: true, project_name: true, project_slug: true },
    orderBy: { project_name: 'asc' },
  })
}

/* ─── Get project tickets (client view) ─── */

export async function getProjectTickets(
  projectId: string,
  filters?: TicketFilters
) {
  const profile = await requireClient()

  // Verify client owns this project (admin can access all)
  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) {
      throw new Error('Access denied')
    }
  }

  const where: Record<string, unknown> = { project_id: projectId }
  if (filters?.status) where.status = filters.status
  if (filters?.priority) where.priority = filters.priority
  if (filters?.labelId) {
    where.labels = { some: { label_id: filters.labelId } }
  }
  if (filters?.assigneeId) {
    where.assigned_to_id = filters.assigneeId === 'unassigned' ? null : filters.assigneeId
  }

  return prisma.ticket.findMany({
    where,
    include: {
      author: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      assignedTo: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      labels: { include: { label: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { created_at: 'desc' },
  })
}

/* ─── Get all tickets (admin only) ─── */

export async function getAllTickets(filters?: TicketFilters) {
  await requireAdmin()

  const where: Record<string, unknown> = {}
  if (filters?.status) where.status = filters.status
  if (filters?.priority) where.priority = filters.priority
  if (filters?.labelId) {
    where.labels = { some: { label_id: filters.labelId } }
  }
  if (filters?.assigneeId) {
    where.assigned_to_id = filters.assigneeId === 'unassigned' ? null : filters.assigneeId
  }

  return prisma.ticket.findMany({
    where,
    include: {
      project: { select: { id: true, project_name: true, project_slug: true } },
      author: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      assignedTo: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      labels: { include: { label: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { created_at: 'desc' },
  })
}

/* ─── Get single ticket with details ─── */

export async function getTicket(ticketId: string) {
  const profile = await requireClient()

  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId },
    include: {
      project: { select: { id: true, project_name: true, project_slug: true, client_id: true } },
      author: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      assignedTo: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      labels: { include: { label: true } },
      comments: {
        include: {
          author: { select: { id: true, full_name: true, email: true, avatar_url: true } },
        },
        orderBy: { created_at: 'asc' },
      },
    },
  })

  if (!ticket) return null

  // Access check: must be admin or client of the project
  if (profile.role !== 'admin' && ticket.project.client_id !== profile.id) {
    return null
  }

  return ticket
}

/* ─── Create ticket ─── */

export async function createTicket(data: {
  project_id: string
  title: string
  description: string
  priority: string
  assigned_to_id?: string
}): Promise<{ success: boolean; ticketId?: string; error?: string }> {
  try {
    const profile = await requireClient()

    // Verify access to the project
    if (profile.role !== 'admin') {
      const project = await prisma.clientProject.findFirst({
        where: { id: data.project_id, client_id: profile.id },
      })
      if (!project) {
        return { success: false, error: 'Access denied' }
      }
    }

    // Auto-increment number per project
    const ticketCount = await prisma.ticket.count({
      where: { project_id: data.project_id },
    })

    const ticket = await prisma.ticket.create({
      data: {
        project_id: data.project_id,
        author_id: profile.id,
        assigned_to_id: profile.role === 'admin' ? (data.assigned_to_id ?? null) : null,
        number: ticketCount + 1,
        title: data.title,
        description: data.description,
        priority: data.priority,
        status: 'open',
      },
    })

    await logAudit({
      userId: profile.id,
      action: 'create',
      entityType: 'ticket',
      entityId: ticket.id,
      metadata: { title: data.title, number: ticketCount + 1, assigned_to_id: data.assigned_to_id },
    })

    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')

    return { success: true, ticketId: ticket.id }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Update ticket status (admin only) ─── */

export async function updateTicketStatus(
  ticketId: string,
  status: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    const updateData: Record<string, unknown> = { status }
    if (status === 'closed') {
      updateData.closed_at = new Date()
    } else {
      updateData.closed_at = null
    }

    await prisma.ticket.update({
      where: { id: ticketId },
      data: updateData,
    })

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'ticket',
      entityId: ticketId,
      metadata: { status },
    })

    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Update ticket priority (admin only) ─── */

export async function updateTicketPriority(
  ticketId: string,
  priority: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    await prisma.ticket.update({
      where: { id: ticketId },
      data: { priority },
    })

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'ticket',
      entityId: ticketId,
      metadata: { priority },
    })

    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Add comment ─── */

export async function addComment(
  ticketId: string,
  content: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const profile = await requireClient()

    // Verify access to the ticket's project
    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
      include: { project: { select: { client_id: true } } },
    })

    if (!ticket) {
      return { success: false, error: 'Ticket not found' }
    }

    if (profile.role !== 'admin' && ticket.project.client_id !== profile.id) {
      return { success: false, error: 'Access denied' }
    }

    const comment = await prisma.ticketComment.create({
      data: {
        ticket_id: ticketId,
        author_id: profile.id,
        content,
      },
    })

    await logAudit({
      userId: profile.id,
      action: 'create',
      entityType: 'ticket_comment',
      entityId: comment.id,
      metadata: { ticketId },
    })

    revalidatePath(`/dashboard/tickets/${ticketId}`)

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Labels ─── */

export async function getLabels() {
  return prisma.ticketLabel.findMany({
    orderBy: { name: 'asc' },
  })
}

export async function createLabel(
  name: string,
  color: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    const label = await prisma.ticketLabel.create({
      data: { name, color },
    })

    await logAudit({
      userId: admin.id,
      action: 'create',
      entityType: 'ticket_label',
      entityId: label.id,
      metadata: { name, color },
    })

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/* ─── Assignable users for a project ─── */

export async function getAssignableUsers(projectId: string) {
  await requireClient()

  const project = await prisma.clientProject.findUnique({
    where: { id: projectId },
    select: { client_id: true },
  })

  if (!project) return []

  return prisma.profile.findMany({
    where: {
      OR: [
        { role: 'admin' },
        { id: project.client_id },
      ],
    },
    select: { id: true, full_name: true, email: true, avatar_url: true },
    orderBy: { full_name: 'asc' },
  })
}

/* ─── Assign ticket (admin only) ─── */

export async function assignTicket(
  ticketId: string,
  assigneeId: string | null
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    await prisma.ticket.update({
      where: { id: ticketId },
      data: { assigned_to_id: assigneeId },
    })

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'ticket',
      entityId: ticketId,
      metadata: { assigned_to_id: assigneeId },
    })

    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    revalidatePath(`/dashboard/tickets/${ticketId}`)

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function assignLabels(
  ticketId: string,
  labelIds: string[]
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    // Delete existing assignments
    await prisma.ticketLabelAssignment.deleteMany({
      where: { ticket_id: ticketId },
    })

    // Create new assignments
    if (labelIds.length > 0) {
      await prisma.ticketLabelAssignment.createMany({
        data: labelIds.map((label_id) => ({
          ticket_id: ticketId,
          label_id,
        })),
      })
    }

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'ticket_labels',
      entityId: ticketId,
      metadata: { labelIds },
    })

    revalidatePath(`/dashboard/tickets/${ticketId}`)
    revalidatePath('/dashboard/admin/tickets')

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
