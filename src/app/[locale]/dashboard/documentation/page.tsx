import { redirect } from 'next/navigation'
import { getCurrentUserProfile, requireClient } from '@/lib/auth/permissions'
import { prisma } from '@/lib/prisma/client'
import { ProjectSelector } from '@/components/dashboard/documentation/project-selector'

export default async function DocumentationPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  await requireClient()

  const projects = await prisma.clientProject.findMany({
    where: profile.role === 'admin'
      ? { is_active: true }
      : { client_id: profile.id, is_active: true },
    orderBy: [{ is_active: 'desc' }, { updated_at: 'desc' }],
    select: {
      id: true,
      project_name: true,
      project_slug: true,
      logo_url: true,
      client_id: true,
      client: {
        select: {
          full_name: true,
          email: true,
        },
      },
    },
  })

  if (profile.role !== 'admin' && projects.length === 1) {
    redirect(`/${locale}/dashboard/documentation/${projects[0].project_slug}`)
  }

  return (
    <ProjectSelector
      projects={projects}
      isAdmin={profile.role === 'admin'}
      locale={locale}
    />
  )
}
