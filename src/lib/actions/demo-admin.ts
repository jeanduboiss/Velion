'use server'

import { Prisma } from '@/generated/prisma/client'
import { prisma } from '@/lib/prisma/client'
import { requireAdmin } from '@/lib/auth/permissions'
import { logAudit } from '@/lib/audit'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

const demoSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  industry: z.string().min(1),
  type_label: z.string().min(1),
  title: z.object({ es: z.string().min(1), en: z.string().min(1) }),
  description: z.object({ es: z.string().min(1), en: z.string().min(1) }),
  features: z.array(z.string()),
  thumbnail_url: z.string().url().or(z.literal('')).optional(),
  preview_url: z.string().url().or(z.literal('')).optional(),
  is_published: z.boolean(),
  sort_order: z.number().int(),
  // Marketplace fields
  long_description: z.object({ es: z.string(), en: z.string() }).nullable().optional(),
  screenshots: z.array(z.string()).default([]),
  tech_stack: z.array(z.string()).default([]),
  demo_type: z.string().default('template'),
  price_label: z.string().optional(),
  is_featured: z.boolean().default(false),
})

export type DemoInput = z.infer<typeof demoSchema>

export async function getAdminDemos() {
  await requireAdmin()
  return prisma.demo.findMany({
    orderBy: { sort_order: 'asc' },
    include: { _count: { select: { favorites: true } } },
  })
}

export async function getAdminDemo(id: string) {
  await requireAdmin()
  return prisma.demo.findUnique({ where: { id } })
}

export async function createDemo(
  data: DemoInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const parsed = demoSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }
    const demo = await prisma.demo.create({
      data: {
        slug: parsed.data.slug,
        industry: parsed.data.industry,
        type_label: parsed.data.type_label,
        title: parsed.data.title,
        description: parsed.data.description,
        features: parsed.data.features,
        thumbnail_url: parsed.data.thumbnail_url || null,
        preview_url: parsed.data.preview_url || null,
        is_published: parsed.data.is_published,
        sort_order: parsed.data.sort_order,
        long_description: parsed.data.long_description ?? Prisma.JsonNull,
        screenshots: parsed.data.screenshots,
        tech_stack: parsed.data.tech_stack,
        demo_type: parsed.data.demo_type,
        price_label: parsed.data.price_label || null,
        is_featured: parsed.data.is_featured,
      },
    })
    await logAudit({
      userId: admin.id,
      action: 'create',
      entityType: 'demo',
      entityId: demo.id,
      metadata: { slug: parsed.data.slug },
    })
    revalidatePath('/dashboard/admin/demos')
    revalidatePath('/dashboard/demos')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function updateDemo(
  id: string,
  data: DemoInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    const parsed = demoSchema.safeParse(data)
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message }
    }
    await prisma.demo.update({
      where: { id },
      data: {
        slug: parsed.data.slug,
        industry: parsed.data.industry,
        type_label: parsed.data.type_label,
        title: parsed.data.title,
        description: parsed.data.description,
        features: parsed.data.features,
        thumbnail_url: parsed.data.thumbnail_url || null,
        preview_url: parsed.data.preview_url || null,
        is_published: parsed.data.is_published,
        sort_order: parsed.data.sort_order,
        long_description: parsed.data.long_description ?? Prisma.JsonNull,
        screenshots: parsed.data.screenshots,
        tech_stack: parsed.data.tech_stack,
        demo_type: parsed.data.demo_type,
        price_label: parsed.data.price_label || null,
        is_featured: parsed.data.is_featured,
      },
    })
    await logAudit({
      userId: admin.id,
      action: 'update',
      entityType: 'demo',
      entityId: id,
      metadata: { slug: parsed.data.slug },
    })
    revalidatePath('/dashboard/admin/demos')
    revalidatePath('/dashboard/demos')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function deleteDemo(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdmin()
    await prisma.demo.delete({ where: { id } })
    await logAudit({
      userId: admin.id,
      action: 'delete',
      entityType: 'demo',
      entityId: id,
    })
    revalidatePath('/dashboard/admin/demos')
    revalidatePath('/dashboard/demos')
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
