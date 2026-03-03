'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma/client'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getCurrentUserProfile, requireClient } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'

// ─── Schemas ───

const profileSchema = z.object({
  full_name: z.string().min(1, 'Name is required').max(100),
  company: z.string().max(100).optional().or(z.literal('')),
  job_title: z.string().max(100).optional().or(z.literal('')),
  bio: z.string().max(500).optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
})

const passwordSchema = z.object({
  current_password: z.string().min(6),
  new_password: z.string().min(6),
  confirm_password: z.string().min(6),
}).refine((d) => d.new_password === d.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
})

const billingSchema = z.object({
  tax_id: z.string().max(20).optional().or(z.literal('')),
  business_name: z.string().max(200).optional().or(z.literal('')),
  billing_address: z.string().max(500).optional().or(z.literal('')),
  billing_city: z.string().max(100).optional().or(z.literal('')),
  billing_country: z.string().max(2).optional().or(z.literal('')),
  billing_phone: z.string().max(20).optional().or(z.literal('')),
})

const notificationSchema = z.object({
  invoice_alerts: z.coerce.boolean(),
  ticket_alerts: z.coerce.boolean(),
  changelog_alerts: z.coerce.boolean(),
  report_frequency: z.enum(['none', 'weekly', 'monthly']),
})

// ─── Types ───

interface ActionResult {
  success: boolean
  error?: string
}

// ─── Profile Settings ───

export async function updateProfileSettings(formData: FormData): Promise<ActionResult> {
  const profile = await getCurrentUserProfile()
  if (!profile) return { success: false, error: 'No autenticado' }

  const parsed = profileSchema.safeParse({
    full_name: formData.get('full_name'),
    company: formData.get('company'),
    job_title: formData.get('job_title'),
    bio: formData.get('bio'),
    website: formData.get('website'),
  })

  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message }

  try {
    await prisma.profile.update({
      where: { id: profile.id },
      data: {
        full_name: parsed.data.full_name,
        company: parsed.data.company || null,
        job_title: parsed.data.job_title || null,
        bio: parsed.data.bio || null,
        website: parsed.data.website || null,
      },
    })

    await logAudit({
      userId: profile.id,
      action: 'update',
      entityType: 'profile',
      entityId: profile.id,
      metadata: { fields: ['full_name', 'company', 'job_title', 'bio', 'website'] },
    })

    revalidatePath('/dashboard/settings')
    return { success: true }
  } catch {
    return { success: false, error: 'Failed to update profile' }
  }
}

// ─── Change Password ───

export async function changePassword(formData: FormData): Promise<ActionResult> {
  const profile = await getCurrentUserProfile()
  if (!profile) return { success: false, error: 'No autenticado' }

  const parsed = passwordSchema.safeParse({
    current_password: formData.get('current_password'),
    new_password: formData.get('new_password'),
    confirm_password: formData.get('confirm_password'),
  })

  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message }

  const supabase = await createClient()

  // Verify current password
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: profile.email!,
    password: parsed.data.current_password,
  })

  if (signInError) return { success: false, error: 'wrong_password' }

  // Update password
  const { error: updateError } = await supabase.auth.updateUser({
    password: parsed.data.new_password,
  })

  if (updateError) return { success: false, error: updateError.message }

  await logAudit({
    userId: profile.id,
    action: 'update',
    entityType: 'profile',
    entityId: profile.id,
    metadata: { fields: ['password'] },
  })

  return { success: true }
}

// ─── Delete Account ───

export async function deleteAccount(formData: FormData): Promise<ActionResult> {
  const profile = await getCurrentUserProfile()
  if (!profile) return { success: false, error: 'No autenticado' }

  const confirmation = formData.get('confirmation') as string
  if (confirmation !== 'ELIMINAR' && confirmation !== 'DELETE') {
    return { success: false, error: 'Invalid confirmation' }
  }

  try {
    // Log before deleting (so the FK still exists)
    await logAudit({
      userId: profile.id,
      action: 'delete',
      entityType: 'profile',
      entityId: profile.id,
      metadata: { email: profile.email },
    })

    // Delete Prisma profile (cascades to all related data)
    await prisma.profile.delete({ where: { id: profile.id } })

    // Delete Supabase auth user
    const adminClient = createAdminClient()
    await adminClient.auth.admin.deleteUser(profile.id)

    // Sign out
    const supabase = await createClient()
    await supabase.auth.signOut()
  } catch {
    return { success: false, error: 'Failed to delete account' }
  }

  redirect('/')
}

