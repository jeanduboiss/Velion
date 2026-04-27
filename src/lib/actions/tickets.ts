'use server'

import { prisma } from '@/lib/prisma/client'
import {
  requireAdmin,
  requireClient,
} from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import { revalidatePath } from 'next/cache'

import {
  TICKET_STATUSES,
  TICKET_PRIORITIES,
  TICKET_CATEGORIES,
  TICKET_TYPES,
} from '@/lib/tickets-constants'

/* ─── Pagination types ─── */

export interface TicketFilters {
  status?:     string
  priority?:   string
  category?:   string
  type?:       string
  labelId?:    string
  assigneeId?: string
  search?:     string
  dateFrom?:   string
  dateTo?:     string
}

export interface TicketSort {
  field: 'created_at' | 'title' | 'priority' | 'status'
  dir:   'asc' | 'desc'
}

export interface TicketPage {
  page:     number
  pageSize: number
}

const PRIORITY_ORDER: Record<string, number> = { urgent: 0, high: 1, medium: 2, low: 3 }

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

/* ─── Build where clause from filters ─── */

function buildWhere(base: Record<string, unknown>, filters?: TicketFilters) {
  if (!filters) return base
  const w = { ...base }
  if (filters.status)     w.status   = filters.status
  if (filters.priority)   w.priority = filters.priority
  if (filters.category)   w.category = filters.category
  if (filters.type)       w.type     = filters.type
  if (filters.assigneeId) {
    w.assigned_to_id = filters.assigneeId === 'unassigned' ? null : filters.assigneeId
  }
  if (filters.labelId) {
    w.labels = { some: { label_id: filters.labelId } }
  }
  if (filters.search) {
    w.title = { contains: filters.search, mode: 'insensitive' }
  }
  if (filters.dateFrom || filters.dateTo) {
    const range: Record<string, Date> = {}
    if (filters.dateFrom) range.gte = new Date(filters.dateFrom)
    if (filters.dateTo)   range.lte = new Date(filters.dateTo)
    w.created_at = range
  }
  return w
}

/* ─── Build orderBy from sort ─── */

function buildOrderBy(sort?: TicketSort) {
  if (!sort) return { created_at: 'desc' as const }
  if (sort.field === 'priority') {
    // Priority is a string, sort by custom order via created_at fallback
    // Prisma doesn't support custom enum order on strings — sorted client-side for priority
    return { created_at: sort.dir }
  }
  return { [sort.field]: sort.dir }
}

const TICKET_INCLUDE = {
  author:     { select: { id: true, full_name: true, email: true, avatar_url: true } },
  assignedTo: { select: { id: true, full_name: true, email: true, avatar_url: true } },
  labels:     { include: { label: true } },
  _count:     { select: { comments: true } },
} as const

/* ─── Get project tickets (client view, paginated) ─── */

export async function getProjectTickets(
  projectId: string,
  filters?: TicketFilters,
  sort?: TicketSort,
  pagination?: TicketPage,
) {
  const profile = await requireClient()

  if (profile.role !== 'admin') {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error('Access denied')
  }

  const where = buildWhere({ project_id: projectId }, filters)
  const orderBy = buildOrderBy(sort)
  const page   = pagination?.page     ?? 1
  const limit  = pagination?.pageSize ?? 50
  const skip   = (page - 1) * limit

  const [items, total] = await Promise.all([
    prisma.ticket.findMany({
      where,
      include: TICKET_INCLUDE,
      orderBy,
      skip,
      take: limit,
    }),
    prisma.ticket.count({ where }),
  ])

  // Client-side priority sort (string field, not enum)
  if (sort?.field === 'priority') {
    items.sort((a, b) => {
      const aOrder = PRIORITY_ORDER[a.priority] ?? 99
      const bOrder = PRIORITY_ORDER[b.priority] ?? 99
      return sort.dir === 'asc' ? aOrder - bOrder : bOrder - aOrder
    })
  }

  return { items, total, page, pageSize: limit, totalPages: Math.ceil(total / limit) }
}

/* ─── Get client tickets across projects (client view, paginated) ─── */

