import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { TicketCheck } from "lucide-react"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAllTickets } from "@/lib/actions/tickets"
import { TicketsAdminClient } from "./tickets-admin-client"

export default async function AdminTicketsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const tickets = await getAllTickets()
  const t = await getTranslations({ locale, namespace: "admin.tickets" })

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
            {t("title")}
          </h1>
          <p className="text-white/40 mt-2 leading-relaxed text-sm">
            {t("description")}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#16181f] border border-white/[0.06] rounded-xl px-4 py-2.5">
          <TicketCheck className="h-4 w-4 accent-gradient-text" />
          <span className="text-sm text-white/70">
            {t("total")}{" "}
            <span className="text-white font-semibold">{tickets.length}</span>
          </span>
        </div>
      </div>

      <TicketsAdminClient
        tickets={JSON.parse(JSON.stringify(tickets))}
        locale={locale}
      />
    </div>
  )
}
