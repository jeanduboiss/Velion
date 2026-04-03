"use client"

import { useState } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { MessageSquare } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface AdminTicket {
  id: string
  number: number
  title: string
  status: string
  priority: string
  created_at: string
  project: { id: string; project_name: string; project_slug: string }
  author: { id: string; full_name: string | null; email: string | null }
  labels: { label: { id: string; name: string; color: string } }[]
  _count: { comments: number }
}

const STATUS_COLORS: Record<string, string> = {
  open: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  in_progress: "bg-[#ff7a2e]/10 text-[#ff7a2e] border-[#ff7a2e]/20",
  closed: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
}

const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  urgent: "bg-red-500/10 text-red-400 border-red-500/20",
}

function capitalize(s: string): string {
  return s.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")
}

export function TicketsAdminClient({
  tickets,
  locale,
}: {
  tickets: AdminTicket[]
  locale: string
}) {
  const t = useTranslations("admin.tickets")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const filtered = tickets.filter((ticket) => {
    if (statusFilter !== "all" && ticket.status !== statusFilter) return false
    if (priorityFilter !== "all" && ticket.priority !== priorityFilter) return false
    return true
  })

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px] bg-[#1a1a1a] border-white/[0.05]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allStatuses")}</SelectItem>
            <SelectItem value="open">{t("statusOpen")}</SelectItem>
            <SelectItem value="in_progress">{t("statusInProgress")}</SelectItem>
            <SelectItem value="closed">{t("statusClosed")}</SelectItem>
          </SelectContent>
        </Select>

        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-[160px] bg-[#1a1a1a] border-white/[0.05]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allPriorities")}</SelectItem>
            <SelectItem value="low">{t("priorityLow")}</SelectItem>
            <SelectItem value="medium">{t("priorityMedium")}</SelectItem>
            <SelectItem value="high">{t("priorityHigh")}</SelectItem>
            <SelectItem value="urgent">{t("priorityUrgent")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-black/40 backdrop-blur-xl border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <Table>
          <TableHeader>
            <TableRow className="border-white/[0.05] hover:bg-transparent bg-black/20">
              <TableHead className="text-white/35 w-[60px]">#</TableHead>
              <TableHead className="text-white/35">{t("colTitle")}</TableHead>
              <TableHead className="text-white/35">{t("colProject")}</TableHead>
              <TableHead className="text-white/35">{t("colAuthor")}</TableHead>
              <TableHead className="text-white/35">{t("colStatus")}</TableHead>
              <TableHead className="text-white/35">{t("colPriority")}</TableHead>
              <TableHead className="text-white/35 w-[50px]">
                <MessageSquare className="h-4 w-4" />
              </TableHead>
              <TableHead className="text-white/35">{t("colDate")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-white/30 py-12">
                  {t("noTickets")}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((ticket) => (
                <TableRow key={ticket.id} className="border-white/[0.05]">
                  <TableCell className="text-white/40 font-mono text-xs">
                    {ticket.number}
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/${locale}/dashboard/tickets/${ticket.id}`}
                      className="text-white hover:text-[#ffaa33] transition-colors font-medium"
                    >
                      {ticket.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-white/50 text-sm">
                    {ticket.project.project_name}
                  </TableCell>
                  <TableCell className="text-white/50 text-sm">
                    {ticket.author.full_name || ticket.author.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={STATUS_COLORS[ticket.status] ?? ""}>
                      {t(`status${capitalize(ticket.status)}` as Parameters<typeof t>[0])}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={PRIORITY_COLORS[ticket.priority] ?? ""}>
                      {t(`priority${capitalize(ticket.priority)}` as Parameters<typeof t>[0])}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-white/40 text-xs text-center">
                    {ticket._count.comments}
                  </TableCell>
                  <TableCell className="text-white/40 text-xs whitespace-nowrap">
                    {new Date(ticket.created_at).toLocaleDateString(locale, {
                      day: "2-digit",
                      month: "short",
                    })}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
