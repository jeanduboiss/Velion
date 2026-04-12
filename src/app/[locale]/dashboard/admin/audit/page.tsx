import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { ScrollText } from "lucide-react"

import { requireAdmin } from "@/lib/auth/permissions"
import { getAuditLogs, getAuditEntityTypes } from "@/lib/actions/audit"
import { AuditTableClient } from "./audit-table-client"

export default async function AdminAuditPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ page?: string; entity?: string; action?: string }>
}) {
  const { locale } = await params
  const sp = await searchParams

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const page = Number(sp.page) || 1
  const [data, entityTypes] = await Promise.all([
    getAuditLogs({
      page,
      entityType: sp.entity || undefined,
      action: sp.action || undefined,
    }),
    getAuditEntityTypes(),
  ])

  const t = await getTranslations({ locale, namespace: "admin.audit" })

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
        <div className="flex items-center gap-2 bg-[#141414] border border-white/[0.05] rounded-xl px-4 py-2.5">
          <ScrollText className="h-4 w-4 accent-gradient-text" />
          <span className="text-sm text-white/70">
            {t("totalEntries")}{" "}
            <span className="text-white font-semibold">{data.total}</span>
          </span>
        </div>
      </div>

      <AuditTableClient
        logs={data.logs}
        entityTypes={entityTypes}
        totalPages={data.totalPages}
        currentPage={data.page}
        currentEntity={sp.entity || ""}
        currentAction={sp.action || ""}
      />
    </div>
  )
}
