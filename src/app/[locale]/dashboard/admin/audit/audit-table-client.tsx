"use client"

import { useRouter, useSearchParams, useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface AuditLogEntry {
  id: string
  action: string
  entity_type: string
  entity_id: string | null
  metadata: Record<string, unknown> | null
  created_at: string
  user: {
    id: string
    full_name: string | null
    email: string | null
    avatar_url: string | null
  }
}

interface AuditTableClientProps {
  logs: AuditLogEntry[]
  entityTypes: string[]
  totalPages: number
  currentPage: number
  currentEntity: string
  currentAction: string
}

const ACTION_COLORS: Record<string, string> = {
  create: "bg-emerald-400/10 text-emerald-400 border-emerald-500/20",
  update: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  delete: "bg-red-400/10 text-red-400 border-red-500/20",
}

export function AuditTableClient({
  logs,
  entityTypes,
  totalPages,
  currentPage,
  currentEntity,
  currentAction,
}: AuditTableClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const params = useParams()
  const locale = params.locale as string
  const t = useTranslations("admin.audit")

  function updateFilter(key: string, value: string) {
    const sp = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      sp.set(key, value)
    } else {
      sp.delete(key)
    }
    sp.delete("page")
    router.push(`/${locale}/dashboard/admin/audit?${sp.toString()}`)
  }

  function goToPage(page: number) {
    const sp = new URLSearchParams(searchParams.toString())
    sp.set("page", String(page))
    router.push(`/${locale}/dashboard/admin/audit?${sp.toString()}`)
  }

  function getInitials(name: string | null, email: string | null): string {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    }
    return email?.charAt(0).toUpperCase() ?? "?"
  }

  function formatDate(iso: string): string {
    const d = new Date(iso)
    return d.toLocaleDateString(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  function getMetadataSummary(metadata: Record<string, unknown> | null): string {
    if (!metadata) return "-"
    const keys = Object.keys(metadata)
    if (keys.length === 0) return "-"
    // Show first meaningful field
    if (metadata.title) return String(metadata.title)
    if (metadata.name) return String(metadata.name)
    if (metadata.slug) return String(metadata.slug)
    if (metadata.email) return String(metadata.email)
    return keys.slice(0, 2).join(", ")
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 sm:flex sm:flex-wrap gap-3">
        <Select
          value={currentEntity || "all"}
          onValueChange={(v) => updateFilter("entity", v)}
        >
          <SelectTrigger className="w-full sm:w-[180px] bg-[#1a1a1a] border-white/[0.08]">
            <SelectValue placeholder={t("filterEntity")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allEntities")}</SelectItem>
            {entityTypes.map((et) => (
              <SelectItem key={et} value={et}>
                {et}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentAction || "all"}
          onValueChange={(v) => updateFilter("action", v)}
        >
          <SelectTrigger className="w-full sm:w-[160px] bg-[#1a1a1a] border-white/[0.08]">
            <SelectValue placeholder={t("filterAction")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allActions")}</SelectItem>
            <SelectItem value="create">{t("actionCreate")}</SelectItem>
            <SelectItem value="update">{t("actionUpdate")}</SelectItem>
            <SelectItem value="delete">{t("actionDelete")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-black/40 backdrop-blur-xl border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <Table>
          <TableHeader>
            <TableRow className="border-white/[0.05] hover:bg-transparent bg-black/20">
              <TableHead className="text-white/35">{t("colDate")}</TableHead>
              <TableHead className="text-white/35">{t("colUser")}</TableHead>
              <TableHead className="text-white/35">{t("colAction")}</TableHead>
              <TableHead className="hidden sm:table-cell text-white/35">{t("colEntity")}</TableHead>
              <TableHead className="hidden md:table-cell text-white/35">{t("colDetail")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-white/30 py-12">
                  {t("noEntries")}
                </TableCell>
              </TableRow>
            ) : (
              logs.map((log) => (
                <TableRow key={log.id} className="border-white/[0.05]">
                  <TableCell className="text-white/60 text-xs whitespace-nowrap">
                    {formatDate(log.created_at)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="bg-white/10 text-[10px] text-white/60">
                          {getInitials(log.user.full_name, log.user.email)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-white/80 truncate max-w-[120px]">
                        {log.user.full_name || log.user.email || "Unknown"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={ACTION_COLORS[log.action] ?? ""}
                    >
                      {t(`action${log.action.charAt(0).toUpperCase()}${log.action.slice(1)}` as Parameters<typeof t>[0])}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span className="text-sm text-white/60 font-mono">
                      {log.entity_type}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-white/50 text-sm max-w-[200px] truncate">
                    {getMetadataSummary(log.metadata)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-white/40">
            {t("page")} {currentPage} / {totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => goToPage(currentPage - 1)}
              className="bg-[#1a1a1a] border-white/[0.08]"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => goToPage(currentPage + 1)}
              className="bg-[#1a1a1a] border-white/[0.08]"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
