"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { ArrowLeft, Printer, CreditCard, Copy, ExternalLink } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { updateInvoiceStatus } from "@/lib/actions/invoices"
import { createCheckoutSession } from "@/lib/actions/stripe"

interface InvoiceData {
  id: string
  invoice_number: string
  status: string
  issue_date: string
  due_date: string
  subtotal: string
  tax_rate: string
  tax_amount: string
  total: string
  currency: string
  notes: string | null
  paid_at: string | null
  stripe_checkout_url: string | null
  project: { id: string; project_name: string }
  items: {
    id: string
    description: string
    quantity: string
    unit_price: string
    amount: string
  }[]
}

const STATUS_COLORS: Record<string, string> = {
  draft: "border-zinc-500/30 text-zinc-400",
  sent: "border-[#ff7a2e]/30 text-[#ff7a2e]",
  paid: "border-emerald-500/30 text-emerald-400",
  overdue: "border-yellow-500/30 text-yellow-400",
  cancelled: "border-red-500/30 text-red-400",
}

export function InvoiceDetailClient({
  invoice,
  locale,
}: {
  invoice: InvoiceData
  locale: string
}) {
  const t = useTranslations("admin.invoices")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [stripeLoading, setStripeLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleStatusChange(status: string) {
    startTransition(async () => {
      await updateInvoiceStatus(
        invoice.id,
        status as "draft" | "sent" | "paid" | "overdue" | "cancelled"
      )
      router.refresh()
    })
  }

  function fmt(amount: string) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: invoice.currency,
    }).format(parseFloat(amount))
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href={`/${locale}/dashboard/admin/invoices`}
            className="text-white/40 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-title font-black tracking-tight text-white">
              {invoice.invoice_number}
            </h1>
            <p className="text-white/40 text-sm">{invoice.project.project_name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={invoice.status}
            onValueChange={handleStatusChange}
            disabled={isPending}
          >
            <SelectTrigger className="w-[130px] bg-[#1a1a1a] border-white/[0.05]">
              <Badge
                variant="outline"
                className={`text-[10px] ${STATUS_COLORS[invoice.status] ?? ""}`}
              >
                {t(
                  `status${invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}` as Parameters<typeof t>[0]
                )}
              </Badge>
            </SelectTrigger>
            <SelectContent>
              {["draft", "sent", "paid", "overdue", "cancelled"].map((s) => (
                <SelectItem key={s} value={s}>
                  {t(
                    `status${s.charAt(0).toUpperCase() + s.slice(1)}` as Parameters<typeof t>[0]
                  )}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {invoice.status !== "paid" && invoice.status !== "cancelled" && (
            <Button
              size="sm"
              onClick={async () => {
                setStripeLoading(true)
                try {
                  const result = await createCheckoutSession(invoice.id)
                  if (result.url) {
                    router.refresh()
                  }
                } catch (err) {
                  console.error(err)
                } finally {
                  setStripeLoading(false)
                }
              }}
              disabled={stripeLoading}
              className="bg-[#635bff] hover:bg-[#5046e5] text-white"
            >
              <CreditCard className="h-4 w-4 mr-1" />
              {stripeLoading ? "..." : t("generatePaymentLink")}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.print()}
            className="text-white/40 hover:text-white"
          >
            <Printer className="h-4 w-4 mr-1" />
            {t("print")}
          </Button>
        </div>
      </div>

      {/* Stripe payment link */}
      {invoice.stripe_checkout_url && invoice.status !== "paid" && (
        <div className="bg-[#635bff]/10 border border-[#635bff]/20 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CreditCard className="h-5 w-5 text-[#635bff]" />
            <div>
              <p className="text-sm font-medium text-white">
                {t("paymentLinkReady")}
              </p>
              <p className="text-xs text-white/40 truncate max-w-md">
                {invoice.stripe_checkout_url}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(invoice.stripe_checkout_url!)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              }}
              className="text-[#635bff] hover:text-[#635bff]/80"
            >
              <Copy className="h-4 w-4 mr-1" />
              {copied ? t("copied") : t("copyLink")}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-[#635bff] hover:text-[#635bff]/80"
            >
              <a
                href={invoice.stripe_checkout_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                {t("openLink")}
              </a>
            </Button>
          </div>
        </div>
      )}

      {/* Invoice body (printable) */}
      <div
        className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-8 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-6 print:bg-white print:text-black print:border-gray-200"
        id="invoice-print"
      >
        <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10 print:hidden" />
        {/* Dates */}
        <div className="flex justify-between text-sm">
          <div>
            <span className="text-white/40 print:text-gray-500">
              {t("issueDate")}:{" "}
            </span>
            <span className="text-white print:text-black">
              {new Date(invoice.issue_date).toLocaleDateString(locale)}
            </span>
          </div>
          <div>
            <span className="text-white/40 print:text-gray-500">
              {t("dueDate")}:{" "}
            </span>
            <span className="text-white print:text-black">
              {new Date(invoice.due_date).toLocaleDateString(locale)}
            </span>
          </div>
        </div>

        {/* Items table */}
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.05] print:border-gray-200">
              <th className="text-left py-2 text-white/50 print:text-gray-500 font-medium">
                {t("itemDescription")}
              </th>
              <th className="text-right py-2 text-white/50 print:text-gray-500 font-medium w-20">
                {t("itemQty")}
              </th>
              <th className="text-right py-2 text-white/50 print:text-gray-500 font-medium w-28">
                {t("itemUnitPrice")}
              </th>
              <th className="text-right py-2 text-white/50 print:text-gray-500 font-medium w-28">
                {t("itemAmount")}
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr
                key={item.id}
                className="border-b border-white/[0.04] print:border-gray-100"
              >
                <td className="py-3 text-white print:text-black">
                  {item.description}
                </td>
                <td className="py-3 text-right text-white/60 print:text-gray-600">
                  {parseFloat(item.quantity)}
                </td>
                <td className="py-3 text-right text-white/60 print:text-gray-600">
                  {fmt(item.unit_price)}
                </td>
                <td className="py-3 text-right text-white print:text-black">
                  {fmt(item.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="border-t border-white/[0.05] print:border-gray-200 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/50 print:text-gray-500">
              {t("subtotal")}
            </span>
            <span className="text-white print:text-black">
              {fmt(invoice.subtotal)}
            </span>
          </div>
          {parseFloat(invoice.tax_rate) > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-white/50 print:text-gray-500">
                {t("taxRate")} ({parseFloat(invoice.tax_rate)}%)
              </span>
              <span className="text-white print:text-black">
                {fmt(invoice.tax_amount)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold border-t border-white/[0.05] print:border-gray-200 pt-2">
            <span className="text-white print:text-black">{t("total")}</span>
            <span className="accent-gradient-text print:text-black">
              {fmt(invoice.total)}
            </span>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="border-t border-white/[0.05] print:border-gray-200 pt-4">
            <p className="text-xs text-white/40 print:text-gray-500 mb-1">
              {t("formNotes")}
            </p>
            <p className="text-sm text-white/70 print:text-gray-700">
              {invoice.notes}
            </p>
          </div>
        )}

        {invoice.paid_at && (
          <div className="text-center">
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 print:bg-green-100 print:text-green-800">
              {t("paidOn")}{" "}
              {new Date(invoice.paid_at).toLocaleDateString(locale)}
            </Badge>
          </div>
        )}
      </div>
    </div>
  )
}
