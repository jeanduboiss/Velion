"use client"

import { useState, useTransition } from "react"
import DOMPurify from "dompurify"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2, Eye } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import {
  createTemplate,
  updateTemplate,
  deleteTemplate,
} from "@/lib/actions/email"

interface TemplateData {
  id: string
  name: string
  subject: string
  body_html: string
  created_at: string
  updated_at: string
  _count: { campaigns: number }
}

export function TemplatesClient({
  templates,
  locale,
}: {
  templates: TemplateData[]
  locale: string
}) {
  const t = useTranslations("admin.email")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<TemplateData | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const [name, setName] = useState("")
  const [subject, setSubject] = useState("")
  const [bodyHtml, setBodyHtml] = useState("")

  function resetForm() {
    setName("")
    setSubject("")
    setBodyHtml("")
    setEditing(null)
  }

  function startEdit(tmpl: TemplateData) {
    setEditing(tmpl)
    setName(tmpl.name)
    setSubject(tmpl.subject)
    setBodyHtml(tmpl.body_html)
    setOpen(true)
  }

  function handleSave() {
    startTransition(async () => {
      if (editing) {
        await updateTemplate(editing.id, {
          name,
          subject,
          body_html: bodyHtml,
        })
      } else {
        await createTemplate({ name, subject, body_html: bodyHtml })
      }
      setOpen(false)
      resetForm()
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteTemplate(id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href={`/${locale}/dashboard/admin/email`}
            className="text-white/40 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-xl md:text-2xl font-title font-black tracking-tight text-white">
              {t("templates")}
            </h1>
            <p className="text-white/40 text-sm">{t("templatesDescription")}</p>
          </div>
        </div>
        <Dialog
          open={open}
          onOpenChange={(v) => {
            setOpen(v)
            if (!v) resetForm()
          }}
        >
          <DialogTrigger asChild>
            <Button className="accent-gradient hover:brightness-110 text-white">
              <Plus className="h-4 w-4 mr-2" />
              {t("newTemplate")}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border-white/[0.05] max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">
                {editing ? t("editTemplate") : t("newTemplate")}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="text-white/60 text-xs">{t("templateName")}</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1"
                  placeholder="Welcome email"
                />
              </div>
              <div>
                <Label className="text-white/60 text-xs">{t("templateSubject")}</Label>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1"
                  placeholder="Welcome to Velion"
                />
              </div>
              <div>
                <Label className="text-white/60 text-xs">
                  {t("templateBody")} (HTML)
                </Label>
                <Textarea
                  value={bodyHtml}
                  onChange={(e) => setBodyHtml(e.target.value)}
                  className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1 font-mono text-xs min-h-[200px]"
                  placeholder="<h1>Hello!</h1><p>Welcome to our platform.</p>"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setOpen(false)
                    resetForm()
                  }}
                  className="text-white/40"
                >
                  {t("cancel")}
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isPending || !name || !subject || !bodyHtml}
                  className="accent-gradient hover:brightness-110 text-white"
                >
                  {isPending ? "..." : t("save")}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Preview dialog */}
      <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
        <DialogContent className="bg-white max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Preview</DialogTitle>
          </DialogHeader>
          <div
            className="mt-4"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(preview ?? "") }}
          />
        </DialogContent>
      </Dialog>

      {/* Table */}
      {templates.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t("noTemplates")}</p>
        </div>
      ) : (
        <div className="bg-black/40 backdrop-blur-xl border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
          <Table>
            <TableHeader>
              <TableRow className="border-white/[0.05] hover:bg-transparent bg-black/20">
                <TableHead className="text-white/35">{t("templateName")}</TableHead>
                <TableHead className="hidden sm:table-cell text-white/35">{t("templateSubject")}</TableHead>
                <TableHead className="hidden sm:table-cell text-white/35">{t("colCampaigns")}</TableHead>
                <TableHead className="text-white/35 text-right">
                  {t("colActions")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {templates.map((tmpl) => (
                <TableRow key={tmpl.id} className="border-white/[0.05]">
                  <TableCell className="text-white font-medium">
                    {tmpl.name}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-white/40 text-sm">
                    {tmpl.subject}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant="outline"
                      className="border-white/[0.05] text-white/50 text-[10px]"
                    >
                      {tmpl._count.campaigns}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-white/30 hover:text-white"
                        onClick={() => setPreview(tmpl.body_html)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-white/30 hover:text-white"
                        onClick={() => startEdit(tmpl)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-white/30 hover:text-red-400"
                        onClick={() => handleDelete(tmpl.id)}
                        disabled={isPending}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
