"use client";

import { useState, useEffect, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  ArrowLeft,
  Bug,
  Sparkles,
  Wrench,
  CheckSquare,
  HelpCircle,
  MessageSquare,
  Clock,
  User,
  FolderOpen,
  Calendar,
  ShieldAlert,
  Send,
  Plus,
} from "lucide-react";

import { Textarea } from "@/components/ui/textarea";

import {
  updateTicketStatus,
  updateTicketPriority,
  updateTicketCategory,
  updateTicketType,
  assignTicket,
  addComment,
  addAdminNote,
  getAdminNotes,
} from "@/lib/actions/tickets";
import {
  TICKET_STATUSES,
  TICKET_PRIORITIES,
  TICKET_CATEGORIES,
  TICKET_TYPES,
} from "@/lib/tickets-constants";

/* ─── Utils ─── */

const capitalize = (s: string): string =>
  s
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");

/* ─── Types ─── */

interface Author {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  author: Author;
}

interface TicketDetail {
  id: string;
  number: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  category: string;
  type: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  author: Author;
  assignedTo: Author | null;
  project: { id: string; project_name: string; project_slug: string };
  labels: { label: { id: string; name: string; color: string } }[];
  comments: Comment[];
  _count: { comments: number };
}

interface AdminNote {
  id: string;
  content: string;
  created_at: string | Date;
  author: Author;
}

interface AdminUser {
  id: string;
  full_name: string | null;
  email: string | null;
}

/* ─── Config ─── */

const selectClass =
  "w-full h-9 px-3 text-sm text-white bg-[#1a1a1a] border border-white/[0.08] rounded-lg outline-none cursor-pointer hover:border-white/[0.15] focus:border-[#ff7a2e]/50 transition-colors";

const cardClass =
  "bg-[#141414] border border-white/[0.06] rounded-2xl shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]";

const statusStyle: Record<string, string> = {
  open: "text-emerald-400",
  in_progress: "text-blue-400",
  in_review: "text-violet-400",
  closed: "text-zinc-500",
};

const statusDot: Record<string, string> = {
  open: "bg-emerald-400",
  in_progress: "bg-blue-400",
  in_review: "bg-violet-400",
  closed: "bg-zinc-500",
};

const priorityDot: Record<string, string> = {
  urgent: "bg-red-500",
  high: "bg-orange-500",
  medium: "bg-amber-500",
  low: "bg-teal-500",
};

const priorityText: Record<string, string> = {
  urgent: "text-red-400",
  high: "text-orange-400",
  medium: "text-amber-400",
  low: "text-teal-400",
};

const typeConfig: Record<
  string,
  { icon: typeof Bug; bg: string; color: string }
> = {
  bug: { icon: Bug, bg: "bg-red-500/15", color: "text-red-400" },
  feature: { icon: Sparkles, bg: "bg-yellow-500/15", color: "text-yellow-400" },
  improvement: {
    icon: Wrench,
    bg: "bg-orange-500/15",
    color: "text-orange-400",
  },
  task: { icon: CheckSquare, bg: "bg-zinc-500/15", color: "text-zinc-400" },
  question: {
    icon: HelpCircle,
    bg: "bg-purple-500/15",
    color: "text-purple-400",
  },
};

