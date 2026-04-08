import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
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
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // No hay sesión de Supabase → a login (sin loop porque middleware no redirige sin sesión)
  if (!user) {
    redirect(`/${locale}/auth/login`)
  }

  const profile = await getCurrentUserProfile()

  // Sesión existe pero no hay profile en DB → signOut para romper el loop
  if (!profile) {
    const { signOut } = await import("@/lib/actions/auth")
    await signOut(locale)
    return null
  }

  return <DashboardShell profile={profile}>{children}</DashboardShell>
}
