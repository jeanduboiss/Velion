'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Plus, Trash2, X } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { createInvoice, updateInvoiceStatus, deleteInvoice } from '@/lib/actions/invoices'

interface InvoiceData {
  id: string
  invoice_number: string
  status: string
  issue_date: string
  due_date: string
  subtotal: string | number
  tax_rate: string | number
  tax_amount: string | number
  total: string | number
  currency: string
  notes: string | null
  items: { id: string; description: string; quantity: string | number; unit_price: string | number; amount: string | number }[]
}

const STATUS_COLORS: Record<string, string> = {
  draft: 'border-zinc-500/30 text-zinc-400',
  sent: 'border-[#ff7a2e]/30 text-[#ff7a2e]',
  paid: 'border-emerald-500/30 text-emerald-400',
  overdue: 'border-orange-500/30 text-orange-400',
  cancelled: 'border-red-500/30 text-red-400',
}

export function ProjectInvoicesSection({
  projectId,
  invoices,
}: {
  projectId: string
  invoices: InvoiceData[]
}) {
  const t = useTranslations('admin.manageProjects.invoicesTab')
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [showForm, setShowForm] = useState(false)

  // Form state
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0])
  const [dueDate, setDueDate] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [taxRate, setTaxRate] = useState('0')
  const [notes, setNotes] = useState('')
  const [items, setItems] = useState([{ description: '', quantity: '1', unit_price: '0' }])

  function addItem() {
    setItems([...items, { description: '', quantity: '1', unit_price: '0' }])
  }

  function removeItem(idx: number) {
    setItems(items.filter((_, i) => i !== idx))
  }

  function updateItem(idx: number, field: string, value: string) {
    setItems(items.map((item, i) => (i === idx ? { ...item, [field]: value } : item)))
  }

  const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.unit_price) || 0), 0)
  const taxAmount = subtotal * ((parseFloat(taxRate) || 0) / 100)
  const total = subtotal + taxAmount

  function handleCreate() {
    startTransition(async () => {
      await createInvoice({
        project_id: projectId,
        issue_date: issueDate,
        due_date: dueDate,
        currency,
        tax_rate: parseFloat(taxRate) || 0,
        notes: notes || undefined,
        items: items.map((item) => ({
          description: item.description,
          quantity: parseFloat(item.quantity) || 0,
          unit_price: parseFloat(item.unit_price) || 0,
        })),
      })
      setShowForm(false)
      setItems([{ description: '', quantity: '1', unit_price: '0' }])
      setNotes('')
      setTaxRate('0')
      router.refresh()
    })
  }

  function handleStatusChange(id: string, status: string) {
    startTransition(async () => {
      await updateInvoiceStatus(id, status as 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled')
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteInvoice(id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{t('title')}</h3>
        {!showForm && (
          <Button onClick={() => setShowForm(true)} className="accent-gradient hover:brightness-110">
            <Plus className="h-4 w-4 mr-2" />
            {t('create')}
          </Button>
        )}
      </div>

      {/* Create Form */}
      {showForm && (
        <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4">
          <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-white">{t('create')}</h4>
            <Button variant="ghost" size="sm" onClick={() => setShowForm(false)} className="h-7 w-7 p-0 text-white/40 hover:text-white">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-white/60">{t('issueDate')}</Label>
              <Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/60">{t('dueDate')}</Label>
              <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-white/60">{t('currency')}</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {['USD','EUR','MXN'].map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-2">
            <Label className="text-white/60">{t('itemDescription')}</Label>
            {items.map((item, idx) => (
              <div key={idx} className="grid grid-cols-[1fr_80px_100px_auto] gap-2 items-end">
                <Input
                  value={item.description}
                  onChange={(e) => updateItem(idx, 'description', e.target.value)}
                  placeholder={t('itemDescription')}
                  className="bg-[#1a1a1a] border-white/[0.05] text-white"
                />
                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(idx, 'quantity', e.target.value)}
                  placeholder={t('itemQuantity')}
                  className="bg-[#1a1a1a] border-white/[0.05] text-white"
                />
                <Input
                  type="number"
                  step="0.01"
                  value={item.unit_price}
                  onChange={(e) => updateItem(idx, 'unit_price', e.target.value)}
                  placeholder={t('itemPrice')}
                  className="bg-[#1a1a1a] border-white/[0.05] text-white"
                />
                {items.length > 1 && (
                  <Button variant="ghost" size="sm" onClick={() => removeItem(idx)} className="h-9 w-9 p-0 text-white/40 hover:text-red-400">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={addItem} className="text-white/40 hover:text-white">
              <Plus className="h-3.5 w-3.5 mr-1" />
              {t('addItem')}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-white/60">{t('taxRate')}</Label>
              <Input type="number" step="0.01" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
            </div>
            <div className="space-y-1">
              <p className="text-xs text-white/40">{t('subtotal')}: {currency} {subtotal.toFixed(2)}</p>
              <p className="text-xs text-white/40">{t('taxAmount')}: {currency} {taxAmount.toFixed(2)}</p>
              <p className="text-sm font-semibold text-white">{t('total')}: {currency} {total.toFixed(2)}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-white/60">{t('notes')}</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="bg-[#1a1a1a] border-white/[0.05] text-white resize-none" />
          </div>

          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setShowForm(false)} className="text-white/40 hover:text-white">
              {t('cancel')}
            </Button>
            <Button
              onClick={handleCreate}
              disabled={isPending || !issueDate || !dueDate || items.every((i) => !i.description.trim())}
              className="accent-gradient hover:brightness-110"
            >
              {isPending ? t('saving') : t('save')}
            </Button>
          </div>
        </div>
      )}

      {/* Invoice List */}
      {invoices.length === 0 && !showForm ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t('noInvoices')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {invoices.map((inv) => (
            <div key={inv.id} className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
              <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium text-white">{inv.invoice_number}</p>
                  <Badge variant="outline" className={`text-[10px] ${STATUS_COLORS[inv.status] ?? ''}`}>
                    {inv.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white">{inv.currency} {Number(inv.total).toFixed(2)}</p>
                  <Select value={inv.status} onValueChange={(v) => handleStatusChange(inv.id, v)}>
                    <SelectTrigger className="h-7 w-24 text-xs bg-white/[0.04] border-white/[0.05]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {['draft','sent','paid','overdue','cancelled'].map((s) => (
                        <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(inv.id)} disabled={isPending} className="h-7 w-7 p-0 text-white/40 hover:text-red-400">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-4 mt-2 text-xs text-white/40">
                <span>{new Date(inv.issue_date).toLocaleDateString()}</span>
                <span>{inv.items.length} items</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
