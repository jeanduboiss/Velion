'use server'

import { revalidatePath, unstable_cache } from 'next/cache'
import { prisma } from '@/lib/prisma/client'
import { getUser } from '@/lib/actions/auth'

const getCachedDemos = unstable_cache(
  async () =>
    prisma.demo.findMany({
      where: { is_published: true },
      orderBy: { sort_order: 'asc' },
      include: { _count: { select: { favorites: true } } },
    }),
  ['demos-list'],
  { revalidate: 300, tags: ['demos'] }, // 5 min cache
)

export async function getDemos() {
  return getCachedDemos()
}

export async function getDemo(slug: string) {
  return prisma.demo.findUnique({
    where: { slug },
    include: { _count: { select: { favorites: true } } },
  })
}

export async function searchDemos(filters?: {
  query?: string
  industry?: string
  demo_type?: string
  tech?: string
  featured?: boolean
}) {
  const where: Record<string, unknown> = { is_published: true }

  if (filters?.industry && filters.industry !== 'all') {
    where.industry = filters.industry
  }
  if (filters?.demo_type && filters.demo_type !== 'all') {
    where.demo_type = filters.demo_type
  }
  if (filters?.featured) {
    where.is_featured = true
  }
  if (filters?.tech && filters.tech !== 'all') {
    where.tech_stack = { has: filters.tech }
  }
  if (filters?.query) {
    where.OR = [
      { slug: { contains: filters.query, mode: 'insensitive' } },
      { industry: { contains: filters.query, mode: 'insensitive' } },
      { type_label: { contains: filters.query, mode: 'insensitive' } },
    ]
  }

  return prisma.demo.findMany({
    where,
    orderBy: [{ is_featured: 'desc' }, { sort_order: 'asc' }],
    include: { _count: { select: { favorites: true } } },
  })
}

export async function getUserFavorites() {
  const user = await getUser()
  if (!user) return []

  return prisma.demoFavorite.findMany({
    where: { user_id: user.id },
    include: { demo: true },
    orderBy: { created_at: 'desc' },
  })
}

export async function toggleFavorite(demoId: string) {
  const user = await getUser()
  if (!user) throw new Error('Not authenticated')

  const existing = await prisma.demoFavorite.findUnique({
    where: { user_id_demo_id: { user_id: user.id, demo_id: demoId } },
  })

  if (existing) {
    await prisma.demoFavorite.delete({ where: { id: existing.id } })
    revalidatePath('/[locale]/dashboard/demos', 'page')
    revalidatePath('/[locale]/dashboard/my-demos', 'page')
    return { favorited: false }
  } else {
    await prisma.demoFavorite.create({
      data: { user_id: user.id, demo_id: demoId },
    })
    revalidatePath('/[locale]/dashboard/demos', 'page')
    revalidatePath('/[locale]/dashboard/my-demos', 'page')
    return { favorited: true }
  }
}

export async function getDemoIndustries() {
  const demos = await prisma.demo.findMany({
    where: { is_published: true },
    select: { industry: true },
    distinct: ['industry'],
  })
  return demos.map((d) => d.industry)
}

export async function getDemoTypes() {
  const demos = await prisma.demo.findMany({
    where: { is_published: true },
    select: { demo_type: true },
    distinct: ['demo_type'],
  })
  return demos.map((d) => d.demo_type)
}

export async function getDemoTechStacks() {
  const demos = await prisma.demo.findMany({
    where: { is_published: true },
    select: { tech_stack: true },
  })
  const all = demos.flatMap((d) => d.tech_stack)
  return [...new Set(all)]
}
