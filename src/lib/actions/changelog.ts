'use server'

import { prisma } from '@/lib/prisma/client'
import { requireClient } from '@/lib/auth/permissions'

export async function getClientProjects() {
  const profile = await requireClient()

  if (profile.role === 'admin') {
    return prisma.clientProject.findMany({
      where: { is_active: true },
      include: {
        changelog: {
          where: { is_published: true },
          orderBy: { published_at: 'desc' },
          take: 1,
        },
        client: { select: { full_name: true, email: true } },
      },
      orderBy: { updated_at: 'desc' },
    })
  }

  return prisma.clientProject.findMany({
    where: { client_id: profile.id, is_active: true },
    include: {
      changelog: {
        where: { is_published: true },
        orderBy: { published_at: 'desc' },
        take: 1,
      },
    },
    orderBy: { updated_at: 'desc' },
  })
}

export async function getChangelogsByProject(projectSlug: string) {
  const profile = await requireClient()

  const project = await prisma.clientProject.findUnique({
    where: { project_slug: projectSlug },
    include: {
      changelog: {
        where: { is_published: true },
        orderBy: { published_at: 'desc' },
      },
    },
  })

  if (!project) return null

  if (profile.role !== 'admin' && project.client_id !== profile.id) {
    return null
  }

  return project
}
