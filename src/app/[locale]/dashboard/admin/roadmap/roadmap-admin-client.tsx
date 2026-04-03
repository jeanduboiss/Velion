"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { Plus, Trash2, Pencil } from "lucide-react"

import { Badge } from "@/components/ui/badge"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { createRoadmapItem, updateRoadmapItem, deleteRoadmapItem } from "@/lib/actions/roadmap"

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

const STATUS_COLORS: Record<string, string> = {
  planned: "border-zinc-500/30 text-zinc-400",
  in_progress: "border-[#ff7a2e]/30 text-[#ff7a2e]",
  completed: "border-emerald-500/30 text-emerald-400",
  cancelled: "border-red-500/30 text-red-400",
}

function capitalize(s: string): string {
  return s.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")
}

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

  // Form state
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
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="accent-gradient hover:brightness-110">
              <Plus className="h-4 w-4 mr-2" />
              {t("create")}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border-white/[0.05] max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white">
                {editItem ? t("edit") : t("create")}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label className="text-white/60">{t("formProject")}</Label>
                <Select value={form.project_id} onValueChange={(v) => setForm({ ...form, project_id: v })} disabled={!!editItem}>
                  <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={p.id}>{p.project_name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white/60">{t("formTitle")}</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
              </div>
              <div className="space-y-2">
                <Label className="text-white/60">{t("formDescription")}</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/60">{t("formStatus")}</Label>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                    <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="planned">{t("statusPlanned")}</SelectItem>
                      <SelectItem value="in_progress">{t("statusInProgress")}</SelectItem>
                      <SelectItem value="completed">{t("statusCompleted")}</SelectItem>
                      <SelectItem value="cancelled">{t("statusCancelled")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-white/60">{t("formCategory")}</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="feature">{t("categoryFeature")}</SelectItem>
                      <SelectItem value="bugfix">{t("categoryBugfix")}</SelectItem>
                      <SelectItem value="improvement">{t("categoryImprovement")}</SelectItem>
                      <SelectItem value="maintenance">{t("categoryMaintenance")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/60">{t("formStartDate")}</Label>
                  <Input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/60">{t("formEndDate")}</Label>
                  <Input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
                </div>
              </div>
              <Button onClick={handleSubmit} disabled={isPending || !form.title.trim()} className="w-full accent-gradient hover:brightness-110">
                {isPending ? t("saving") : t("save")}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-black/40 backdrop-blur-xl border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <Table>
          <TableHeader>
            <TableRow className="border-white/[0.05] hover:bg-transparent bg-black/20">
              <TableHead className="text-white/35">{t("colTitle")}</TableHead>
              <TableHead className="text-white/35">{t("colProject")}</TableHead>
              <TableHead className="text-white/35">{t("colStatus")}</TableHead>
              <TableHead className="text-white/35">{t("colCategory")}</TableHead>
              <TableHead className="text-white/35">{t("colDates")}</TableHead>
              <TableHead className="text-white/35 w-[80px]" />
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
                <TableRow key={item.id} className="border-white/[0.05]">
                  <TableCell className="text-white font-medium">{item.title}</TableCell>
                  <TableCell className="text-white/50 text-sm">{item.project.project_name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] ${STATUS_COLORS[item.status] ?? ""}`}>
                      {t(`status${capitalize(item.status)}` as Parameters<typeof t>[0])}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-white/50 text-sm">
                    {t(`category${capitalize(item.category)}` as Parameters<typeof t>[0])}
                  </TableCell>
                  <TableCell className="text-white/40 text-xs">
                    {item.start_date ? new Date(item.start_date).toLocaleDateString(locale, { month: "short", day: "2-digit" }) : "—"}{" "}
                    → {item.end_date ? new Date(item.end_date).toLocaleDateString(locale, { month: "short", day: "2-digit" }) : "—"}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(item)} className="h-7 w-7 p-0 text-white/40 hover:text-white">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} disabled={isPending} className="h-7 w-7 p-0 text-white/40 hover:text-red-400">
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
