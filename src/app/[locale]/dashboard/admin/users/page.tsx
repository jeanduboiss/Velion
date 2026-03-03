import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Users } from "lucide-react"

import { requireAdmin, getAllUsers } from "@/lib/auth/permissions"
import { UsersTableClient } from "./users-table-client"

export default async function AdminUsersPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  let admin
  try {
    admin = await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const users = await getAllUsers()
  const t = await getTranslations({ locale, namespace: "admin.users" })

  return (
    <div className="space-y-6">
      {/* Header */}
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
          <Users className="h-4 w-4 accent-gradient-text" />
          <span className="text-sm text-white/70">
            {t("totalUsers")}
            <span className="text-white font-semibold">{users.length}</span>
          </span>
        </div>
      </div>

      {/* Table */}
      <UsersTableClient users={users} />
    </div>
  )
}
