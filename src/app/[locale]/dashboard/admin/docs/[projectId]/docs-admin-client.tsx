"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Plus, Trash2, Pencil, Eye, EyeOff, FileText } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { createDoc, updateDoc, deleteDoc } from "@/lib/actions/docs"

interface DocItem {
  id: string
  title: string
  slug: string
  content: string
  parent_id: string | null
  is_published: boolean
  sort_order: number
  created_at: string
}

export function DocsAdminClient({
  docs,
  projectId,
  locale,
}: {
  docs: DocItem[]
  projectId: string
  locale: string
}) {
  const t = useTranslations("admin.docs")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editDoc, setEditDoc] = useState<DocItem | null>(null)
  const [previewMode, setPreviewMode] = useState(false)

  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    is_published: true,
  })

  function openCreate() {
    setEditDoc(null)
    setForm({ title: "", slug: "", content: "", is_published: true })
    setPreviewMode(false)
    setDialogOpen(true)
  }

  function openEdit(doc: DocItem) {
    setEditDoc(doc)
    setForm({
      title: doc.title,
      slug: doc.slug,
      content: doc.content,
      is_published: doc.is_published,
    })
    setPreviewMode(false)
    setDialogOpen(true)
  }

  function slugify(text: string): string {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  }

  function handleTitleChange(title: string) {
    setForm((prev) => ({
      ...prev,
      title,
      ...(!editDoc ? { slug: slugify(title) } : {}),
    }))
  }

  function handleSubmit() {
    startTransition(async () => {
      if (editDoc) {
        await updateDoc(editDoc.id, form)
      } else {
        await createDoc({ ...form, project_id: projectId })
      }
      setDialogOpen(false)
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteDoc(id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openCreate}
              className="accent-gradient hover:brightness-110"
            >
              <Plus className="h-4 w-4 mr-2" />
              {t("create")}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border-white/[0.05] max-w-3xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">
                {editDoc ? t("edit") : t("create")}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/60">{t("formTitle")}</Label>
                  <Input
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="bg-[#1a1a1a] border-white/[0.05] text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/60">{t("formSlug")}</Label>
                  <Input
                    value={form.slug}
                    onChange={(e) =>
                      setForm({ ...form, slug: slugify(e.target.value) })
                    }
                    className="bg-[#1a1a1a] border-white/[0.05] text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-white/60">{t("formContent")}</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    type="button"
                    onClick={() => setPreviewMode(!previewMode)}
                    className="text-white/40 hover:text-white h-7 px-2"
                  >
                    {previewMode ? (
                      <>
                        <Pencil className="h-3.5 w-3.5 mr-1" />
                        {t("editMode")}
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 mr-1" />
                        {t("previewMode")}
                      </>
                    )}
                  </Button>
                </div>
                {previewMode ? (
                  <div className="bg-[#1a1a1a] border border-white/[0.05] rounded-md p-4 min-h-[300px] prose prose-invert prose-sm max-w-none prose-headings:font-title prose-a:text-[#ff7a2e] prose-code:text-[#ff7a2e]/80">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {form.content || "*No content*"}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <Textarea
                    value={form.content}
                    onChange={(e) =>
                      setForm({ ...form, content: e.target.value })
                    }
                    className="bg-[#1a1a1a] border-white/[0.05] text-white min-h-[300px] font-mono text-sm"
                    placeholder={t("contentPlaceholder")}
                  />
                )}
                <p className="text-[10px] text-white/30">
                  {t("markdownSupported")}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Switch
                  checked={form.is_published}
                  onCheckedChange={(v) =>
                    setForm({ ...form, is_published: v })
                  }
                />
                <Label className="text-white/60">{t("published")}</Label>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isPending || !form.title.trim() || !form.slug.trim()}
                className="w-full accent-gradient hover:brightness-110"
              >
                {isPending ? t("saving") : t("save")}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {docs.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t("noDocs")}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="relative overflow-hidden flex items-center justify-between rounded-xl border border-white/[0.05] bg-[#141414] p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-white/30" />
                <div>
                  <p className="text-sm font-medium text-white">{doc.title}</p>
                  <p className="text-xs text-white/40">/{doc.slug}</p>
                </div>
                {!doc.is_published && (
                  <Badge
                    variant="outline"
                    className="text-[9px] border-yellow-500/30 text-yellow-400"
                  >
                    <EyeOff className="h-2.5 w-2.5 mr-1" />
                    {t("draft")}
                  </Badge>
                )}
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEdit(doc)}
                  className="h-7 w-7 p-0 text-white/40 hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(doc.id)}
                  disabled={isPending}
                  className="h-7 w-7 p-0 text-white/40 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
