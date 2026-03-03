'use server'

import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'

const PAGE_SIZE = 25

interface AuditFilters {
  entityType?: string
  userId?: string
  action?: string
  page?: number
}

export async function getAuditLogs(filters: AuditFilters = {}) {
  await requireAdmin()

  const where: Record<string, unknown> = {}

  if (filters.entityType) {
    where.entity_type = filters.entityType
  }
  if (filters.userId) {
    where.user_id = filters.userId
  }
  if (filters.action) {
    where.action = filters.action
  }

  const page = filters.page ?? 1
  const skip = (page - 1) * PAGE_SIZE

  const [logs, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      orderBy: { created_at: 'desc' },
      skip,
      take: PAGE_SIZE,
      include: {
        user: {
          select: { id: true, full_name: true, email: true, avatar_url: true },
        },
      },
    }),
    prisma.auditLog.count({ where }),
  ])

  return {
    logs: logs.map((log) => ({
      id: log.id,
      action: log.action,
      entity_type: log.entity_type,
      entity_id: log.entity_id,
      metadata: log.metadata as Record<string, unknown> | null,
      created_at: log.created_at.toISOString(),
      user: {
        id: log.user.id,
        full_name: log.user.full_name,
        email: log.user.email,
        avatar_url: log.user.avatar_url,
      },
    })),
    total,
    totalPages: Math.ceil(total / PAGE_SIZE),
    page,
  }
}

export async function getAuditEntityTypes() {
  await requireAdmin()
  const results = await prisma.auditLog.findMany({
    distinct: ['entity_type'],
    select: { entity_type: true },
    orderBy: { entity_type: 'asc' },
  })
  return results.map((r) => r.entity_type)
}
