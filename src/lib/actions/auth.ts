'use server'

import { cache } from 'react'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma/client'

// --- Zod Schemas ---

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  locale: z.string().default('es'),
})

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  full_name: z.string().min(1, 'Full name is required'),
  locale: z.string().default('es'),
})

const updateProfileSchema = z.object({
  full_name: z.string().min(1, 'Full name is required').max(100),
  bio: z.string().max(500).optional().default(''),
  website: z.string().url().or(z.literal('')).optional().default(''),
})

// --- Auth Actions ---

export async function login(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    locale: formData.get('locale') || 'es',
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })

  if (error) return { error: error.message }

  revalidatePath('/', 'layout')
  redirect(`/${parsed.data.locale}/dashboard`)
}

export async function signup(formData: FormData) {
  const parsed = signupSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    full_name: formData.get('full_name'),
    locale: formData.get('locale') || 'es',
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.full_name },
    },
  })

  if (error) return { error: error.message }

  revalidatePath('/', 'layout')
  redirect(`/${parsed.data.locale}/dashboard`)
}

export async function signOut(localeOrFormData?: string | FormData) {
  let locale = 'es'

  if (localeOrFormData instanceof FormData) {
    locale = (localeOrFormData.get('locale') as string) || 'es'
  } else if (typeof localeOrFormData === 'string') {
    locale = localeOrFormData
  }

  try {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/', 'layout')
  } catch {
    // Continuar con redirect incluso si signOut falla
  }
  redirect(`/${locale}/auth/login`)
}

export async function signInWithGoogle(locale = 'es') {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}/auth/callback`,
    },
  })

  if (error) return { error: error.message }
  if (data.url) redirect(data.url)

  return { error: 'Could not initiate Google sign-in' }
}

export const getUser = cache(async () => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
})

export const getProfile = cache(async () => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const profile = await prisma.profile.findUnique({
    where: { id: user.id },
  })

  if (!profile) return null

  return {
    ...profile,
    created_at: profile.created_at.toISOString(),
    updated_at: profile.updated_at.toISOString(),
    last_sign_in_at: profile.last_sign_in_at?.toISOString() ?? null,
  }
})

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const parsed = updateProfileSchema.safeParse({
    full_name: formData.get('full_name'),
    bio: formData.get('bio') || '',
    website: formData.get('website') || '',
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input' }
  }

  try {
    await prisma.profile.upsert({
      where: { id: user.id },
      update: {
        full_name: parsed.data.full_name,
        bio: parsed.data.bio,
        website: parsed.data.website,
      },
      create: {
        id: user.id,
        email: user.email,
        full_name: parsed.data.full_name,
        bio: parsed.data.bio,
        website: parsed.data.website,
      },
    })
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Error updating profile' }
  }

  revalidatePath('/profile')
  return { success: true }
}

// Wrapper compatible con useFormState
export type UpdateProfileState = { error?: string; success?: boolean }

export async function updateProfileWithState(
  prevState: UpdateProfileState,
  formData: FormData
): Promise<UpdateProfileState> {
  return await updateProfile(formData)
}
