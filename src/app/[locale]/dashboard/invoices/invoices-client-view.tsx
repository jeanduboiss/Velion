'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import {
  CreditCard, CheckCircle2, Clock, AlertCircle,
  XCircle, FileClock, ChevronDown, FileText,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { CulqiButton } from './culqi-button'

interface InvoiceItem {
  id: string
  description: string
  quantity: number | string
  unit_price: number | string
  amount: number | string
}

interface InvoiceData {
  id: string
  invoice_number: string
  status: string
  issue_date: string
  due_date: string
  total: number | string
  currency: string
  paid_at: string | null
  stripe_checkout_url: string | null
  project: { id: string; project_name: string }
  items?: InvoiceItem[]
}

const STATUS_CONFIG: Record<string, {
  label: string
  dot: string
  text: string
  bg: string
}> = {
  draft: {
    label: 'statusDraft',
    dot: 'bg-white/30',
    text: 'text-white/40',
    bg: 'bg-white/[0.04]',
  },
  sent: {
    label: 'statusSent',
    dot: 'bg-amber-400',
    text: 'text-amber-400',
    bg: 'bg-amber-400/[0.08]',
  },
  paid: {
    label: 'statusPaid',
    dot: 'bg-emerald-400',
    text: 'text-emerald-400',
    bg: 'bg-emerald-400/[0.08]',
  },
  overdue: {
    label: 'statusOverdue',
    dot: 'bg-red-400',
    text: 'text-red-400',
    bg: 'bg-red-400/[0.08]',
  },
  cancelled: {
    label: 'statusCancelled',
    dot: 'bg-white/20',
    text: 'text-white/30',
    bg: 'bg-white/[0.03]',
  },
}

function toNum(v: number | string | null | undefined): number {
  if (v === null || v === undefined) return 0
  const n = typeof v === 'number' ? v : parseFloat(String(v))
  return isNaN(n) ? 0 : n
}