// ─── Preferences ───

export async function updatePreferences(formData: FormData): Promise<ActionResult> {
  const profile = await getCurrentUserProfile()
  if (!profile) return { success: false, error: 'No autenticado' }

  const emailNotifications = formData.get('email_notifications') === 'true'

  try {
    await prisma.profile.update({
      where: { id: profile.id },
      data: { email_notifications: emailNotifications },
    })

    await logAudit({
      userId: profile.id,
      action: 'update',
      entityType: 'profile',
      entityId: profile.id,
      metadata: { fields: ['email_notifications'] },
    })

    revalidatePath('/dashboard/settings')
    return { success: true }
  } catch {
    return { success: false, error: 'Failed to update preferences' }
  }
}

// ─── Billing Info ───

export async function updateBillingInfo(formData: FormData): Promise<ActionResult> {
  const profile = await requireClient()

  const parsed = billingSchema.safeParse({
    tax_id: formData.get('tax_id'),
    business_name: formData.get('business_name'),
    billing_address: formData.get('billing_address'),
    billing_city: formData.get('billing_city'),
    billing_country: formData.get('billing_country'),
    billing_phone: formData.get('billing_phone'),
  })

  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message }

  try {
    await prisma.clientBilling.upsert({
      where: { profile_id: profile.id },
      create: {
        profile_id: profile.id,
        tax_id: parsed.data.tax_id || null,
        business_name: parsed.data.business_name || null,
        billing_address: parsed.data.billing_address || null,
        billing_city: parsed.data.billing_city || null,
        billing_country: parsed.data.billing_country || null,
        billing_phone: parsed.data.billing_phone || null,
      },
      update: {
        tax_id: parsed.data.tax_id || null,
        business_name: parsed.data.business_name || null,
        billing_address: parsed.data.billing_address || null,
        billing_city: parsed.data.billing_city || null,
        billing_country: parsed.data.billing_country || null,
        billing_phone: parsed.data.billing_phone || null,
      },
    })

    await logAudit({
      userId: profile.id,
      action: 'update',
      entityType: 'client_billing',
      entityId: profile.id,
      metadata: { fields: Object.keys(parsed.data) },
    })

    revalidatePath('/dashboard/settings')
    return { success: true }
  } catch {
    return { success: false, error: 'Failed to update billing info' }
  }
}

// ─── Notification Preferences ───

export async function updateNotificationPreferences(formData: FormData): Promise<ActionResult> {
  const profile = await requireClient()

  const parsed = notificationSchema.safeParse({
    invoice_alerts: formData.get('invoice_alerts'),
    ticket_alerts: formData.get('ticket_alerts'),
    changelog_alerts: formData.get('changelog_alerts'),
    report_frequency: formData.get('report_frequency'),
  })

  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message }

  try {
    await prisma.notificationPreferences.upsert({
      where: { profile_id: profile.id },
      create: {
        profile_id: profile.id,
        ...parsed.data,
      },
      update: parsed.data,
    })

    await logAudit({
      userId: profile.id,
      action: 'update',
      entityType: 'notification_preferences',
      entityId: profile.id,
      metadata: parsed.data,
    })

    revalidatePath('/dashboard/settings')
    return { success: true }
  } catch {
    return { success: false, error: 'Failed to update notification preferences' }
  }
}

// ─── Avatar URL ───

export async function updateAvatarUrl(url: string | null): Promise<ActionResult> {
  const profile = await getCurrentUserProfile()
  if (!profile) return { success: false, error: 'No autenticado' }

  try {
    await prisma.profile.update({
      where: { id: profile.id },
      data: { avatar_url: url },
    })

    await logAudit({
      userId: profile.id,
      action: 'update',
      entityType: 'profile',
      entityId: profile.id,
      metadata: { fields: ['avatar_url'] },
    })

    revalidatePath('/dashboard/settings')
    return { success: true }
  } catch {
    return { success: false, error: 'Failed to update avatar' }
  }
}

// ─── Data fetching ───

export async function getSettingsData(profileId: string) {
  const [billing, notifications] = await Promise.all([
    prisma.clientBilling.findUnique({ where: { profile_id: profileId } }),
    prisma.notificationPreferences.findUnique({ where: { profile_id: profileId } }),
  ])

  return {
    billing: billing ? JSON.parse(JSON.stringify(billing)) : null,
    notifications: notifications ? JSON.parse(JSON.stringify(notifications)) : null,
  }
}
