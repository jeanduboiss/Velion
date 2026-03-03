import { redirect } from "next/navigation"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { getClientProjectsForTickets, getProjectTickets } from "@/lib/actions/tickets"
import { TicketsClient } from "./tickets-client"

export default async function TicketsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const projects = await getClientProjectsForTickets()

  const projectsWithTickets = await Promise.all(
    projects.map(async (p) => ({
      ...p,
      tickets: await getProjectTickets(p.id),
    }))
  )

  return (
    <TicketsClient
      projects={JSON.parse(JSON.stringify(projectsWithTickets))}
      locale={locale}
      isAdmin={profile.role === "admin"}
      currentUserId={profile.id}
    />
  )
}
