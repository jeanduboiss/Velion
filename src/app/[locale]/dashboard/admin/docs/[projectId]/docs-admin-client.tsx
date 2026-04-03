"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Plus, Trash2, Pencil, Eye, EyeOff, FileText, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { createDoc, updateDoc, deleteDoc } from "@/lib/actions/docs"

/* ─── Types ─── */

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

/* ─── Config ─── */

const inputClass =
  "bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"

const labelClass =
  "block text-[11px] font-semibold text-white/40 uppercase tracking-wider mb-1.5"

/* ─── Component ─── */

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

      {/* Doc list */}
      {docs.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.06] rounded-2xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t("noDocs")}</p>
        </div>
      ) : (
        <div className="bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
          {docs.map((doc, i) => (
            <div
              key={doc.id}
              className={`flex items-center justify-between px-3 py-3 md:px-4 hover:bg-white/[0.02] transition-colors ${
                i < docs.length - 1 ? "border-b border-white/[0.05]" : ""
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="h-4 w-4 text-white/30 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{doc.title}</p>
                  <p className="text-xs text-white/35 truncate">/{doc.slug}</p>
                </div>
                {!doc.is_published && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border text-yellow-400 bg-yellow-500/10 border-yellow-500/20 shrink-0">
                    <EyeOff className="h-2.5 w-2.5" />
                    {t("draft")}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 ml-3 shrink-0">
                <button
                  onClick={() => openEdit(doc)}
                  className="h-7 w-7 flex items-center justify-center rounded-md text-white/35 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(doc.id)}
                  disabled={isPending}
                  className="h-7 w-7 flex items-center justify-center rounded-md text-white/35 hover:text-red-400 hover:bg-red-500/[0.08] transition-colors disabled:opacity-40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#141414] border-white/[0.06] max-w-3xl shadow-[0_0_50px_10px_rgba(0,0,0,0.8)] p-0 overflow-hidden max-h-[90vh] flex flex-col">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-white/[0.06] shrink-0">
            <DialogTitle className="text-base font-title font-bold text-white">
              {editDoc ? t("edit") : t("create")}
            </DialogTitle>
          </DialogHeader>

          <div className="px-6 py-5 space-y-4 overflow-y-auto flex-1">
            {/* Title + Slug */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{t("formTitle")}</label>
                <Input
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t("formSlug")}</label>
                <Input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={labelClass} style={{ marginBottom: 0 }}>
                  {t("formContent")}
                </label>
                <button
                  type="button"
                  onClick={() => setPreviewMode(!previewMode)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/35 hover:text-white/70 transition-colors"
                >
                  {previewMode ? (
                    <><Pencil className="h-3 w-3" />{t("editMode")}</>
                  ) : (
                    <><Eye className="h-3 w-3" />{t("previewMode")}</>
                  )}
                </button>
              </div>
              {previewMode ? (
                <div className="bg-[#1a1a1a] border border-white/[0.08] rounded-lg p-4 min-h-[300px] prose prose-invert prose-sm max-w-none prose-headings:font-title prose-a:text-[#ff7a2e] prose-code:text-[#ff7a2e]/80">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {form.content || "*No content*"}
                  </ReactMarkdown>
                </div>
              ) : (
                <Textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className={`${inputClass} min-h-[300px] font-mono text-sm resize-none`}
                  placeholder={t("contentPlaceholder")}
                />
              )}
              <p className="text-[10px] text-white/25 mt-1.5">{t("markdownSupported")}</p>
            </div>

            {/* Published toggle */}
            <div className="flex items-center gap-3">
              <Switch
                checked={form.is_published}
                onCheckedChange={(v) => setForm({ ...form, is_published: v })}
              />
              <span className="text-sm text-white/50">{t("published")}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-6 pt-4 flex gap-2 border-t border-white/[0.06] shrink-0">
            <button
              onClick={() => setDialogOpen(false)}
              className="flex-1 h-9 rounded-xl text-sm font-medium text-white/40 hover:text-white/70 border border-white/[0.06] hover:bg-white/[0.04] transition-all"
            >
              <X className="h-3.5 w-3.5 inline mr-1.5" />
              {t("cancel")}
            </button>
            <button
              onClick={handleSubmit}
              disabled={isPending || !form.title.trim() || !form.slug.trim()}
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
