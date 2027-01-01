import { redirect } from "next/navigation"
import { getCurrentSessionProfile } from "@/lib/auth/permissions"
import { FullMessages } from "@/components/providers/full-messages"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const { userId, profile } = await getCurrentSessionProfile()

  if (!userId) {
    redirect(`/${locale}/auth/login`)
  }

  if (!profile) {
    const { signOut } = await import("@/lib/actions/auth")
    await signOut(locale)
    return null
  }

  return (
    <FullMessages>
      <DashboardShell profile={profile}>{children}</DashboardShell>
    </FullMessages>
  )
}