function InvoiceRow({ inv, locale, i }: { inv: InvoiceData; locale: string; i: number }) {
  const [open, setOpen] = useState(false)
  const t = useTranslations('dashboard.invoices')
  const cfg = STATUS_CONFIG[inv.status] ?? STATUS_CONFIG.draft
  const canPay = inv.status !== 'paid' && inv.status !== 'cancelled' && inv.status !== 'draft'
  const totalNum = toNum(inv.total)

  function fmt(v: number | string, currency: string) {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(toNum(v))
  }

  function fmtDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: i * 0.06 }}
      className="relative bg-[#141414] border border-white/[0.05] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"
    >
      {/* Left accent bar */}
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />

      {/* Header row — click to expand */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left px-3 sm:px-5 py-3 sm:py-4 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Number + project */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <p className="text-[12px] sm:text-[13px] font-mono text-white font-medium">{inv.invoice_number}</p>
              <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full ${cfg.bg}`}>
                <span className={`size-1.5 rounded-full shrink-0 ${cfg.dot}`} />
                <span className={`text-[10px] font-semibold ${cfg.text}`}>
                  {t(cfg.label as Parameters<typeof t>[0])}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-white/35 mt-0.5 truncate">{inv.project.project_name}</p>
          </div>

          {/* Dates — desktop only */}
          <div className="hidden lg:flex items-center gap-12 shrink-0">
            <div className="text-right">
              <p className="text-[9px] text-white/20 uppercase tracking-widest mb-0.5">{t('colIssueDate')}</p>
              <p className="text-[12px] text-white/40 tabular-nums">{fmtDate(inv.issue_date)}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-white/20 uppercase tracking-widest mb-0.5">{t('colDueDate')}</p>
              <p className={`text-[12px] tabular-nums ${inv.status === 'overdue' ? 'text-red-400' : 'text-white/40'}`}>
                {fmtDate(inv.due_date)}
              </p>
            </div>
          </div>

          {/* Total */}
          <p className="text-[15px] sm:text-[17px] font-bold text-white tabular-nums shrink-0">
            {fmt(totalNum, inv.currency)}
          </p>

          <ChevronDown
            className={`size-4 text-white/25 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Expandable detail */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.05] px-3 sm:px-5 pb-4 sm:pb-5 pt-3 sm:pt-4 space-y-4">
              {/* Line items table */}
              {inv.items && inv.items.length > 0 && (
                <div className="overflow-x-auto">
                  {(() => {
                    const hasMultiQty = inv.items!.some((item) => toNum(item.quantity) > 1)
                    const cols = hasMultiQty
                      ? 'grid-cols-[1fr_60px_110px_110px]'
                      : 'grid-cols-[1fr_110px]'
                    return (
                      <div className={hasMultiQty ? 'min-w-[400px]' : 'min-w-0'}>
                        {/* Table header */}
                        <div className={`grid ${cols} gap-3 pb-2 mb-1`}>
                          <span className="text-[10px] text-white/25 uppercase tracking-widest">Descripción</span>
                          {hasMultiQty && <span className="text-[10px] text-white/25 uppercase tracking-widest text-center">Qty</span>}
                          {hasMultiQty && <span className="text-[10px] text-white/25 uppercase tracking-widest text-right">Precio unit.</span>}
                          <span className="text-[10px] text-white/25 uppercase tracking-widest text-right">Total</span>
                        </div>

                        {inv.items!.map((item) => (
                          <div
                            key={item.id}
                            className={`grid ${cols} gap-3 py-2.5 border-t border-white/[0.04] items-center`}
                          >
                            <span className="text-[12px] sm:text-[13px] text-white/70 leading-snug">{item.description}</span>
                            {hasMultiQty && <span className="text-[12px] text-white/40 tabular-nums text-center">{toNum(item.quantity)}</span>}
                            {hasMultiQty && <span className="text-[12px] text-white/40 tabular-nums text-right">{fmt(item.unit_price, inv.currency)}</span>}
                            <span className="text-[13px] text-white font-medium tabular-nums text-right">
                              {fmt(item.amount, inv.currency)}
                            </span>
                          </div>
                        ))}

                        {/* Total row */}
                        <div className={`grid ${cols} gap-3 pt-3 mt-1 border-t border-white/[0.06]`}>
                          <span className="text-[12px] text-white/40">Total</span>
                          {hasMultiQty && <span />}
                          {hasMultiQty && <span />}
                          <span className="text-[15px] sm:text-[16px] font-bold text-white tabular-nums text-right">
                            {fmt(totalNum, inv.currency)}
                          </span>
                        </div>
                      </div>
                    )
                  })()}
                </div>
              )}

              {/* Dates — mobile only (shown in expanded view) */}
              <div className="flex gap-6 lg:hidden">
                <div>
                  <p className="text-[9px] text-white/20 uppercase tracking-widest mb-0.5">{t('colIssueDate')}</p>
                  <p className="text-[12px] text-white/40 tabular-nums">{fmtDate(inv.issue_date)}</p>
                </div>
                <div>
                  <p className="text-[9px] text-white/20 uppercase tracking-widest mb-0.5">{t('colDueDate')}</p>
                  <p className={`text-[12px] tabular-nums ${inv.status === 'overdue' ? 'text-red-400' : 'text-white/40'}`}>
                    {fmtDate(inv.due_date)}
                  </p>
                </div>
              </div>

              {/* Action bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-white/25">
                  {inv.paid_at
                    ? `Pagado el ${fmtDate(inv.paid_at)}`
                    : `Vence: ${fmtDate(inv.due_date)}`}
                </p>

                <div className="flex items-center gap-2">
                  {canPay && (
                    <CulqiButton
                      invoiceId={inv.id}
                      invoiceNumber={inv.invoice_number}
                      totalCents={Math.round(totalNum * 100)}
                      currency={inv.currency}
                      projectName={inv.project.project_name}
                    />
                  )}
                  {inv.status === 'paid' && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-400/[0.08]">
                      <CheckCircle2 className="size-3.5 text-emerald-400" />
                      <span className="text-[12px] font-semibold text-emerald-400">{t('statusPaid')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function InvoicesClientView({
  invoices,
  locale,
}: {
  invoices: InvoiceData[]
  locale: string
}) {
  const t = useTranslations('dashboard.invoices')

  if (invoices.length === 0) {
    return (
      <div className="bg-[#141414] border border-white/[0.05] rounded-2xl p-8 sm:p-16 text-center shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <div className="flex flex-col items-center gap-3">
          <div className="bg-white/[0.04] rounded-2xl p-4">
            <FileText className="size-6 text-white/20" />
          </div>
          <p className="text-white/30 text-sm">{t('noInvoices')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {invoices.map((inv, i) => (
        <InvoiceRow key={inv.id} inv={inv} locale={locale} i={i} />
      ))}
    </div>
  )
}
