import { createClient } from '@/lib/supabase/server'
import type { UserRole, ProfileWithRole } from './types'

export type { UserRole, ProfileWithRole }

/**
 * Obtiene el perfil del usuario actual con su rol
 */
export async function getCurrentUserProfile(): Promise<ProfileWithRole | null> {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return profile as ProfileWithRole | null
}

/**
 * Verifica si el usuario actual es admin
 */
export async function isAdmin(): Promise<boolean> {
  const profile = await getCurrentUserProfile()
  return profile?.role === 'admin'
}

/**
 * Verifica si el usuario actual es admin, lanza error si no lo es
 */
export async function requireAdmin(): Promise<ProfileWithRole> {
  const profile = await getCurrentUserProfile()

  if (!profile) {
    throw new Error('No autenticado')
  }

  if (profile.role !== 'admin') {
    throw new Error('Acceso denegado: Se requieren permisos de administrador')
  }

  return profile
}

/**
 * Verifica si un usuario específico es admin
 */
export async function isUserAdmin(userId: string): Promise<boolean> {
  const supabase = await createClient()

  const { data } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .single()

  return data?.role === 'admin'
}

/**
 * Obtiene todos los usuarios (solo para admins)
 */
export async function getAllUsers(): Promise<ProfileWithRole[]> {
  await requireAdmin()

  const supabase = await createClient()

  const { data, error } = await supabase
    .from('admin_users_view')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching users:', error)
    return []
  }

  return data as ProfileWithRole[]
}

