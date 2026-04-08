'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import type { UserRole } from '@/lib/auth/types'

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

    // fire-and-forget — no bloquea la respuesta
    void logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'profile',
      entityId: userId,
      metadata: { field: 'role', newRole },
    })

    revalidatePath('/[locale]/dashboard/admin/users', 'page')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
    }
  }
}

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

    // fire-and-forget — no bloquea la respuesta
    void logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'profile',
      entityId: userId,
      metadata: { field: 'is_client', isClient },
    })

    revalidatePath('/[locale]/dashboard/admin/users', 'page')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido',
    }
  }
}
