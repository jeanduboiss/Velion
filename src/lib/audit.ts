import { prisma } from '@/lib/prisma/client'
import type { Prisma } from '@/generated/prisma/client'

interface LogAuditParams {
  userId: string
  action: 'create' | 'update' | 'delete'
  entityType: string
  entityId?: string | null
  metadata?: Prisma.InputJsonValue | null
}

/**
 * Registra una accion en el audit log.
 * Fire-and-forget: no bloquea la operacion principal si falla.
 */
export async function logAudit({
  userId,
  action,
  entityType,
  entityId,
  metadata,
}: LogAuditParams): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        user_id: userId,
        action,
        entity_type: entityType,
        entity_id: entityId ?? null,
        metadata: metadata ?? undefined,
      },
    })
  } catch {
    // Silently fail - audit should never break the main operation
    console.error('[audit] Failed to log audit entry')
  }
}
