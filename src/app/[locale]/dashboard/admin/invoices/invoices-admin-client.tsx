"use client"

import { useTransition } from "react"
import { useRouter, useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { Plus, Trash2, Eye } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import { deleteInvoice, updateInvoiceStatus } from "@/lib/actions/invoices"
import { useState } from "react"

interface InvoiceData {
  id: string
  invoice_number: string
  status: string
  issue_date: string
  due_date: string
  total: string
  currency: string
  project: { id: string; project_name: string }
}

interface Project {
  id: string
  project_name: string
}

const STATUS_COLORS: Record<string, string> = {
  draft: "border-zinc-500/30 text-zinc-400",
  sent: "border-blue-500/30 text-blue-400",
  paid: "border-emerald-500/30 text-emerald-400",
  overdue: "border-yellow-500/30 text-yellow-400",
  cancelled: "border-red-500/30 text-red-400",
}

export function InvoicesAdminClient({
  invoices,
  projects,
  locale,
}: {
  invoices: InvoiceData[]
  projects: Project[]
  locale: string
}) {
  const t = useTranslations("admin.invoices")
  const router = useRouter()
  const params = useParams()
  const [isPending, startTransition] = useTransition()
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = invoices.filter(
    (inv) => statusFilter === "all" || inv.status === statusFilter
  )

  function handleStatusChange(id: string, status: string) {
    startTransition(async () => {
      await updateInvoiceStatus(id, status as "draft" | "sent" | "paid" | "overdue" | "cancelled")
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteInvoice(id)
      router.refresh()
    })
  }

  function formatCurrency(amount: string, currency: string) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(parseFloat(amount))
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px] bg-[#16181f] border-white/[0.06]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allStatuses")}</SelectItem>
            <SelectItem value="draft">{t("statusDraft")}</SelectItem>
            <SelectItem value="sent">{t("statusSent")}</SelectItem>
            <SelectItem value="paid">{t("statusPaid")}</SelectItem>
            <SelectItem value="overdue">{t("statusOverdue")}</SelectItem>
            <SelectItem value="cancelled">{t("statusCancelled")}</SelectItem>
          </SelectContent>
        </Select>

        <Button asChild className="accent-gradient hover:brightness-110">
          <Link href={`/${locale}/dashboard/admin/invoices/new`}>
            <Plus className="h-4 w-4 mr-2" />
            {t("create")}
          </Link>
        </Button>
      </div>

      <div className="rounded-xl border border-white/[0.06] bg-[#16181f] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/[0.06] hover:bg-transparent">
              <TableHead className="text-white/50">{t("colNumber")}</TableHead>
              <TableHead className="text-white/50">{t("colProject")}</TableHead>
              <TableHead className="text-white/50">{t("colStatus")}</TableHead>
              <TableHead className="text-white/50">{t("colIssueDate")}</TableHead>
              <TableHead className="text-white/50">{t("colDueDate")}</TableHead>
              <TableHead className="text-white/50 text-right">{t("colTotal")}</TableHead>
              <TableHead className="text-white/50 w-[120px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-white/30 py-12">
                  {t("noInvoices")}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((inv) => (
                <TableRow key={inv.id} className="border-white/[0.06]">
                  <TableCell className="text-white font-mono text-sm">
                    {inv.invoice_number}
                  </TableCell>
                  <TableCell className="text-white/50 text-sm">
                    {inv.project.project_name}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={inv.status}
                      onValueChange={(v) => handleStatusChange(inv.id, v)}
                      disabled={isPending}
                    >
                      <SelectTrigger className="h-7 w-[110px] bg-transparent border-0 p-0">
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${STATUS_COLORS[inv.status] ?? ""}`}
                        >
                          {t(`status${inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}` as Parameters<typeof t>[0])}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        {["draft", "sent", "paid", "overdue", "cancelled"].map((s) => (
                          <SelectItem key={s} value={s}>
                            {t(`status${s.charAt(0).toUpperCase() + s.slice(1)}` as Parameters<typeof t>[0])}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-white/40 text-xs">
                    {new Date(inv.issue_date).toLocaleDateString(locale)}
                  </TableCell>
                  <TableCell className="text-white/40 text-xs">
                    {new Date(inv.due_date).toLocaleDateString(locale)}
                  </TableCell>
                  <TableCell className="text-white font-medium text-right">
                    {formatCurrency(inv.total, inv.currency)}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 justify-end">
                      <Button variant="ghost" size="sm" asChild className="h-7 w-7 p-0 text-white/40 hover:text-white">
                        <Link href={`/${locale}/dashboard/admin/invoices/${inv.id}`}>
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(inv.id)}
                        disabled={isPending}
                        className="h-7 w-7 p-0 text-white/40 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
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
