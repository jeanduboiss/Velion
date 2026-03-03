"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowLeft, Clock, MessageSquare } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { updateTicketStatus, updateTicketPriority, addComment, assignTicket } from "@/lib/actions/tickets"

interface TicketDetailProps {
  ticket: {
    id: string
    number: number
    title: string
    description: string
    status: string
    priority: string
    created_at: string
    updated_at: string
    closed_at: string | null
    project: { id: string; project_name: string; project_slug: string }
    author: { id: string; full_name: string | null; email: string | null; avatar_url: string | null }
    assignedTo: { id: string; full_name: string | null; email: string | null; avatar_url: string | null } | null
    labels: { label: { id: string; name: string; color: string } }[]
    comments: {
      id: string
      content: string
      created_at: string
      author: { id: string; full_name: string | null; email: string | null; avatar_url: string | null }
    }[]
  }
  allLabels: { id: string; name: string; color: string }[]
  assignableUsers: { id: string; full_name: string | null; email: string | null; avatar_url: string | null }[]
  isAdmin: boolean
  currentUserId: string
  locale: string
}

const STATUS_COLORS: Record<string, string> = {
  open: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  in_progress: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  closed: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
}

const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  urgent: "bg-red-500/10 text-red-400 border-red-500/20",
}

function capitalize(s: string): string {
  return s.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")
}

function getInitials(name: string | null, email: string | null): string {
  if (name) return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
  return email?.charAt(0).toUpperCase() ?? "?"
}

export function TicketDetailClient({
  ticket,
  allLabels,
  assignableUsers,
  isAdmin,
  currentUserId,
  locale,
}: TicketDetailProps) {
  const t = useTranslations("dashboard.tickets")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [commentText, setCommentText] = useState("")

  function handleStatusChange(status: string) {
    startTransition(async () => {
      await updateTicketStatus(ticket.id, status)
      router.refresh()
    })
  }

  function handlePriorityChange(priority: string) {
    startTransition(async () => {
      await updateTicketPriority(ticket.id, priority)
      router.refresh()
    })
  }

  function handleAssigneeChange(userId: string) {
    startTransition(async () => {
      await assignTicket(ticket.id, userId === "unassigned" ? null : userId)
      router.refresh()
    })
  }

  function handleAddComment() {
    if (!commentText.trim()) return
    startTransition(async () => {
      await addComment(ticket.id, commentText)
      setCommentText("")
      router.refresh()
    })
  }

  return (
    <div className="space-y-6">
      {/* Back + Title */}
      <div>
        <Link
          href={`/${locale}/dashboard/tickets`}
          className="inline-flex items-center gap-1 text-sm text-white/40 hover:text-white/60 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("backToTickets")}
        </Link>

        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-white/40 font-mono text-sm">#{ticket.number}</span>
              <Badge variant="outline" className={STATUS_COLORS[ticket.status] ?? ""}>
                {t(`status${capitalize(ticket.status)}` as Parameters<typeof t>[0])}
              </Badge>
              <Badge variant="outline" className={PRIORITY_COLORS[ticket.priority] ?? ""}>
                {t(`priority${capitalize(ticket.priority)}` as Parameters<typeof t>[0])}
              </Badge>
            </div>
            <h1 className="text-2xl font-title font-black tracking-tight text-white">
              {ticket.title}
            </h1>
            <p className="text-white/40 text-sm mt-1">
              {ticket.project.project_name} &middot;{" "}
              {ticket.author.full_name || ticket.author.email} &middot;{" "}
              {new Date(ticket.created_at).toLocaleDateString(locale, {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
        {/* Main content */}
        <div className="space-y-6">
          {/* Description */}
          <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-6">
            <div className="prose prose-invert prose-sm max-w-none prose-p:text-white/70 prose-headings:text-white prose-a:text-[#ff7a2e] prose-code:text-white/80 prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {ticket.description || t("noDescription")}
              </ReactMarkdown>
            </div>
          </div>

          {/* Comments */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              {t("comments")} ({ticket.comments.length})
            </h2>

            {ticket.comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="bg-white/10 text-[10px] text-white/60">
                      {getInitials(comment.author.full_name, comment.author.email)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-white/80 font-medium">
                    {comment.author.full_name || comment.author.email}
                  </span>
                  <span className="text-xs text-white/30 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(comment.created_at).toLocaleDateString(locale, {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="prose prose-invert prose-sm max-w-none prose-p:text-white/70">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {comment.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {/* Add comment */}
            <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-3">
              <Textarea
                placeholder={t("commentPlaceholder")}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="bg-[#10121a] border-white/[0.06] text-white min-h-[100px] placeholder:text-white/30"
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleAddComment}
                  disabled={!commentText.trim() || isPending}
                  className="accent-gradient hover:brightness-110"
                >
                  {isPending ? t("submitting") : t("addComment")}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Admin controls */}
          {isAdmin && (
            <>
              <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-3">
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                  {t("changeStatus")}
                </label>
                <Select value={ticket.status} onValueChange={handleStatusChange} disabled={isPending}>
                  <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">{t("statusOpen")}</SelectItem>
                    <SelectItem value="in_progress">{t("statusInProgress")}</SelectItem>
                    <SelectItem value="closed">{t("statusClosed")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-3">
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                  {t("changePriority")}
                </label>
                <Select value={ticket.priority} onValueChange={handlePriorityChange} disabled={isPending}>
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
              {/* Assignee */}
              <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-3">
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                  {t("assignee")}
                </label>
                <Select
                  value={ticket.assignedTo?.id ?? "unassigned"}
                  onValueChange={handleAssigneeChange}
                  disabled={isPending}
                >
                  <SelectTrigger className="bg-[#10121a] border-white/[0.06]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">{t("unassigned")}</SelectItem>
                    {assignableUsers.map((u) => (
                      <SelectItem key={u.id} value={u.id}>
                        {u.full_name || u.email}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {/* Assignee display for non-admin */}
          {!isAdmin && ticket.assignedTo && (
            <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-2">
              <label className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                {t("assignee")}
              </label>
              <div className="flex items-center gap-2">
                <Avatar className="h-5 w-5">
                  <AvatarFallback className="bg-white/10 text-[9px] text-white/60">
                    {getInitials(ticket.assignedTo.full_name, ticket.assignedTo.email)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-white/60">
                  {ticket.assignedTo.full_name || ticket.assignedTo.email}
                </span>
              </div>
            </div>
          )}

          {/* Labels */}
          <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-3">
            <label className="text-xs text-white/40 uppercase tracking-wider font-semibold">
              {t("labels")}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ticket.labels.length === 0 ? (
                <span className="text-xs text-white/30">{t("noLabels")}</span>
              ) : (
                ticket.labels.map(({ label }) => (
                  <span
                    key={label.id}
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border"
                    style={{
                      backgroundColor: `${label.color}15`,
                      color: label.color,
                      borderColor: `${label.color}30`,
                    }}
                  >
                    {label.name}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Info */}
          {ticket.closed_at && (
            <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-4 space-y-1">
              <label className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                {t("closedAt")}
              </label>
              <p className="text-sm text-white/60">
                {new Date(ticket.closed_at).toLocaleDateString(locale, {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
