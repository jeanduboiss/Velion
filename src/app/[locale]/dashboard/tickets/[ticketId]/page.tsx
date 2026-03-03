import { redirect, notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { getTicket, getLabels, getAssignableUsers } from "@/lib/actions/tickets"
import { TicketDetailClient } from "./ticket-detail-client"

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ locale: string; ticketId: string }>
}) {
  const { locale, ticketId } = await params

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const ticket = await getTicket(ticketId)
  if (!ticket) notFound()

  const labels = profile.role === "admin" ? await getLabels() : []
  const assignableUsers = profile.role === "admin"
    ? await getAssignableUsers(ticket.project.id)
    : []

  const t = await getTranslations({ locale, namespace: "dashboard.tickets" })

  return (
    <div className="space-y-6">
      <TicketDetailClient
        ticket={JSON.parse(JSON.stringify(ticket))}
        allLabels={JSON.parse(JSON.stringify(labels))}
        assignableUsers={JSON.parse(JSON.stringify(assignableUsers))}
        isAdmin={profile.role === "admin"}
        currentUserId={profile.id}
        locale={locale}
      />
    </div>
  )
}
