"use client"

import { startTransition } from "react"
import { useRouter } from "next/navigation"
import { ColumnDef } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { ArrowUpDown, MoreHorizontal, User, ShieldCheck } from "lucide-react"

import type { ProfileWithRole } from "@/lib/auth/types"
import { updateUserRole, toggleClientStatus } from "@/lib/actions/admin"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function getInitials(name: string | null): string {
  if (!name) return "?"
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

function formatDate(dateStr: string | null | undefined, locale: string): string {
  if (!dateStr) return ""
  try {
    return new Intl.DateTimeFormat(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(dateStr))
  } catch {
    return dateStr
  }
}

// ── Client Toggle Cell ──
function ClientToggleCell({ row }: { row: { original: ProfileWithRole } }) {
  const router = useRouter()
  const user = row.original

  function handleToggle(checked: boolean) {
    startTransition(async () => {
      await toggleClientStatus(user.id, checked)
      router.refresh()
    })
  }

  return (
    <Switch
      checked={user.is_client}
      onCheckedChange={handleToggle}
      className="accent-gradient-state"
    />
  )
}

// ── Actions Cell ──
function ActionsCell({ row }: { row: { original: ProfileWithRole } }) {
  const t = useTranslations("admin.users")
  const router = useRouter()
  const user = row.original

  function handleToggleRole() {
    const newRole = user.role === "admin" ? "user" : "admin"
    startTransition(async () => {
      await updateUserRole(user.id, newRole)
      router.refresh()
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-8 w-8 p-0 text-white/40 hover:text-white hover:bg-white/[0.06]"
        >
          <span className="sr-only">{t("columns.actions")}</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="bg-[#1e2028] border-white/[0.06] text-white"
      >
        <DropdownMenuLabel className="text-white/50 text-xs">
          {t("columns.actions")}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-white/[0.06]" />
        <DropdownMenuItem
          className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06] cursor-pointer"
          onClick={() => navigator.clipboard.writeText(user.id)}
        >
          <User className="mr-2 h-4 w-4" />
          {t("viewProfile")}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-white/70 hover:text-white focus:text-white focus:bg-white/[0.06] cursor-pointer"
          onClick={handleToggleRole}
        >
          <ShieldCheck className="mr-2 h-4 w-4" />
          {user.role === "admin" ? t("makeUser") : t("makeAdmin")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ── Column Definitions (factory function for i18n) ──
export function useUsersColumns(): ColumnDef<ProfileWithRole>[] {
  const t = useTranslations("admin.users")

  const columns: ColumnDef<ProfileWithRole>[] = [
    {
      accessorKey: "full_name",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="text-white/50 hover:text-white px-0 hover:bg-transparent"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          {t("columns.user")}
          <ArrowUpDown className="ml-2 h-3 w-3" />
        </Button>
      ),
      cell: ({ row }) => {
        const user = row.original
        const name = user.full_name || t("noName")
        const initials = getInitials(user.full_name)

        return (
          <div className="flex items-center gap-3">
            {user.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={name}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-semibold text-white/60">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {name}
              </p>
              <p className="text-[11px] text-white/30 font-mono truncate">
                {user.id.slice(0, 8)}...
              </p>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "email",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="text-white/50 hover:text-white px-0 hover:bg-transparent"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          {t("columns.email")}
          <ArrowUpDown className="ml-2 h-3 w-3" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="text-sm text-white/70">
          {row.getValue("email") || "---"}
        </span>
      ),
    },
    {
      accessorKey: "role",
      header: t("columns.role"),
      cell: ({ row }) => {
        const role = row.getValue("role") as string
        return (
          <Badge
            className={
              role === "admin"
                ? "bg-[#ff7a2e]/15 accent-gradient-text border-[#ff7a2e]/20 hover:bg-[#ff7a2e]/25"
                : "bg-white/[0.06] text-white/50 border-white/[0.06] hover:bg-white/[0.1]"
            }
          >
            {role === "admin" ? "Admin" : "User"}
          </Badge>
        )
      },
      filterFn: (row, id, value) => value.includes(row.getValue(id)),
    },
    {
      accessorKey: "is_client",
      header: t("columns.client"),
      cell: ({ row }) => <ClientToggleCell row={row} />,
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="text-white/50 hover:text-white px-0 hover:bg-transparent"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          {t("columns.registered")}
          <ArrowUpDown className="ml-2 h-3 w-3" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="text-sm text-white/50">
          {formatDate(row.getValue("created_at"), "es")}
        </span>
      ),
    },
    {
      accessorKey: "last_sign_in_at",
      header: t("columns.lastAccess"),
      cell: ({ row }) => {
        const val = row.getValue("last_sign_in_at") as string | null
        return (
          <span className="text-sm text-white/50">
            {val ? formatDate(val, "es") : t("never")}
          </span>
        )
      },
    },
    {
      id: "actions",
      header: t("columns.actions"),
      cell: ({ row }) => <ActionsCell row={row} />,
    },
  ]

  return columns
}
