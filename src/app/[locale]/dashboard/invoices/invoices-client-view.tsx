"use client"

import { useTranslations } from "next-intl"
import { CreditCard } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface InvoiceData {
  id: string
  invoice_number: string
  status: string
  issue_date: string
  due_date: string
  total: string
  currency: string
  paid_at: string | null
  stripe_checkout_url: string | null
  project: { id: string; project_name: string }
}

const STATUS_COLORS: Record<string, string> = {
  sent: "border-blue-500/30 text-blue-400",
  paid: "border-emerald-500/30 text-emerald-400",
  overdue: "border-yellow-500/30 text-yellow-400",
  cancelled: "border-red-500/30 text-red-400",
}

export function InvoicesClientView({
  invoices,
  locale,
}: {
  invoices: InvoiceData[]
  locale: string
}) {
  const t = useTranslations("dashboard.invoices")

  function fmt(amount: string, currency: string) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(parseFloat(amount))
  }

  if (invoices.length === 0) {
    return (
      <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
        <p className="text-white/40">{t("noInvoices")}</p>
      </div>
    )
  }

  return (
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
            <TableHead className="text-white/50 text-right">{t("colAction")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((inv) => (
            <TableRow key={inv.id} className="border-white/[0.06]">
              <TableCell className="text-white font-mono text-sm">
                {inv.invoice_number}
              </TableCell>
              <TableCell className="text-white/50 text-sm">
                {inv.project.project_name}
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={`text-[10px] ${STATUS_COLORS[inv.status] ?? ""}`}
                >
                  {t(`status${inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}` as Parameters<typeof t>[0])}
                </Badge>
              </TableCell>
              <TableCell className="text-white/40 text-xs">
                {new Date(inv.issue_date).toLocaleDateString(locale)}
              </TableCell>
              <TableCell className="text-white/40 text-xs">
                {new Date(inv.due_date).toLocaleDateString(locale)}
              </TableCell>
              <TableCell className="text-white font-medium text-right">
                {fmt(inv.total, inv.currency)}
              </TableCell>
              <TableCell className="text-right">
                {inv.stripe_checkout_url &&
                  inv.status !== "paid" &&
                  inv.status !== "cancelled" && (
                    <Button
                      size="sm"
                      asChild
                      className="bg-[#635bff] hover:bg-[#5046e5] text-white text-xs"
                    >
                      <a
                        href={inv.stripe_checkout_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <CreditCard className="h-3 w-3 mr-1" />
                        {t("payNow")}
                      </a>
                    </Button>
                  )}
                {inv.status === "paid" && (
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-[10px]">
                    {t("statusPaid")}
                  </Badge>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
