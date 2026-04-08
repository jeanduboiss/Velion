"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { ArrowLeft, Printer, CreditCard, Copy, ExternalLink, ChevronDown } from "lucide-react"

import { updateInvoiceStatus } from "@/lib/actions/invoices"
import { createCheckoutSession } from "@/lib/actions/stripe"

/* ─── Types ─── */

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

/* ─── Config ─── */

const STATUS_SELECT: Record<string, string> = {
  draft:     "text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
  sent:      "text-[#ff7a2e] bg-[#ff7a2e]/10 border-[#ff7a2e]/20",
  paid:      "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  overdue:   "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/* ─── Component ─── */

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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/${locale}/dashboard/admin/invoices`}
            className="text-white/40 hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0">
            <h1 className="text-xl md:text-2xl font-title font-black tracking-tight text-white truncate">
              {invoice.invoice_number}
            </h1>
            <p className="text-white/40 text-sm truncate">{invoice.project.project_name}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          {/* Status select */}
          <div className="relative inline-flex items-center">
            <select
              value={invoice.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={isPending}
              className={`h-8 rounded-lg pl-3 pr-7 text-[11px] font-semibold border outline-none cursor-pointer appearance-none disabled:opacity-40 transition-colors ${STATUS_SELECT[invoice.status] ?? ""}`}
            >
              {["draft", "sent", "paid", "overdue", "cancelled"].map((s) => (
                <option key={s} value={s} className="bg-[#1a1a1a] text-white">
                  {t(`status${cap(s)}` as Parameters<typeof t>[0])}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3 w-3 opacity-60" />
          </div>

          {/* Stripe payment link */}
          {invoice.status !== "paid" && invoice.status !== "cancelled" && (
            <button
              onClick={async () => {
                setStripeLoading(true)
                try {
                  const result = await createCheckoutSession(invoice.id)
                  if (result.url) router.refresh()
                } catch (err) {
                  console.error(err)
                } finally {
                  setStripeLoading(false)
                }
              }}
              disabled={stripeLoading}
              className="inline-flex items-center gap-2 h-8 px-3 rounded-lg text-[11px] font-semibold text-white bg-[#635bff] hover:bg-[#5046e5] disabled:opacity-40 transition-colors"
            >
              <CreditCard className="h-3.5 w-3.5" />
              {stripeLoading ? "..." : t("generatePaymentLink")}
            </button>
          )}

          {/* Print */}
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 h-8 px-3 rounded-lg text-[11px] font-medium text-white/40 hover:text-white border border-white/[0.06] hover:bg-white/[0.04] transition-all print:hidden"
          >
            <Printer className="h-3.5 w-3.5" />
            {t("print")}
          </button>
        </div>
      </div>

      {/* Stripe URL banner */}
      {invoice.stripe_checkout_url && invoice.status !== "paid" && (
        <div className="bg-[#635bff]/10 border border-[#635bff]/20 rounded-xl p-3 md:p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <CreditCard className="h-5 w-5 text-[#635bff] shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-white">{t("paymentLinkReady")}</p>
              <p className="text-xs text-white/40 truncate max-w-[200px] sm:max-w-md">{invoice.stripe_checkout_url}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                navigator.clipboard.writeText(invoice.stripe_checkout_url!)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#635bff] hover:text-[#5046e5] transition-colors"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? t("copied") : t("copyLink")}
            </button>
            <a
              href={invoice.stripe_checkout_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#635bff] hover:text-[#5046e5] transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {t("openLink")}
            </a>
          </div>
        </div>
      )}

      {/* Invoice body */}
      <div
        id="invoice-print"
        className="relative overflow-hidden bg-[#141414] border border-white/[0.06] rounded-2xl shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] print:bg-white print:text-black print:border-gray-200"
      >
        <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10 print:hidden" />

        {/* Dates row */}
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-between px-4 py-4 md:px-8 md:py-5 border-b border-white/[0.05] text-sm">
          <div>
            <span className="text-white/40 print:text-gray-500">{t("issueDate")}: </span>
            <span className="text-white print:text-black font-medium">
              {new Date(invoice.issue_date).toLocaleDateString(locale)}
            </span>
          </div>
          <div>
            <span className="text-white/40 print:text-gray-500">{t("dueDate")}: </span>
            <span className="text-white print:text-black font-medium">
              {new Date(invoice.due_date).toLocaleDateString(locale)}
            </span>
          </div>
        </div>

        {/* Items table */}
        <div className="px-4 py-4 md:px-8 md:py-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.05] print:border-gray-200">
                <th className="text-left pb-3 text-[11px] font-semibold uppercase tracking-wider text-white/35 print:text-gray-500">
                  {t("itemDescription")}
                </th>
                <th className="text-right pb-3 text-[11px] font-semibold uppercase tracking-wider text-white/35 print:text-gray-500 w-20">
                  {t("itemQty")}
                </th>
                <th className="text-right pb-3 text-[11px] font-semibold uppercase tracking-wider text-white/35 print:text-gray-500 w-32">
                  {t("itemUnitPrice")}
                </th>
                <th className="text-right pb-3 text-[11px] font-semibold uppercase tracking-wider text-white/35 print:text-gray-500 w-32">
                  {t("itemAmount")}
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="border-b border-white/[0.04] print:border-gray-100">
                  <td className="py-3.5 text-white print:text-black">{item.description}</td>
                  <td className="py-3.5 text-right text-white/50 print:text-gray-600">
                    {parseFloat(item.quantity)}
                  </td>
                  <td className="py-3.5 text-right text-white/50 print:text-gray-600">
                    {fmt(item.unit_price)}
                  </td>
                  <td className="py-3.5 text-right text-white font-medium print:text-black">
                    {fmt(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="px-4 pb-4 md:px-8 md:pb-6 border-t border-white/[0.05] print:border-gray-200 pt-5 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/50 print:text-gray-500">{t("subtotal")}</span>
            <span className="text-white print:text-black">{fmt(invoice.subtotal)}</span>
          </div>
          {parseFloat(invoice.tax_rate) > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-white/50 print:text-gray-500">
                {t("taxRate")} ({parseFloat(invoice.tax_rate)}%)
              </span>
              <span className="text-white print:text-black">{fmt(invoice.tax_amount)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold border-t border-white/[0.05] print:border-gray-200 pt-3 mt-1">
            <span className="text-white print:text-black">{t("total")}</span>
            <span className="accent-gradient-text print:text-black">{fmt(invoice.total)}</span>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="px-4 pb-4 md:px-8 md:pb-6 border-t border-white/[0.05] print:border-gray-200 pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/35 mb-2">
              {t("formNotes")}
            </p>
            <p className="text-sm text-white/70 print:text-gray-700">{invoice.notes}</p>
          </div>
        )}

        {/* Paid badge */}
        {invoice.paid_at && (
          <div className="px-4 pb-4 md:px-8 md:pb-6 flex justify-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border text-emerald-400 bg-emerald-500/10 border-emerald-500/20 print:bg-green-100 print:text-green-800">
              {t("paidOn")} {new Date(invoice.paid_at).toLocaleDateString(locale)}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