export async function getClientTickets(
  filters?: TicketFilters,
  sort?: TicketSort,
  pagination?: TicketPage,
) {
  const profile = await requireClient()

  if (profile.role === 'admin') {
    return getAllTickets(filters, sort, pagination)
  }

  const where = buildWhere({
    project: { client_id: profile.id, is_active: true },
  }, filters)
  const orderBy = buildOrderBy(sort)
  const page   = pagination?.page     ?? 1
  const limit  = pagination?.pageSize ?? 25
  const skip   = (page - 1) * limit

  const [items, total] = await Promise.all([
    prisma.ticket.findMany({
      where,
      include: {
        ...TICKET_INCLUDE,
        project: { select: { id: true, project_name: true, project_slug: true } },
      },
      orderBy,
      skip,
      take: limit,
    }),
    prisma.ticket.count({ where }),
  ])

  if (sort?.field === 'priority') {
    items.sort((a, b) => {
      const aOrder = PRIORITY_ORDER[a.priority] ?? 99
      const bOrder = PRIORITY_ORDER[b.priority] ?? 99
      return sort.dir === 'asc' ? aOrder - bOrder : bOrder - aOrder
    })
  }

  return { items, total, page, pageSize: limit, totalPages: Math.ceil(total / limit) }
}

/* ─── Get all tickets (admin, paginated) ─── */

export async function getAllTickets(
  filters?: TicketFilters,
  sort?: TicketSort,
  pagination?: TicketPage,
) {
  await requireAdmin()

  const where    = buildWhere({}, filters)
  const orderBy  = buildOrderBy(sort)
  const page     = pagination?.page     ?? 1
  const limit    = pagination?.pageSize ?? 25
  const skip     = (page - 1) * limit

  const [items, total] = await Promise.all([
    prisma.ticket.findMany({
      where,
      include: {
        ...TICKET_INCLUDE,
        project: { select: { id: true, project_name: true, project_slug: true } },
      },
      orderBy,
      skip,
      take: limit,
    }),
    prisma.ticket.count({ where }),
  ])

  if (sort?.field === 'priority') {
    items.sort((a, b) => {
      const aOrder = PRIORITY_ORDER[a.priority] ?? 99
      const bOrder = PRIORITY_ORDER[b.priority] ?? 99
      return sort.dir === 'asc' ? aOrder - bOrder : bOrder - aOrder
    })
  }

  return { items, total, page, pageSize: limit, totalPages: Math.ceil(total / limit) }
}

/* ─── Get single ticket with details ─── */

export async function getTicket(ticketId: string) {
  const profile = await requireClient()

  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId },
    include: {
      project:  { select: { id: true, project_name: true, project_slug: true, client_id: true } },
      author:   { select: { id: true, full_name: true, email: true, avatar_url: true } },
      assignedTo: { select: { id: true, full_name: true, email: true, avatar_url: true } },
      labels:   { include: { label: true } },
      comments: {
        include: {
          author: { select: { id: true, full_name: true, email: true, avatar_url: true } },
        },
        orderBy: { created_at: 'asc' },
      },
    },
  })

  if (!ticket) return null
  if (profile.role !== 'admin' && ticket.project.client_id !== profile.id) return null

  return ticket
}

/* ─── Create ticket ─── */

