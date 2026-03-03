"use client"

import type { ProfileWithRole } from "@/lib/auth/types"
import { useUsersColumns } from "@/components/dashboard/admin/users-columns"
import { UsersDataTable } from "@/components/dashboard/admin/users-data-table"

interface UsersTableClientProps {
  users: ProfileWithRole[]
}

export function UsersTableClient({ users }: UsersTableClientProps) {
  const columns = useUsersColumns()
  return <UsersDataTable columns={columns} data={users} />
}
