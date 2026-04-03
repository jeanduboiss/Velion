import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { TicketCheck } from "lucide-react"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAllTickets, getAdminUsers } from "@/lib/actions/tickets"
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

  const [ticketResult, adminUsers] = await Promise.all([
    getAllTickets(),
    getAdminUsers(),
  ])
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
        <div className="flex items-center gap-2 bg-[#141414] border border-white/[0.05] rounded-xl px-5 py-3">
          <TicketCheck className="h-4 w-4 accent-gradient-text" />
          <span className="text-sm text-white/70 flex items-center gap-1.5">
            {t("total")}
            <span className="text-white font-semibold">{ticketResult.total}</span>
          </span>
        </div>
      </div>

      <TicketsAdminClient
        tickets={JSON.parse(JSON.stringify(ticketResult.items))}
        adminUsers={JSON.parse(JSON.stringify(adminUsers))}
        locale={locale}
      />
    </div>
  )
}
