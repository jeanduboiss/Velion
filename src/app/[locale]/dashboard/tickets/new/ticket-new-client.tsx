"use client"

import { useState, useEffect, useTransition } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { ArrowLeft } from "lucide-react"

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
import { createTicket, getAssignableUsers } from "@/lib/actions/tickets"

function capitalize(s: string): string {
  return s
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("")
}

interface AssignableUser {
  id: string
  full_name: string | null
  email: string | null
  avatar_url: string | null
}

interface TicketNewClientProps {
  projects: { id: string; project_name: string; project_slug: string }[]
  locale: string
  isAdmin: boolean
}

export function TicketNewClient({ projects, locale, isAdmin }: TicketNewClientProps) {
  const t = useTranslations("dashboard.tickets")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState("")

  const [projectId, setProjectId] = useState(projects[0]?.id ?? "")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("medium")
  const [category, setCategory] = useState("product")
  const [type, setType] = useState("bug")
  const [assigneeId, setAssigneeId] = useState("")
  const [assignableUsers, setAssignableUsers] = useState<AssignableUser[]>([])

  useEffect(() => {
    if (!isAdmin || !projectId) return
    getAssignableUsers(projectId).then(setAssignableUsers)
  }, [projectId, isAdmin])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!projectId || !title.trim()) return

    startTransition(async () => {
      const result = await createTicket({
        project_id: projectId,
        title: title.trim(),
        description: description.trim(),
        priority,
        category,
        type,
        assigned_to_id: assigneeId || undefined,
      })

      if (result.success && result.ticketId) {
        router.push(`/${locale}/dashboard/tickets/${result.ticketId}`)
      } else {
        setError(result.error || "Unknown error")
      }
    })
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <Link
          href={`/${locale}/dashboard/tickets`}
          className="inline-flex items-center gap-1 text-sm text-white/40 hover:text-white/60 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("backToTickets")}
        </Link>
        <h1 className="text-2xl font-title font-black tracking-tight text-white">
          {t("newTicket")}
        </h1>
        <p className="text-white/40 mt-1 text-sm">{t("newTicketDescription")}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-6 space-y-5">
          {/* Project */}
          <div className="space-y-2">
            <Label className="text-white/60">{t("formProject")}</Label>
            <Select value={projectId} onValueChange={setProjectId}>
              <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                <SelectValue placeholder={t("selectProject")} />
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

          {/* Title */}
          <div className="space-y-2">
            <Label className="text-white/60">{t("formTitle")}</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("formTitlePlaceholder")}
              className="bg-[#10121a] border-white/[0.06] text-white placeholder:text-white/30"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="text-white/60">{t("formDescription")}</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("formDescriptionPlaceholder")}
              className="bg-[#10121a] border-white/[0.06] text-white min-h-[200px] placeholder:text-white/30"
            />
            <p className="text-xs text-white/30">{t("markdownSupported")}</p>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label className="text-white/60">{t("formPriority")}</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">{t("priorityLow")}</SelectItem>
                <SelectItem value="medium">{t("priorityMedium")}</SelectItem>
                <SelectItem value="high">{t("priorityHigh")}</SelectItem>
                <SelectItem value="urgent">{t("priorityUrgent")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label className="text-white/60">{t("formCategory")}</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["product", "system", "emails", "planner", "integrations", "files"].map((c) => (
                  <SelectItem key={c} value={c}>
                    {t(`category${capitalize(c)}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Type */}
          <div className="space-y-2">
            <Label className="text-white/60">{t("formType")}</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["bug", "feature", "improvement", "task", "question"].map((tp) => (
                  <SelectItem key={tp} value={tp}>
                    {t(`type${capitalize(tp)}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Assignee (admin only) */}
          {isAdmin && assignableUsers.length > 0 && (
            <div className="space-y-2">
              <Label className="text-white/60">{t("formAssignee")}</Label>
              <Select value={assigneeId} onValueChange={setAssigneeId}>
                <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                  <SelectValue placeholder={t("selectAssignee")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">{t("unassigned")}</SelectItem>
                  {assignableUsers.map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.full_name || u.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            className="border-white/[0.06]"
          >
            {t("cancel")}
          </Button>
          <Button
            type="submit"
            disabled={isPending || !title.trim() || !projectId}
            className="accent-gradient hover:brightness-110"
          >
            {isPending ? t("creating") : t("createTicket")}
          </Button>
        </div>
      </form>
    </div>
  )
}
