import { signOut } from "@/lib/actions/auth"
import { AdminLayoutClient } from "./admin-layout-client"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AdminLayoutClient signOut={signOut}>
      {children}
    </AdminLayoutClient>
  )
}
