"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createInvoice } from "@/lib/actions/invoices"
import { toast } from "sonner"

interface Project {
  id: string
  project_name: string
}

interface LineItem {
  id: string
  description: string
  quantity: number
  unit_price: number
}

export function InvoiceFormClient({
  projects,
  locale,
}: {
  projects: Project[]
  locale: string
}) {
  const t = useTranslations("admin.invoices")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [projectId, setProjectId] = useState(projects[0]?.id ?? "")
  const [issueDate, setIssueDate] = useState(
    new Date().toISOString().split("T")[0]
  )
  const [dueDate, setDueDate] = useState("")
  const [currency, setCurrency] = useState("USD")
  const [taxRate, setTaxRate] = useState(0)
  const [notes, setNotes] = useState("")
  const [items, setItems] = useState<LineItem[]>([
    { id: crypto.randomUUID(), description: "", quantity: 1, unit_price: 0 },
  ])

  function addItem() {
    setItems([...items, { id: crypto.randomUUID(), description: "", quantity: 1, unit_price: 0 }])
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index))
  }

  function updateItem(index: number, field: "description" | "quantity" | "unit_price", value: string) {
    const updated = [...items]
    if (field === "description") {
      updated[index].description = value
    } else {
      updated[index][field] = parseFloat(value) || 0
    }
    setItems(updated)
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unit_price,
    0
  )
  const taxAmount = subtotal * (taxRate / 100)
  const total = subtotal + taxAmount

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(amount)
  }

  function handleSubmit() {
    startTransition(async () => {
      try {
        await createInvoice({
          project_id: projectId,
          issue_date: issueDate,
          due_date: dueDate,
          currency,
          tax_rate: taxRate,
          notes,
          items: items.filter((i) => i.description.trim()),
        })
        router.push(`/${locale}/dashboard/admin/invoices`)
        router.refresh()
      } catch (err) {
        console.error('[createInvoice]', err)
        toast.error(t('createFailed'))
      }
    })
  }

  const canSubmit =
    projectId &&
    issueDate &&
    dueDate &&
    items.some((i) => i.description.trim() && i.unit_price > 0)

  return (
    <div className="max-w-3xl space-y-6">
      {/* Project & dates */}
      <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl px-3 py-3 md:p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4">
        <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <div className="space-y-2">
          <Label className="text-white/60">{t("formProject")}</Label>
          <Select value={projectId} onValueChange={setProjectId}>
            <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.project_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-2">
            <Label className="text-white/60">{t("formIssueDate")}</Label>
            <Input
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="bg-[#1a1a1a] border-white/[0.05] text-white"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60">{t("formDueDate")}</Label>
            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-[#1a1a1a] border-white/[0.05] text-white"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60">{t("formCurrency")}</Label>
            <Select value={currency} onValueChange={setCurrency}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
                <SelectItem value="MXN">MXN</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Line items */}
      <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl px-3 py-3 md:p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4">
        <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider">
            {t("lineItems")}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={addItem}
            className="accent-gradient-text hover:text-[#ffaa33]/80 h-7"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            {t("addItem")}
          </Button>
        </div>

        <div className="space-y-2">
          <div className="overflow-x-auto -mx-1 px-1">
          {/* Header */}
          <div className="grid grid-cols-[1fr_80px_100px_100px_32px] gap-2 text-[10px] text-white/40 uppercase tracking-wider px-1 min-w-[480px]">
            <span>{t("itemDescription")}</span>
            <span>{t("itemQty")}</span>
            <span>{t("itemUnitPrice")}</span>
            <span>{t("itemAmount")}</span>
            <span />
          </div>

          {items.map((item, idx) => (
            <div
              key={item.id}
              className="grid grid-cols-[1fr_80px_100px_100px_32px] gap-2 items-center min-w-[480px]"
            >
              <Input
                value={item.description}
                onChange={(e) => updateItem(idx, "description", e.target.value)}
                placeholder={t("itemDescPlaceholder")}
                className="bg-[#1a1a1a] border-white/[0.05] text-white text-sm h-9"
              />
              <Input
                type="number"
                value={item.quantity}
                onChange={(e) => updateItem(idx, "quantity", e.target.value)}
                min={1}
                step={1}
                className="bg-[#1a1a1a] border-white/[0.05] text-white text-sm h-9"
              />
              <Input
                type="number"
                value={item.unit_price}
                onChange={(e) => updateItem(idx, "unit_price", e.target.value)}
                min={0}
                step={0.01}
                className="bg-[#1a1a1a] border-white/[0.05] text-white text-sm h-9"
              />
              <div className="text-sm text-white/60 text-right pr-1">
                {formatCurrency(item.quantity * item.unit_price)}
              </div>
              {items.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(idx)}
                  className="h-7 w-7 p-0 text-white/30 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          ))}
          </div>
        </div>

        {/* Totals */}
        <div className="border-t border-white/[0.05] pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/35">{t("subtotal")}</span>
            <span className="text-white">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="text-white/35">{t("taxRate")}</span>
              <Input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                min={0}
                max={100}
                step={0.5}
                className="w-20 bg-[#1a1a1a] border-white/[0.05] text-white text-sm h-7"
              />
              <span className="text-white/30">%</span>
            </div>
            <span className="text-white">{formatCurrency(taxAmount)}</span>
          </div>
          <div className="flex justify-between text-base font-bold border-t border-white/[0.05] pt-2">
            <span className="text-white">{t("total")}</span>
            <span className="accent-gradient-text">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-[#141414] border border-white/[0.05] rounded-xl px-3 py-3 md:p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-2">
        <Label className="text-white/60">{t("formNotes")}</Label>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t("notesPlaceholder")}
          className="bg-[#1a1a1a] border-white/[0.05] text-white"
        />
      </div>

      <Button
        onClick={handleSubmit}
        disabled={isPending || !canSubmit}
        className="w-full accent-gradient hover:brightness-110"
      >
        {isPending ? t("saving") : t("createInvoice")}
      </Button>
    </div>
  )
}
