import { redirect, notFound } from "next/navigation"

import { requireAdmin } from "@/lib/auth/permissions"
import { getTicket, getAdminUsers } from "@/lib/actions/tickets"
import { TicketDetailAdminClient } from "./ticket-detail-admin-client"

export default async function AdminTicketDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const [ticket, adminUsers] = await Promise.all([
    getTicket(id),
    getAdminUsers(),
  ])

  if (!ticket) notFound()

  return (
    <TicketDetailAdminClient
      ticket={JSON.parse(JSON.stringify(ticket))}
      adminUsers={JSON.parse(JSON.stringify(adminUsers))}
      locale={locale}
    />
  )
}
