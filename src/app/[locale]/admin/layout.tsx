import { signOut } from "@/lib/actions/auth"
import { FullMessages } from "@/components/providers/full-messages"
import { AdminLayoutClient } from "./admin-layout-client"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <FullMessages>
      <AdminLayoutClient signOut={signOut}>{children}</AdminLayoutClient>
    </FullMessages>
  )
}
