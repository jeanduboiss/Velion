"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  MessageSquare,
  Bug,
  Sparkles,
  Wrench,
  CheckSquare,
  HelpCircle,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { TICKET_STATUSES, TICKET_PRIORITIES } from "@/lib/tickets-constants";

/* ─── Types ─── */

interface AdminTicket {
  id: string;
  number: number;
  title: string;
  status: string;
  priority: string;
  category: string;
  type: string;
  description: string;
  created_at: string;
  project: { id: string; project_name: string; project_slug: string };
  author: {
    id: string;
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
  };
  assignedTo: {
    id: string;
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
  } | null;
  labels: { label: { id: string; name: string; color: string } }[];
  _count: { comments: number };
}

interface AdminUser {
  id: string;
  full_name: string | null;
  email: string | null;
}

/* ─── Config ─── */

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

function capitalize(s: string): string {
  return s
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
}

/* ─── Component ─── */

export function TicketsAdminClient({
  tickets,
  locale,
}: {
  tickets: AdminTicket[];
  locale: string;
}) {
  const t = useTranslations("admin.tickets");
  const router = useRouter();

  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const filtered = tickets.filter((ticket) => {
    if (statusFilter !== "all" && ticket.status !== statusFilter) return false;
    if (priorityFilter !== "all" && ticket.priority !== priorityFilter)
      return false;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* ── Filters ── */}
      <div className="flex flex-wrap gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-9 px-3 text-sm text-white bg-[#1a1a1a] border border-white/[0.08] rounded-lg outline-none cursor-pointer hover:border-white/[0.15] focus:border-[#ff7a2e]/50 transition-colors"
        >
          <option value="all">{t("allStatuses")}</option>
          {TICKET_STATUSES.map((s) => (
            <option key={s} value={s}>
              {t(`status${capitalize(s)}` as Parameters<typeof t>[0])}
            </option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="h-9 px-3 text-sm text-white bg-[#1a1a1a] border border-white/[0.08] rounded-lg outline-none cursor-pointer hover:border-white/[0.15] focus:border-[#ff7a2e]/50 transition-colors"
        >
          <option value="all">{t("allPriorities")}</option>
          {TICKET_PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {t(`priority${capitalize(p)}` as Parameters<typeof t>[0])}
            </option>
          ))}
        </select>
      </div>

      {/* ── Table ── */}
      <div className="bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/[0.05] hover:bg-transparent">
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider w-[72px]">
                  #
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider">
                  {t("colTitle")}
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden md:table-cell">
                  {t("colProject")}
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden lg:table-cell">
                  {t("colAuthor")}
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider">
                  {t("colStatus")}
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden sm:table-cell">
                  {t("colPriority")}
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden lg:table-cell">
                  {t("colAssignee")}
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 w-[50px]">
                  <MessageSquare className="h-3.5 w-3.5" />
                </TableHead>
                <TableHead className="text-white/35 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider hidden md:table-cell">
                  {t("colDate")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center text-white/30 py-12"
                  >
                    {t("noTickets")}
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((ticket) => {
                  const tc = typeConfig[ticket.type] ?? typeConfig.task;
                  const TypeIcon = tc.icon;
                  return (
                    <TableRow
                      key={ticket.id}
                      className="border-white/[0.05] hover:bg-white/[0.02] cursor-pointer transition-colors"
                      onClick={() =>
                        router.push(
                          `/${locale}/dashboard/admin/tickets/${ticket.id}`,
                        )
                      }
                    >
                      {/* # */}
                      <TableCell className="px-4 py-3 font-mono text-xs text-white/35">
                        #{String(ticket.number).padStart(6, "0")}
                      </TableCell>

                      {/* Title + type icon */}
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${tc.bg}`}
                          >
                            <TypeIcon className={`w-3 h-3 ${tc.color}`} />
                          </div>
                          <span className="text-white text-sm font-medium leading-tight line-clamp-1">
                            {ticket.title}
                          </span>
                        </div>
                      </TableCell>

                      {/* Project */}
                      <TableCell className="px-4 py-3 hidden md:table-cell text-white/50 text-sm">
                        {ticket.project.project_name}
                      </TableCell>

                      {/* Author */}
                      <TableCell className="px-4 py-3 hidden lg:table-cell text-white/50 text-sm">
                        <span className="truncate block max-w-[120px]">
                          {ticket.author.full_name ||
                            ticket.author.email ||
                            "—"}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${statusStyle[ticket.status] ?? "text-white/50"}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusDot[ticket.status] ?? "bg-zinc-500"}`}
                          />
                          <span className="hidden sm:inline">
                            {t(
                              `status${capitalize(ticket.status)}` as Parameters<
                                typeof t
                              >[0],
                            )}
                          </span>
                        </span>
                      </TableCell>

                      {/* Priority */}
                      <TableCell className="px-4 py-3 hidden sm:table-cell">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${priorityText[ticket.priority] ?? "text-white/50"}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${priorityDot[ticket.priority] ?? "bg-zinc-500"}`}
                          />
                          {t(
                            `priority${capitalize(ticket.priority)}` as Parameters<
                              typeof t
                            >[0],
                          )}
                        </span>
                      </TableCell>

                      {/* Assignee */}
                      <TableCell className="px-4 py-3 hidden lg:table-cell text-white/40 text-xs">
                        {ticket.assignedTo ? (
                          ticket.assignedTo.full_name ||
                          ticket.assignedTo.email ||
                          "—"
                        ) : (
                          <span className="">{t("unassigned")}</span>
                        )}
                      </TableCell>

                      {/* Comments */}
                      <TableCell className="px-4 py-3 text-white/40 text-xs text-center">
                        {ticket._count.comments > 0
                          ? ticket._count.comments
                          : "—"}
                      </TableCell>

                      {/* Date */}
                      <TableCell className="px-4 py-3 hidden md:table-cell text-white/35 text-xs whitespace-nowrap">
                        {new Date(ticket.created_at).toLocaleDateString(
                          "es-ES",
                          { day: "2-digit", month: "short" },
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