export async function createTicket(data: {
  project_id:      string
  title:           string
  description:     string
  priority:        string
  category?:       string
  type?:           string
  assigned_to_id?: string
}): Promise<{ success: boolean; ticketId?: string; error?: string }> {
  if (!TICKET_PRIORITIES.includes(data.priority as typeof TICKET_PRIORITIES[number])) {
    return { success: false, error: 'Invalid priority value' }
  }
  if (data.category && !TICKET_CATEGORIES.includes(data.category as typeof TICKET_CATEGORIES[number])) {
    return { success: false, error: 'Invalid category value' }
  }
  if (data.type && !TICKET_TYPES.includes(data.type as typeof TICKET_TYPES[number])) {
    return { success: false, error: 'Invalid type value' }
  }

  try {
    const profile = await requireClient()

    if (profile.role !== 'admin') {
      const project = await prisma.clientProject.findFirst({
        where: { id: data.project_id, client_id: profile.id },
      })
      if (!project) return { success: false, error: 'Access denied' }
    }

    const ticket = await prisma.$transaction(async (tx) => {
      const ticketCount = await tx.ticket.count({
        where: { project_id: data.project_id },
      })

      return tx.ticket.create({
        data: {
          project_id:     data.project_id,
          author_id:      profile.id,
          assigned_to_id: profile.role === 'admin' ? (data.assigned_to_id ?? null) : null,
          number:         ticketCount + 1,
          title:          data.title,
          description:    data.description,
          priority:       data.priority,
          category:       data.category ?? 'product',
          type:           data.type     ?? 'bug',
          status:         'open',
        },
      })
    }, { isolationLevel: 'Serializable' })

    await logAudit({
      userId:     profile.id,
      action:     'create',
      entityType: 'ticket',
      entityId:   ticket.id,
      metadata:   { title: data.title, number: ticket.number },
    })

    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')

    return { success: true, ticketId: ticket.id }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Update ticket status (admin only) ─── */

export async function updateTicketStatus(
  ticketId: string,
  status: string,
): Promise<{ success: boolean; error?: string }> {
  if (!TICKET_STATUSES.includes(status as typeof TICKET_STATUSES[number])) {
    return { success: false, error: 'Invalid status value' }
  }
  try {
    const admin = await requireAdmin()

    await prisma.ticket.update({
      where: { id: ticketId },
      data: {
        status,
        closed_at: status === 'closed' ? new Date() : null,
      },
    })

    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketId, metadata: { status } })

    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Update ticket priority (admin only) ─── */

export async function updateTicketPriority(
  ticketId: string,
  priority: string,
): Promise<{ success: boolean; error?: string }> {
  if (!TICKET_PRIORITIES.includes(priority as typeof TICKET_PRIORITIES[number])) {
    return { success: false, error: 'Invalid priority value' }
  }
  try {
    const admin = await requireAdmin()
    await prisma.ticket.update({ where: { id: ticketId }, data: { priority } })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketId, metadata: { priority } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Update ticket category (admin only) ─── */

export async function updateTicketCategory(
  ticketId: string,
  category: string,
): Promise<{ success: boolean; error?: string }> {
  if (!TICKET_CATEGORIES.includes(category as typeof TICKET_CATEGORIES[number])) {
    return { success: false, error: 'Invalid category value' }
  }
  try {
    const admin = await requireAdmin()
    await prisma.ticket.update({ where: { id: ticketId }, data: { category } })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketId, metadata: { category } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Update ticket type (admin only) ─── */

export async function updateTicketType(
  ticketId: string,
  type: string,
): Promise<{ success: boolean; error?: string }> {
  if (!TICKET_TYPES.includes(type as typeof TICKET_TYPES[number])) {
    return { success: false, error: 'Invalid type value' }
  }
  try {
    const admin = await requireAdmin()
    await prisma.ticket.update({ where: { id: ticketId }, data: { type } })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketId, metadata: { type } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Update ticket title + description (admin only) ─── */

export async function updateTicketDetails(
  ticketId: string,
  data: { title?: string; description?: string },
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.ticket.update({ where: { id: ticketId }, data })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketId, metadata: data })
    revalidatePath('/dashboard/tickets')
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Delete ticket (admin only) ─── */

export async function deleteTicket(
  ticketId: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.ticket.delete({ where: { id: ticketId } })
    await logAudit({ userId: admin.id, action: 'delete', entityType: 'ticket', entityId: ticketId, metadata: {} })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Bulk delete tickets (admin only) ─── */

export async function deleteTickets(
  ticketIds: string[],
): Promise<{ success: boolean; count?: number; error?: string }> {
  try {
    const admin = await requireAdmin()
    const result = await prisma.ticket.deleteMany({ where: { id: { in: ticketIds } } })
    await logAudit({ userId: admin.id, action: 'delete', entityType: 'ticket', entityId: ticketIds.join(','), metadata: { count: result.count } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true, count: result.count }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Bulk update status (admin only) ─── */

export async function bulkUpdateStatus(
  ticketIds: string[],
  status: string,
): Promise<{ success: boolean; error?: string }> {
  if (!TICKET_STATUSES.includes(status as typeof TICKET_STATUSES[number])) {
    return { success: false, error: 'Invalid status value' }
  }
  try {
    const admin = await requireAdmin()
    await prisma.ticket.updateMany({
      where: { id: { in: ticketIds } },
      data: {
        status,
        closed_at: status === 'closed' ? new Date() : null,
      },
    })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketIds.join(','), metadata: { status, count: ticketIds.length } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Bulk update priority (admin only) ─── */

export async function bulkUpdatePriority(
  ticketIds: string[],
  priority: string,
): Promise<{ success: boolean; error?: string }> {
  if (!TICKET_PRIORITIES.includes(priority as typeof TICKET_PRIORITIES[number])) {
    return { success: false, error: 'Invalid priority value' }
  }
  try {
    const admin = await requireAdmin()
    await prisma.ticket.updateMany({ where: { id: { in: ticketIds } }, data: { priority } })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketIds.join(','), metadata: { priority, count: ticketIds.length } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Bulk assign tickets (admin only) ─── */

export async function bulkAssign(
  ticketIds: string[],
  assigneeId: string | null,
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.ticket.updateMany({ where: { id: { in: ticketIds } }, data: { assigned_to_id: assigneeId } })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketIds.join(','), metadata: { assigned_to_id: assigneeId, count: ticketIds.length } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Add comment ─── */

export async function addComment(
  ticketId: string,
  content: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const profile = await requireClient()

    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
      include: { project: { select: { client_id: true } } },
    })

    if (!ticket) return { success: false, error: 'Ticket not found' }
    if (profile.role !== 'admin' && ticket.project.client_id !== profile.id) {
      return { success: false, error: 'Access denied' }
    }

    const comment = await prisma.ticketComment.create({
      data: { ticket_id: ticketId, author_id: profile.id, content },
    })

    await logAudit({ userId: profile.id, action: 'create', entityType: 'ticket_comment', entityId: comment.id, metadata: { ticketId } })
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Admin notes ─── */

export async function addAdminNote(
  ticketId: string,
  content: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.ticketAdminNote.create({
      data: { ticket_id: ticketId, author_id: admin.id, content },
    })
    await logAudit({ userId: admin.id, action: 'create', entityType: 'ticket_admin_note', entityId: ticketId, metadata: {} })
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export async function getAdminNotes(ticketId: string) {
  await requireAdmin()
  return prisma.ticketAdminNote.findMany({
    where: { ticket_id: ticketId },
    include: { author: { select: { id: true, full_name: true, email: true, avatar_url: true } } },
    orderBy: { created_at: 'desc' },
  })
}

/* ─── Labels ─── */

export async function getLabels() {
  return prisma.ticketLabel.findMany({ orderBy: { name: 'asc' } })
}

export async function createLabel(
  name: string,
  color: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const label = await prisma.ticketLabel.create({ data: { name, color } })
    await logAudit({ userId: admin.id, action: 'create', entityType: 'ticket_label', entityId: label.id, metadata: { name, color } })
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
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
    where: { OR: [{ role: 'admin' }, { id: project.client_id }] },
    select: { id: true, full_name: true, email: true, avatar_url: true },
    orderBy: { full_name: 'asc' },
  })
}

/* ─── Get all admin users (for bulk assign) ─── */

export async function getAdminUsers() {
  await requireAdmin()
  return prisma.profile.findMany({
    where: { role: 'admin' },
    select: { id: true, full_name: true, email: true, avatar_url: true },
    orderBy: { full_name: 'asc' },
  })
}

/* ─── Assign ticket (admin only) ─── */

export async function assignTicket(
  ticketId: string,
  assigneeId: string | null,
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.ticket.update({ where: { id: ticketId }, data: { assigned_to_id: assigneeId } })
    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket', entityId: ticketId, metadata: { assigned_to_id: assigneeId } })
    revalidatePath('/dashboard/tickets')
    revalidatePath('/dashboard/admin/tickets')
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export async function assignLabels(
  ticketId: string,
  labelIds: string[],
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    await prisma.ticketLabelAssignment.deleteMany({ where: { ticket_id: ticketId } })

    if (labelIds.length > 0) {
      await prisma.ticketLabelAssignment.createMany({
        data: labelIds.map((label_id) => ({ ticket_id: ticketId, label_id })),
      })
    }

    await logAudit({ userId: admin.id, action: 'update', entityType: 'ticket_labels', entityId: ticketId, metadata: { labelIds } })
    revalidatePath(`/dashboard/tickets/${ticketId}`)
    revalidatePath('/dashboard/admin/tickets')
    return { success: true }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/* ─── Export tickets as CSV data (admin only) ─── */

export async function getTicketsForExport(filters?: TicketFilters) {
  await requireAdmin()

  const where = buildWhere({}, filters)

  const tickets = await prisma.ticket.findMany({
    where,
    include: {
      project:    { select: { project_name: true } },
      author:     { select: { full_name: true, email: true } },
      assignedTo: { select: { full_name: true, email: true } },
    },
    orderBy: { created_at: 'desc' },
  })

  return tickets
}
