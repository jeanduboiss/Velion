import { redirect } from "next/navigation"
import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  return <DashboardShell profile={profile}>{children}</DashboardShell>
}
