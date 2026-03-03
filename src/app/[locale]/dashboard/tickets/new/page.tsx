import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { getClientProjectsForTickets } from "@/lib/actions/tickets"
import { TicketNewClient } from "./ticket-new-client"

export default async function NewTicketPage({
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

  if (projects.length === 0) {
    const t = await getTranslations({ locale, namespace: "dashboard.tickets" })
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-title font-black tracking-tight text-white">
          {t("newTicket")}
        </h1>
        <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
          <p className="text-white/40">{t("noProjects")}</p>
        </div>
      </div>
    )
  }

  return (
    <TicketNewClient
      projects={JSON.parse(JSON.stringify(projects))}
      locale={locale}
      isAdmin={profile.role === "admin"}
    />
  )
}
