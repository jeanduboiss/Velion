import { cache } from 'react'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma/client'
import type { Profile } from '@/generated/prisma/client'
import type { UserRole, ProfileWithRole } from './types'

export type { UserRole, ProfileWithRole }

function toProfileWithRole(profile: Profile | null): ProfileWithRole | null {
  if (!profile) return null

  return {
    id: profile.id,
    email: profile.email,
    full_name: profile.full_name,
    role: profile.role as UserRole,
    is_client: profile.is_client,
    avatar_url: profile.avatar_url,
    bio: profile.bio,
    website: profile.website,
    company: profile.company,
    job_title: profile.job_title,
    email_notifications: profile.email_notifications,
    created_at: profile.created_at.toISOString(),
    updated_at: profile.updated_at.toISOString(),
    last_sign_in_at: profile.last_sign_in_at?.toISOString() ?? null,
    onboarding_completed: profile.onboarding_completed,
  }
}

export const getCurrentSessionProfile = cache(async (): Promise<{
  userId: string | null
  profile: ProfileWithRole | null
}> => {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { userId: null, profile: null }

  const profile = await prisma.profile.findUnique({
    where: { id: user.id },
  })

  return { userId: user.id, profile: toProfileWithRole(profile) }
})

/**
 * Obtiene el perfil del usuario actual con su rol.
 * Memoizado por request via React cache() — se puede llamar
 * multiples veces en layout + page + server actions sin queries duplicadas.
 */
export const getCurrentUserProfile = cache(async (): Promise<ProfileWithRole | null> => {
  const { profile } = await getCurrentSessionProfile()
  return profile
})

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
  const profile = await prisma.profile.findUnique({
    where: { id: userId },
    select: { role: true },
  })

  return profile?.role === 'admin'
}

/**
 * Verifica si el usuario actual es cliente
 */
export async function isClient(): Promise<boolean> {
  const profile = await getCurrentUserProfile()
  return profile?.is_client === true
}

/**
 * Verifica si el usuario actual es cliente, lanza error si no lo es
 */
export async function requireClient(): Promise<ProfileWithRole> {
  const profile = await getCurrentUserProfile()

  if (!profile) {
    throw new Error('No autenticado')
  }

  if (!profile.is_client && profile.role !== 'admin') {
    throw new Error('Acceso denegado: Se requieren permisos de cliente')
  }

  return profile
}

/**
 * Obtiene todos los usuarios (solo para admins)
 */
export async function getAllUsers(): Promise<ProfileWithRole[]> {
  await requireAdmin()

  const profiles = await prisma.profile.findMany({
    orderBy: { created_at: 'desc' },
  })

  return profiles.map((p) => ({
    id: p.id,
    email: p.email,
    full_name: p.full_name,
    role: p.role as UserRole,
    is_client: p.is_client,
    avatar_url: p.avatar_url,
    bio: p.bio,
    website: p.website,
    company: p.company,
    job_title: p.job_title,
    email_notifications: p.email_notifications,
    created_at: p.created_at.toISOString(),
    updated_at: p.updated_at.toISOString(),
    last_sign_in_at: p.last_sign_in_at?.toISOString() ?? null,
    onboarding_completed: p.onboarding_completed,
  }))
}
