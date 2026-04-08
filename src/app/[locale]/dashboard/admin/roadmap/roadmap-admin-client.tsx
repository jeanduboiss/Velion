"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { Plus, Trash2, Pencil, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DatePickerInput } from "@/components/ui/date-picker-input"
import { createRoadmapItem, updateRoadmapItem, deleteRoadmapItem } from "@/lib/actions/roadmap"

/* ─── Types ─── */

interface RoadmapAdminItem {
  id: string
  title: string
  description: string | null
  status: string
  category: string
  start_date: string | null
  end_date: string | null
  project: { id: string; project_name: string }
}

interface Project {
  id: string
  project_name: string
}

/* ─── Config ─── */

const selectClass =
  "w-full h-9 px-3 text-sm text-white bg-[#1a1a1a] border border-white/[0.08] rounded-lg outline-none cursor-pointer hover:border-white/[0.15] focus:border-[#ff7a2e]/50 transition-colors"

const inputClass =
  "bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"

const labelClass = "block text-[11px] font-semibold text-white/40 uppercase tracking-wider mb-1.5"

const STATUS_COLORS: Record<string, string> = {
  planned: "text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
  in_progress: "text-[#ff7a2e] bg-[#ff7a2e]/10 border-[#ff7a2e]/20",
  completed: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
}

function capitalize(s: string): string {
  return s.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")
}

/* ─── Component ─── */

export function RoadmapAdminClient({
  items,
  projects,
  locale,
}: {
  items: RoadmapAdminItem[]
  projects: Project[]
  locale: string
}) {
  const t = useTranslations("admin.roadmap")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editItem, setEditItem] = useState<RoadmapAdminItem | null>(null)

  const [form, setForm] = useState({
    project_id: projects[0]?.id ?? "",
    title: "",
    description: "",
    status: "planned",
    category: "feature",
    start_date: "",
    end_date: "",
  })

  function openCreate() {
    setEditItem(null)
    setForm({
      project_id: projects[0]?.id ?? "",
      title: "",
      description: "",
      status: "planned",
      category: "feature",
      start_date: "",
      end_date: "",
    })
    setDialogOpen(true)
  }

  function openEdit(item: RoadmapAdminItem) {
    setEditItem(item)
    setForm({
      project_id: item.project.id,
      title: item.title,
      description: item.description ?? "",
      status: item.status,
      category: item.category,
      start_date: item.start_date?.split("T")[0] ?? "",
      end_date: item.end_date?.split("T")[0] ?? "",
    })
    setDialogOpen(true)
  }

  function handleSubmit() {
    startTransition(async () => {
      if (editItem) {
        await updateRoadmapItem(editItem.id, form)
      } else {
        await createRoadmapItem(form)
      }
      setDialogOpen(false)
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteRoadmapItem(id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-4">
      {/* Create button */}
      <div className="flex justify-end">
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white accent-gradient hover:brightness-110 transition-all"
        >
          <Plus className="h-4 w-4" />
          {t("create")}
        </button>
      </div>

      {/* Table */}
      <div className="bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/[0.05] hover:bg-transparent">
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider">{t("colTitle")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden md:table-cell">{t("colProject")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider">{t("colStatus")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden sm:table-cell">{t("colCategory")}</TableHead>
              <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden lg:table-cell">{t("colDates")}</TableHead>
              <TableHead className="w-[72px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-white/30 py-12">
                  {t("noItems")}
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.id} className="border-white/[0.05] hover:bg-white/[0.02] transition-colors">
                  <TableCell className="px-4 py-3 text-white font-medium text-sm max-w-[200px] truncate">{item.title}</TableCell>
                  <TableCell className="px-4 py-3 text-white/50 text-sm hidden md:table-cell">{item.project.project_name}</TableCell>
                  <TableCell className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${STATUS_COLORS[item.status] ?? ""}`}>
                      {t(`status${capitalize(item.status)}` as Parameters<typeof t>[0])}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-white/50 text-sm hidden sm:table-cell">
                    {t(`category${capitalize(item.category)}` as Parameters<typeof t>[0])}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-white/35 text-xs hidden lg:table-cell whitespace-nowrap">
                    {item.start_date
                      ? new Date(item.start_date).toLocaleDateString(locale, { month: "short", day: "2-digit" })
                      : "—"}{" "}
                    →{" "}
                    {item.end_date
                      ? new Date(item.end_date).toLocaleDateString(locale, { month: "short", day: "2-digit" })
                      : "—"}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEdit(item)}
                        className="h-7 w-7 flex items-center justify-center rounded-md text-white/35 hover:text-white hover:bg-white/[0.06] transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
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

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#141414] border-white/[0.06] max-w-lg shadow-[0_0_50px_10px_rgba(0,0,0,0.8)] p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-white/[0.06]">
            <DialogTitle className="text-base font-title font-bold text-white">
              {editItem ? t("edit") : t("create")}
            </DialogTitle>
          </DialogHeader>

          <div className="px-6 py-5 space-y-4">
            {/* Project */}
            <div>
              <label className={labelClass}>{t("formProject")}</label>
              <select
                value={form.project_id}
                onChange={(e) => setForm({ ...form, project_id: e.target.value })}
                disabled={!!editItem}
                className={`${selectClass} disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div>
              <label className={labelClass}>{t("formTitle")}</label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputClass}
              />
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>{t("formDescription")}</label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Status + Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{t("formStatus")}</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className={selectClass}
                >
                  <option value="planned">{t("statusPlanned")}</option>
                  <option value="in_progress">{t("statusInProgress")}</option>
                  <option value="completed">{t("statusCompleted")}</option>
                  <option value="cancelled">{t("statusCancelled")}</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>{t("formCategory")}</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={selectClass}
                >
                  <option value="feature">{t("categoryFeature")}</option>
                  <option value="bugfix">{t("categoryBugfix")}</option>
                  <option value="improvement">{t("categoryImprovement")}</option>
                  <option value="maintenance">{t("categoryMaintenance")}</option>
                </select>
              </div>
            </div>

            {/* Start + End date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{t("formStartDate")}</label>
                <DatePickerInput
                  value={form.start_date}
                  onChange={(v) => setForm({ ...form, start_date: v })}
                  locale={locale}
                />
              </div>
              <div>
                <label className={labelClass}>{t("formEndDate")}</label>
                <DatePickerInput
                  value={form.end_date}
                  onChange={(v) => setForm({ ...form, end_date: v })}
                  locale={locale}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-6 flex gap-2">
            <button
              onClick={() => setDialogOpen(false)}
              className="flex-1 h-9 rounded-xl text-sm font-medium text-white/40 hover:text-white/70 border border-white/[0.06] hover:bg-white/[0.04] transition-all"
            >
              <X className="h-3.5 w-3.5 inline mr-1.5" />
              {t("cancel")}
            </button>
            <button
              onClick={handleSubmit}
              disabled={isPending || !form.title.trim()}
              className="flex-1 h-9 rounded-xl text-sm font-semibold text-white accent-gradient hover:brightness-110 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              {isPending ? t("saving") : t("save")}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
