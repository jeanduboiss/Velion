'use server'

import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import type { UserRole } from '@/lib/auth/types'

/**
 * Cambia el rol de un usuario (solo para admins)
 */
export async function updateUserRole(
  userId: string,
  newRole: UserRole
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    await prisma.profile.update({
      where: { id: userId },
      data: { role: newRole },
    })

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'profile',
      entityId: userId,
      metadata: { field: 'role', newRole },
    })

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
    }
  }
}

/**
 * Cambia el estado de cliente de un usuario (solo para admins)
 */
export async function toggleClientStatus(
  userId: string,
  isClient: boolean
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    await prisma.profile.update({
      where: { id: userId },
      data: { is_client: isClient },
    })

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'profile',
      entityId: userId,
      metadata: { field: 'is_client', isClient },
    })

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
    }
  }
}
