'use server'

import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import { revalidateTag, unstable_cache } from 'next/cache'
import { z } from 'zod'

const hexColorRegex = /^#[0-9a-fA-F]{6}$/

const siteConfigSchema = z.object({
  site_name: z.string().min(1),
  primary_color: z.string().regex(hexColorRegex),
  secondary_color: z.string().regex(hexColorRegex),
  accent_color: z.string().regex(hexColorRegex),
  logo_url: z.string().url().or(z.literal('')).optional(),
  favicon_url: z.string().url().or(z.literal('')).optional(),
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  og_image_url: z.string().url().or(z.literal('')).optional(),
  social_github: z.string().url().or(z.literal('')).optional(),
  social_twitter: z.string().url().or(z.literal('')).optional(),
  social_linkedin: z.string().url().or(z.literal('')).optional(),
  social_instagram: z.string().url().or(z.literal('')).optional(),
  social_discord: z.string().url().or(z.literal('')).optional(),
  hero_title: z.string().optional(),
  hero_subtitle: z.string().optional(),
  hero_cta_primary_text: z.string().optional(),
  hero_cta_primary_url: z.string().url().or(z.literal('')).optional(),
  hero_cta_secondary_text: z.string().optional(),
  hero_cta_secondary_url: z.string().url().or(z.literal('')).optional(),
  hero_background_url: z.string().url().or(z.literal('')).optional(),
  clarity_project_id: z.string().optional(),
  contact_email: z.string().email().or(z.literal('')).optional(),
  contact_phone: z.string().optional(),
  contact_address: z.string().optional(),
  maintenance_mode: z.boolean(),
  show_testimonials: z.boolean(),
  show_tech_stack: z.boolean(),
  show_demos: z.boolean(),
  show_process: z.boolean(),
  show_projects: z.boolean(),
  show_problem: z.boolean(),
  show_what_we_do: z.boolean(),
})

export type SiteConfigInput = z.infer<typeof siteConfigSchema>

const DEFAULT_SITE_CONFIG = {
  id: '',
  site_name: 'Velion Studio',
  primary_color: '#ff5500',
  secondary_color: '#050505',
  accent_color: '#ff5500',
  logo_url: '',
  favicon_url: '',
  meta_title: '',
  meta_description: '',
  og_image_url: '',
  social_github: '',
  social_twitter: '',
  social_linkedin: '',
  social_instagram: '',
  social_discord: '',
  hero_title: '',
  hero_subtitle: '',
  hero_cta_primary_text: '',
  hero_cta_primary_url: '',
  hero_cta_secondary_text: '',
  hero_cta_secondary_url: '',
  hero_background_url: '',
  clarity_project_id: '',
  contact_email: '',
  contact_phone: '',
  contact_address: '',
  maintenance_mode: false,
  show_testimonials: true,
  show_tech_stack: true,
  show_demos: true,
  show_process: true,
  show_projects: true,
  show_problem: true,
  show_what_we_do: true,
  created_at: new Date(),
  updated_at: new Date(),
} as const

export type SiteConfig = typeof DEFAULT_SITE_CONFIG

const SITE_CONFIG_CACHE_TAG = 'site-config'

const getCachedSiteConfig = unstable_cache(
  async () => prisma.siteConfiguration.findFirst(),
  ['site-config'],
  { revalidate: 300, tags: [SITE_CONFIG_CACHE_TAG] }
)

export async function getSiteConfig() {
  try {
    return (await getCachedSiteConfig()) ?? { ...DEFAULT_SITE_CONFIG }
  } catch {
    // If DATABASE_URL is not set or DB is unreachable, return defaults
    return { ...DEFAULT_SITE_CONFIG }
  }
}

export async function updateSiteConfig(
  data: SiteConfigInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()

    const parsed = siteConfigSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }

    let config = await prisma.siteConfiguration.findFirst()
    if (config) {
      await prisma.siteConfiguration.update({
        where: { id: config.id },
        data: parsed.data,
      })
    } else {
      config = await prisma.siteConfiguration.create({ data: parsed.data })
    }

    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'config',
      entityId: config.id,
      metadata: { site_name: parsed.data.site_name },
    })

    revalidateTag(SITE_CONFIG_CACHE_TAG)

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
