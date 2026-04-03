"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { Plus, Trash2, Eye, ChevronDown } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { deleteInvoice, updateInvoiceStatus } from "@/lib/actions/invoices"

/* ─── Types ─── */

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

/* ─── Config ─── */

const selectClass =
  "h-9 px-3 text-sm text-white bg-[#1a1a1a] border border-white/[0.08] rounded-lg outline-none cursor-pointer hover:border-white/[0.15] focus:border-[#ff7a2e]/50 transition-colors"

const STATUS_SELECT: Record<string, string> = {
  draft:     "text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
  sent:      "text-[#ff7a2e] bg-[#ff7a2e]/10 border-[#ff7a2e]/20",
  paid:      "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  overdue:   "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/* ─── Component ─── */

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
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={`${selectClass} w-full sm:w-[160px]`}
        >
          <option value="all">{t("allStatuses")}</option>
          <option value="draft">{t("statusDraft")}</option>
          <option value="sent">{t("statusSent")}</option>
          <option value="paid">{t("statusPaid")}</option>
          <option value="overdue">{t("statusOverdue")}</option>
          <option value="cancelled">{t("statusCancelled")}</option>
        </select>

        <Link
          href={`/${locale}/dashboard/admin/invoices/new`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white accent-gradient hover:brightness-110 transition-all"
        >
          <Plus className="h-4 w-4" />
          {t("create")}
        </Link>
      </div>

      {/* Table */}
      <div className="bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/[0.05] hover:bg-transparent">
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider">{t("colNumber")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden md:table-cell">{t("colProject")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider">{t("colStatus")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden sm:table-cell">{t("colIssueDate")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden lg:table-cell">{t("colDueDate")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-right">{t("colTotal")}</TableHead>
              <TableHead className="w-[72px]" />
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
                <TableRow key={inv.id} className="border-white/[0.05] hover:bg-white/[0.02] transition-colors">
                  <TableCell className="px-4 py-3 text-white font-mono text-sm font-medium">
                    {inv.invoice_number}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-white/50 text-sm hidden md:table-cell">
                    {inv.project.project_name}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <div className="relative inline-flex items-center">
                      <select
                        value={inv.status}
                        onChange={(e) => handleStatusChange(inv.id, e.target.value)}
                        disabled={isPending}
                        className={`h-6 rounded-md pl-2 pr-6 text-[11px] font-medium border outline-none cursor-pointer appearance-none disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${STATUS_SELECT[inv.status] ?? ""}`}
                      >
                        {["draft", "sent", "paid", "overdue", "cancelled"].map((s) => (
                          <option key={s} value={s} className="bg-[#1a1a1a] text-white">
                            {t(`status${cap(s)}` as Parameters<typeof t>[0])}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-1.5 h-3 w-3 opacity-60" />
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-white/40 text-xs hidden sm:table-cell whitespace-nowrap">
                    {new Date(inv.issue_date).toLocaleDateString(locale)}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-white/40 text-xs hidden lg:table-cell whitespace-nowrap">
                    {new Date(inv.due_date).toLocaleDateString(locale)}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-white font-medium text-sm text-right whitespace-nowrap">
                    {formatCurrency(inv.total, inv.currency)}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <Link
                        href={`/${locale}/dashboard/admin/invoices/${inv.id}`}
                        className="h-7 w-7 flex items-center justify-center rounded-md text-white/35 hover:text-white hover:bg-white/[0.06] transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(inv.id)}
                        disabled={isPending}
                        className="h-7 w-7 flex items-center justify-center rounded-md text-white/35 hover:text-red-400 hover:bg-red-500/[0.08] transition-colors disabled:opacity-40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        </div>
      </div>
    </div>
  )
}