function formatDate(dateStr: string | Date): string {
  return new Date(dateStr).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getInitial(author: Author): string {
  if (author.full_name) return author.full_name.charAt(0).toUpperCase();
  if (author.email) return author.email.charAt(0).toUpperCase();
  return "?";
}

function getDisplayName(author: Author): string {
  return author.full_name ?? author.email ?? "Unknown";
}

/* ─── Component ─── */

export function TicketDetailAdminClient({
  ticket,
  adminUsers,
  locale,
}: {
  ticket: TicketDetail;
  adminUsers: AdminUser[];
  locale: string;
}) {
  const t = useTranslations("admin.tickets");
  const router = useRouter();

  /* ── Property state ── */
  const [status, setStatus] = useState(ticket.status);
  const [priority, setPriority] = useState(ticket.priority);
  const [category, setCategory] = useState(ticket.category);
  const [type, setType] = useState(ticket.type);
  const [assigneeId, setAssigneeId] = useState(ticket.assignedTo?.id ?? "");

  /* ── Reply state ── */
  const [replyContent, setReplyContent] = useState("");
  const [isPendingReply, startReplyTransition] = useTransition();
  const replyRef = useRef<HTMLTextAreaElement>(null);

  /* ── Admin notes state ── */
  const [adminNotes, setAdminNotes] = useState<AdminNote[]>([]);
  const [noteContent, setNoteContent] = useState("");
  const [isPendingNote, startNoteTransition] = useTransition();
  const noteRef = useRef<HTMLTextAreaElement>(null);

  /* ── Load admin notes on mount ── */
  useEffect(() => {
    getAdminNotes(ticket.id)
      .then(setAdminNotes)
      .catch(() => {
        toast.error("Error al cargar notas internas");
      });
  }, [ticket.id]);

  /* ── Property change handlers ── */
  async function handleStatusChange(value: string) {
    setStatus(value);
    try {
      await updateTicketStatus(ticket.id, value);
      toast.success(t("statusUpdated"));
      router.refresh();
    } catch {
      setStatus(status);
      toast.error("Error al actualizar status");
    }
  }

  async function handlePriorityChange(value: string) {
    setPriority(value);
    try {
      await updateTicketPriority(ticket.id, value);
      toast.success(t("priorityUpdated"));
      router.refresh();
    } catch {
      setPriority(priority);
      toast.error("Error al actualizar prioridad");
    }
  }

  async function handleCategoryChange(value: string) {
    setCategory(value);
    try {
      await updateTicketCategory(ticket.id, value);
      toast.success(t("categoryUpdated"));
      router.refresh();
    } catch {
      setCategory(category);
      toast.error("Error al actualizar categoria");
    }
  }

  async function handleTypeChange(value: string) {
    setType(value);
    try {
      await updateTicketType(ticket.id, value);
      toast.success(t("typeUpdated"));
      router.refresh();
    } catch {
      setType(type);
      toast.error("Error al actualizar tipo");
    }
  }

  async function handleAssigneeChange(value: string) {
    setAssigneeId(value);
    try {
      await assignTicket(ticket.id, value || null);
      toast.success(t("assigneeUpdated"));
      router.refresh();
    } catch {
      setAssigneeId(assigneeId);
      toast.error("Error al asignar ticket");
    }
  }

  /* ── Reply handler ── */
  function handleReply() {
    if (!replyContent.trim()) return;
    startReplyTransition(async () => {
      try {
        await addComment(ticket.id, replyContent.trim());
        setReplyContent("");
        toast.success(t("commentAdded"));
        router.refresh();
      } catch {
        toast.error("Error al enviar respuesta");
      }
    });
  }

  /* ── Admin note handler ── */
  function handleAddNote() {
    if (!noteContent.trim()) return;
    startNoteTransition(async () => {
      try {
        await addAdminNote(ticket.id, noteContent.trim());
        setNoteContent("");
        const updated = await getAdminNotes(ticket.id);
        setAdminNotes(updated);
        toast.success(t("noteAdded"));
      } catch {
        toast.error("Error al agregar nota");
      }
    });
  }

  /* ── Type icon ── */
  const typeInfo = typeConfig[ticket.type] ?? typeConfig.task;
  const TypeIcon = typeInfo.icon;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        href={`/${locale}/dashboard/admin/tickets`}
        className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("backToTickets")}
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${typeInfo.bg}`}>
            <TypeIcon className={`h-5 w-5 ${typeInfo.color}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl md:text-2xl font-title font-black tracking-tight text-white leading-tight">
              <span className="text-white/25 mr-2">#{ticket.number}</span>
              {ticket.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              {/* Status badge */}
              <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                <span className={`h-2 w-2 rounded-full ${statusDot[status]}`} />
                <span className={statusStyle[status]}>
                  {t(`status${capitalize(status)}` as Parameters<typeof t>[0])}
                </span>
              </span>
              {/* Priority badge */}
              <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                <span
                  className={`h-2 w-2 rounded-full ${priorityDot[priority]}`}
                />
                <span className={priorityText[priority]}>
                  {t(
                    `priority${capitalize(priority)}` as Parameters<
                      typeof t
                    >[0],
                  )}
                </span>
              </span>
              {/* Labels */}
              {ticket.labels.map(({ label }) => (
                <span
                  key={label.id}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border"
                  style={{
                    backgroundColor: `${label.color}20`,
                    borderColor: `${label.color}40`,
                    color: label.color,
                  }}
                >
                  {label.name}
                </span>
              ))}
              {/* Author + date */}
              <span className="text-xs text-white/35">
                {getDisplayName(ticket.author)} &middot;{" "}
                {formatDate(ticket.created_at)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid — stretch so both columns are same height */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* ── Left column: single card, flex column ── */}
        <div className="lg:col-span-2 h-full">
          <div className="h-full flex flex-col bg-[#141414] border border-white/[0.06] rounded-2xl shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] overflow-hidden">
            {/* Description */}
            <div className="flex-none px-3 py-3 md:px-5 md:py-4 border-b border-white/[0.05]">
              <p className="text-[11px] font-semibold text-white/35 uppercase tracking-wider mb-2">
                {t("description")}
              </p>
              <div className="text-sm text-white/60 whitespace-pre-wrap leading-relaxed">
                {ticket.description || (
                  <span className=" text-white/25">{t("noDescription")}</span>
                )}
              </div>
            </div>

            {/* Comments header */}
            <div className="flex-none flex items-center gap-2 px-3 py-3 md:px-5 border-b border-white/[0.05]">
              <MessageSquare className="h-3.5 w-3.5 text-white/30" />
              <span className="text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                {t("comments")}
              </span>
              {ticket.comments.length > 0 && (
                <span className="ml-auto text-xs text-white/25">
                  {ticket.comments.length}
                </span>
              )}
            </div>

            {/* Comments thread — scrollable, grows to fill */}
            <div className="flex-1 overflow-y-auto scrollbar-none px-3 py-3 md:px-5 md:py-4 space-y-5 min-h-[120px]">
              {ticket.comments.length === 0 ? (
                <p className="text-sm text-white/25 ">{t("noComments")}</p>
              ) : (
                ticket.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-white/[0.06] border border-white/[0.06] flex items-center justify-center text-xs font-semibold text-white/40">
                      {getInitial(comment.author)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-sm font-medium text-white/80">
                          {getDisplayName(comment.author)}
                        </span>
                        <span className="text-xs text-white/25">
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-white/55 whitespace-pre-wrap leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Reply box — anchored to bottom */}
            <div className="flex-none border-t border-white/[0.05] px-3 py-3 md:px-5 md:py-4 bg-white/[0.01]">
              <Textarea
                ref={replyRef}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder={t("replyPlaceholder")}
                rows={3}
                disabled={isPendingReply}
                className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-white/20 text-sm resize-none focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40"
              />
              <div className="flex justify-end mt-3">
                <button
                  onClick={handleReply}
                  disabled={isPendingReply || !replyContent.trim()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white accent-gradient hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="h-3.5 w-3.5" />
                  {isPendingReply ? t("sending") : t("sendReply")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right column: single card, flex column ── */}
        <div className="h-full">
          <div className="h-full flex flex-col bg-[#141414] border border-white/[0.06] rounded-2xl shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] overflow-hidden">
            {/* Properties — fixed rows */}
            <div className="flex-none">
              <div className="px-3 py-3 md:px-5 border-b border-white/[0.05]">
                <p className="text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                  {t("properties")}
                </p>
              </div>
              <div className="divide-y divide-white/[0.05]">
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40">
                    {t("statusLabel")}
                  </span>
                  <select
                    value={status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="text-xs text-white bg-transparent border-0 outline-none cursor-pointer"
                  >
                    {TICKET_STATUSES.map((s) => (
                      <option key={s} value={s} className="bg-[#1a1a1a]">
                        {t(`status${capitalize(s)}` as Parameters<typeof t>[0])}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40">
                    {t("priorityLabel")}
                  </span>
                  <select
                    value={priority}
                    onChange={(e) => handlePriorityChange(e.target.value)}
                    className="text-xs text-white bg-transparent border-0 outline-none cursor-pointer"
                  >
                    {TICKET_PRIORITIES.map((p) => (
                      <option key={p} value={p} className="bg-[#1a1a1a]">
                        {t(
                          `priority${capitalize(p)}` as Parameters<typeof t>[0],
                        )}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40">
                    {t("categoryLabel")}
                  </span>
                  <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="text-xs text-white bg-transparent border-0 outline-none cursor-pointer"
                  >
                    {TICKET_CATEGORIES.map((c) => (
                      <option key={c} value={c} className="bg-[#1a1a1a]">
                        {t(
                          `category${capitalize(c)}` as Parameters<typeof t>[0],
                        )}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40">
                    {t("typeLabel")}
                  </span>
                  <select
                    value={type}
                    onChange={(e) => handleTypeChange(e.target.value)}
                    className="text-xs text-white bg-transparent border-0 outline-none cursor-pointer"
                  >
                    {TICKET_TYPES.map((tp) => (
                      <option key={tp} value={tp} className="bg-[#1a1a1a]">
                        {t(`type${capitalize(tp)}` as Parameters<typeof t>[0])}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40">
                    {t("assigneeLabel")}
                  </span>
                  <select
                    value={assigneeId}
                    onChange={(e) => handleAssigneeChange(e.target.value)}
                    className="text-xs text-white bg-transparent border-0 outline-none cursor-pointer max-w-[130px] truncate"
                  >
                    <option value="" className="bg-[#1a1a1a]">
                      {t("unassigned")}
                    </option>
                    {adminUsers.map((u) => (
                      <option key={u.id} value={u.id} className="bg-[#1a1a1a]">
                        {u.full_name ?? u.email}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40 flex items-center gap-1.5">
                    <FolderOpen className="h-3 w-3" />
                    {t("project")}
                  </span>
                  <span className="text-xs text-white/60 font-medium truncate max-w-[130px]">
                    {ticket.project.project_name}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40 flex items-center gap-1.5">
                    <User className="h-3 w-3" />
                    {t("author")}
                  </span>
                  <span className="text-xs text-white/60 truncate max-w-[130px]">
                    {getDisplayName(ticket.author)}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40 flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    {t("createdAt")}
                  </span>
                  <span className="text-xs text-white/50">
                    {formatDate(ticket.created_at)}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 md:px-5">
                  <span className="text-xs text-white/40 flex items-center gap-1.5">
                    <MessageSquare className="h-3 w-3" />
                    {t("commentsCount")}
                  </span>
                  <span className="text-xs text-white/50">
                    {ticket.comments.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Admin notes — grows to fill remaining height */}
            <div className="flex-1 flex flex-col min-h-0 border-t border-amber-500/[0.10]">
              <div className="flex-none flex items-center gap-2 px-3 py-3 md:px-5 border-b border-amber-500/[0.08]">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-500/50" />
                <span className="text-[11px] font-semibold text-amber-500/50 uppercase tracking-wider">
                  {t("adminNotes")}
                </span>
              </div>

              {/* Notes list — scrollable */}
              <div className="flex-1 overflow-y-auto scrollbar-none px-3 py-3 md:px-5 space-y-2 min-h-0">
                {adminNotes.length === 0 ? (
                  <p className="text-xs text-white/25 ">{t("noNotes")}</p>
                ) : (
                  adminNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-2.5 rounded-lg bg-amber-500/[0.04] border border-amber-500/10"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span className="text-[11px] font-medium text-amber-400/60">
                          {getDisplayName(note.author)}
                        </span>
                        <span className="text-[10px] text-white/20">
                          {formatDate(note.created_at)}
                        </span>
                      </div>
                      <p className="text-xs text-white/50 whitespace-pre-wrap leading-relaxed">
                        {note.content}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Note input — anchored to bottom */}
              <div className="flex-none px-3 py-3 md:px-5 border-t border-amber-500/[0.08]">
                <Textarea
                  ref={noteRef}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder={t("notePlaceholder")}
                  rows={2}
                  disabled={isPendingNote}
                  className="bg-amber-500/[0.03] border-amber-500/10 text-white placeholder:text-white/20 text-sm resize-none focus-visible:ring-amber-500/20 focus-visible:border-amber-500/30"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddNote}
                    disabled={isPendingNote || !noteContent.trim()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-3 w-3" />
                    {isPendingNote ? t("adding") : t("addNote")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
