"use client"

import { useState, useEffect, useTransition } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { ArrowLeft } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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

const selectClass =
  "w-full h-9 px-3 text-sm text-white bg-[#1a1a1a] border border-white/[0.08] rounded-lg outline-none cursor-pointer hover:border-white/[0.15] focus:border-[#ff7a2e]/50 transition-colors"

const labelClass = "block text-[11px] font-semibold text-white/40 uppercase tracking-wider mb-1.5"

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
        assigned_to_id: isAdmin && assigneeId ? assigneeId : undefined,
      })
      if (result.success && result.ticketId) {
        router.push(`/${locale}/dashboard/tickets/${result.ticketId}`)
      } else {
        setError(result.error || "Unknown error")
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href={`/${locale}/dashboard/tickets`}
          className="inline-flex items-center gap-1 text-sm text-white/40 hover:text-white/60 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("backToTickets")}
        </Link>
        <h1 className="text-xl md:text-2xl font-title font-black tracking-tight text-white">
          {t("newTicket")}
        </h1>
        <p className="text-white/40 mt-1 text-sm">{t("newTicketDescription")}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">

          {/* ── Left: Title + Description ── */}
          <div className="col-span-1 lg:col-span-2 bg-[#141414] border border-white/[0.06] rounded-2xl p-4 md:p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4 relative overflow-hidden">
            <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />

            <div>
              <label className={labelClass}>{t("formTitle")}</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("formTitlePlaceholder")}
                className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/25 focus-visible:ring-[#ff7a2e]/40 focus-visible:border-[#ff7a2e]/40"
                required
              />
            </div>

            <div className="flex-1">
              <label className={labelClass}>{t("formDescription")}</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("formDescriptionPlaceholder")}
                className="bg-[#1a1a1a] border-white/[0.08] text-white min-h-[280px] placeholder:text-white/25 focus-visible:ring-[#ff7a2e]/40 focus-visible:border-[#ff7a2e]/40 resize-none"
              />
              <p className="text-[11px] text-white/25 mt-2">{t("markdownSupported")}</p>
            </div>
          </div>

          {/* ── Right: Metadata + Submit ── */}
          <div className="col-span-1 space-y-4">
            <div className="bg-[#141414] border border-white/[0.06] rounded-2xl p-4 md:p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4 relative overflow-hidden">
              <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />

              {/* Project */}
              <div>
                <label className={labelClass}>{t("formProject")}</label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className={selectClass}
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.project_name}</option>
                  ))}
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className={labelClass}>{t("formPriority")}</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className={selectClass}
                >
                  <option value="low">{t("priorityLow")}</option>
                  <option value="medium">{t("priorityMedium")}</option>
                  <option value="high">{t("priorityHigh")}</option>
                  <option value="urgent">{t("priorityUrgent")}</option>
                </select>
              </div>

              {/* Category */}
              <div>
                <label className={labelClass}>{t("formCategory")}</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={selectClass}
                >
                  {["product", "system", "emails", "planner", "integrations", "files"].map((c) => (
                    <option key={c} value={c}>{t(`category${capitalize(c)}`)}</option>
                  ))}
                </select>
              </div>

              {/* Type */}
              <div>
                <label className={labelClass}>{t("formType")}</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className={selectClass}
                >
                  {["bug", "feature", "improvement", "task", "question"].map((tp) => (
                    <option key={tp} value={tp}>{t(`type${capitalize(tp)}`)}</option>
                  ))}
                </select>
              </div>

              {/* Assignee — admin only */}
              {isAdmin && assignableUsers.length > 0 && (
                <div>
                  <label className={labelClass}>{t("formAssignee")}</label>
                  <select
                    value={assigneeId}
                    onChange={(e) => setAssigneeId(e.target.value)}
                    className={selectClass}
                  >
                    <option value="">{t("unassigned")}</option>
                    {assignableUsers.map((u) => (
                      <option key={u.id} value={u.id}>{u.full_name || u.email}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {error && (
              <p className="text-red-400 text-sm px-1">{error}</p>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button
                type="submit"
                disabled={isPending || !title.trim() || !projectId}
                className="w-full h-9 rounded-xl text-sm font-semibold text-white accent-gradient hover:brightness-110 disabled:opacity-40 disabled:pointer-events-none transition-all"
              >
                {isPending ? t("creating") : t("createTicket")}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="w-full h-9 rounded-xl text-sm font-medium text-white/50 hover:text-white/80 border border-white/[0.06] hover:bg-white/[0.04] transition-all"
              >
                {t("cancel")}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
