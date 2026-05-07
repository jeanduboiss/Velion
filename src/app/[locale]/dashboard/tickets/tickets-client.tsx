"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useQueryState, parseAsInteger, parseAsString } from "nuqs";
import { toast } from "sonner";
import Link from "next/link";
import {
  Bug,
  CheckSquare,
  HelpCircle,
  Sparkles,
  Wrench,
  Filter,
  Plus,
  Download,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  X,
  Search,
} from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import {
  updateTicketStatus,
  updateTicketPriority,
  updateTicketCategory,
  updateTicketType,
  assignTicket,
  updateTicketDetails,
  deleteTicket,
  deleteTickets,
  bulkUpdateStatus,
  bulkUpdatePriority,
  bulkAssign,
  addAdminNote,
  getAdminNotes,
  getTicketsForExport,
} from "@/lib/actions/tickets";
import {
  TICKET_STATUSES,
  TICKET_PRIORITIES,
  TICKET_CATEGORIES,
  TICKET_TYPES,
} from "@/lib/tickets-constants";

/* ─── Types ─── */

interface TicketAuthor {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
}

interface TicketData {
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
  author: TicketAuthor;
  assignedTo: TicketAuthor | null;
  labels: { label: { id: string; name: string; color: string } }[];
  _count: { comments: number };
  project?: { id: string; project_name: string; project_slug: string };
}

interface AdminNote {
  id: string;
  content: string;
  created_at: string | Date;
  author: {
    id: string;
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
  };
}

interface TicketsClientProps {
  tickets: TicketData[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  projects: { id: string; project_name: string; project_slug: string }[];
  assignableUsers: {
    id: string;
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
  }[];
  locale: string;
  isAdmin: boolean;
  currentUserId: string;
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

/* ─── Helpers ─── */

function capitalize(s: string): string {
  return s
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
}

function formatDate(dateStr: string | Date, locale: string): string {
  return new Date(dateStr).toLocaleDateString(
    locale === "es" ? "es-ES" : "en-US",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  );
}

/* ─── FilterChip ─── */

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] border border-white/[0.08] px-2.5 py-1 text-[11px] text-white/60">
      {label}
      <button
        onClick={onRemove}
        className="ml-0.5 hover:text-white/80 transition-colors"
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

/* ─── SortableHeader ─── */

function SortableHeader({
  field,
  label,
  sort,
  dir,
  onSort,
  className,
}: {
  field: string;
  label: string;
  sort: string;
  dir: string;
  onSort: (field: string, dir: string) => void;
  className?: string;
}) {
  const isActive = sort === field;
  const nextDir = isActive && dir === "asc" ? "desc" : "asc";
  return (
    <TableHead
      className={`cursor-pointer select-none group px-4 py-3 text-[11px] font-semibold text-white/35 uppercase tracking-wider ${className ?? ""}`}
      onClick={() => onSort(field, nextDir)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {isActive ? (
          dir === "asc" ? (
            <ArrowUp className="w-3 h-3" />
          ) : (
            <ArrowDown className="w-3 h-3" />
          )
        ) : (
          <ArrowUpDown className="w-3 h-3 opacity-0 group-hover:opacity-40 transition-opacity" />
        )}
      </span>
    </TableHead>
  );
}

/* ─── Main Component ─── */

export function TicketsClient({
  tickets,
  total,
  page: serverPage,
  pageSize: serverPageSize,
  totalPages: serverTotalPages,
  projects,
  assignableUsers,
  locale,
  isAdmin,
  currentUserId,
}: TicketsClientProps) {
  const t = useTranslations("dashboard.tickets");
  const router = useRouter();

  /* ── URL state via nuqs ── */
  const [search, setSearch] = useQueryState(
    "search",
    parseAsString.withDefault(""),
  );
  const [status, setStatus] = useQueryState(
    "status",
    parseAsString.withDefault(""),
  );
  const [priority, setPriority] = useQueryState(
    "priority",
    parseAsString.withDefault(""),
  );
  const [category, setCategory] = useQueryState(
    "category",
    parseAsString.withDefault(""),
  );
  const [type, setType] = useQueryState("type", parseAsString.withDefault(""));
  const [assigneeId, setAssigneeId] = useQueryState(
    "assigneeId",
    parseAsString.withDefault(""),
  );
  const [dateFrom, setDateFrom] = useQueryState(
    "dateFrom",
    parseAsString.withDefault(""),
  );
  const [dateTo, setDateTo] = useQueryState(
    "dateTo",
    parseAsString.withDefault(""),
  );
  const [sort, setSort] = useQueryState(
    "sort",
    parseAsString.withDefault("created_at"),
  );
  const [dir, setDir] = useQueryState("dir", parseAsString.withDefault("desc"));
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [pageSize, setPageSize] = useQueryState(
    "pageSize",
    parseAsInteger.withDefault(25),
  );

  /* ── Debounced search ── */
  const [searchInput, setSearchInput] = useState(search);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleSearchChange(value: string) {
    setSearchInput(value);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      setSearch(value || null);
      setPage(1);
    }, 400);
  }

  /* ── UI state ── */
  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detailSheet, setDetailSheet] = useState<TicketData | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TicketData | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  /* ── Optimistic local state maps ── */
  const [localStatus, setLocalStatus] = useState<Map<string, string>>(
    new Map(),
  );
  const [localPriority, setLocalPriority] = useState<Map<string, string>>(
    new Map(),
  );
  const [localCategory, setLocalCategory] = useState<Map<string, string>>(
    new Map(),
  );
  const [localAssignee, setLocalAssignee] = useState<
    Map<string, string | null>
  >(new Map());

  /* ── Assignee popover state ── */
  const [assigneeOpen, setAssigneeOpen] = useState<Record<string, boolean>>({});

  /* ── Detail sheet state ── */
  const [editingTitle, setEditingTitle] = useState(false);
  const [editTitleValue, setEditTitleValue] = useState("");
  const [editingDesc, setEditingDesc] = useState(false);
  const [editDescValue, setEditDescValue] = useState("");
  const [adminNotes, setAdminNotes] = useState<AdminNote[]>([]);
  const [noteContent, setNoteContent] = useState("");
  const [loadingNotes, setLoadingNotes] = useState(false);

  /* ── Getters with optimistic fallback ── */
  const getStatus = (tk: TicketData) => localStatus.get(tk.id) ?? tk.status;
  const getPriority = (tk: TicketData) =>
    localPriority.get(tk.id) ?? tk.priority;
  const getCategory = (tk: TicketData) =>
    localCategory.get(tk.id) ?? tk.category;
  const getAssigneeId = (tk: TicketData) => {
    const local = localAssignee.get(tk.id);
    if (local === undefined) return tk.assignedTo?.id ?? null;
    return local;
  };
  const getAssignedUser = (tk: TicketData) => {
    const local = localAssignee.get(tk.id);
    if (local === undefined) return tk.assignedTo;
    if (local === null) return null;
    return assignableUsers.find((u) => u.id === local) ?? tk.assignedTo;
  };

  /* ── Sort + filter change helpers ── */
  function handleSort(field: string, nextDir: string) {
    setSort(field);
    setDir(nextDir);
    setPage(1);
  }

  function clearAllFilters() {
    setSearch(null);
    setSearchInput("");
    setStatus(null);
    setPriority(null);
    setCategory(null);
    setType(null);
    setAssigneeId(null);
    setDateFrom(null);
    setDateTo(null);
    setPage(1);
  }

  const hasActiveFilters = !!(
    search ||
    status ||
    priority ||
    category ||
    type ||
    assigneeId ||
    dateFrom ||
    dateTo
  );

  /* ── Checkbox helpers ── */
  const allChecked =
    tickets.length > 0 && tickets.every((tk) => selected.has(tk.id));
  const someChecked = tickets.some((tk) => selected.has(tk.id)) && !allChecked;

  function toggleAll() {
    if (allChecked) {
      setSelected(new Set());
    } else {
      setSelected(new Set(tickets.map((tk) => tk.id)));
    }
  }

  function toggleOne(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  /* ── Inline edit handlers (optimistic) ── */

  async function handleStatusChange(ticket: TicketData, newStatus: string) {
    const prev = getStatus(ticket);
    setLocalStatus((m) => new Map(m).set(ticket.id, newStatus));
    const result = await updateTicketStatus(ticket.id, newStatus);
    if (!result.success) {
      setLocalStatus((m) => new Map(m).set(ticket.id, prev));
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    } else {
      toast.success(t("toastStatusUpdated"));
      router.refresh();
    }
  }

  async function handlePriorityChange(ticket: TicketData, newPriority: string) {
    const prev = getPriority(ticket);
    setLocalPriority((m) => new Map(m).set(ticket.id, newPriority));
    const result = await updateTicketPriority(ticket.id, newPriority);
    if (!result.success) {
      setLocalPriority((m) => new Map(m).set(ticket.id, prev));
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    } else {
      toast.success(t("toastPriorityUpdated"));
      router.refresh();
    }
  }

  async function handleCategoryChange(ticket: TicketData, newCategory: string) {
    const prev = getCategory(ticket);
    setLocalCategory((m) => new Map(m).set(ticket.id, newCategory));
    const result = await updateTicketCategory(ticket.id, newCategory);
    if (!result.success) {
      setLocalCategory((m) => new Map(m).set(ticket.id, prev));
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    } else {
      toast.success(t("toastCategoryUpdated"));
      router.refresh();
    }
  }

  async function handleAssigneeChange(
    ticket: TicketData,
    newAssigneeId: string | null,
  ) {
    const prev = getAssigneeId(ticket);
    setLocalAssignee((m) => new Map(m).set(ticket.id, newAssigneeId));
    setAssigneeOpen((o) => ({ ...o, [ticket.id]: false }));
    const result = await assignTicket(ticket.id, newAssigneeId);
    if (!result.success) {
      setLocalAssignee((m) => new Map(m).set(ticket.id, prev));
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    } else {
      toast.success(t("toastAssigneeUpdated"));
      router.refresh();
    }
  }

  async function handleTypeChange(ticket: TicketData, newType: string) {
    const result = await updateTicketType(ticket.id, newType);
    if (!result.success) {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    } else {
      toast.success(t("toastTypeUpdated"));
      router.refresh();
    }
  }

  /* ── Delete handlers ── */

  async function handleDeleteTicket(ticketId: string) {
    const result = await deleteTicket(ticketId);
    if (result.success) {
      toast.success(t("toastDeleted"));
      setDeleteTarget(null);
      setDetailSheet(null);
      router.refresh();
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  async function handleBulkDelete() {
    const ids = Array.from(selected);
    const result = await deleteTickets(ids);
    if (result.success) {
      toast.success(
        t("toastBulkDeleted", { count: result.count ?? ids.length }),
      );
      setSelected(new Set());
      setBulkDeleteOpen(false);
      router.refresh();
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  /* ── Bulk action handlers ── */

  async function handleBulkStatus(newStatus: string) {
    const ids = Array.from(selected);
    const result = await bulkUpdateStatus(ids, newStatus);
    if (result.success) {
      toast.success(t("toastBulkStatusUpdated", { count: ids.length }));
      setSelected(new Set());
      router.refresh();
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  async function handleBulkPriority(newPriority: string) {
    const ids = Array.from(selected);
    const result = await bulkUpdatePriority(ids, newPriority);
    if (result.success) {
      toast.success(t("toastBulkPriorityUpdated", { count: ids.length }));
      setSelected(new Set());
      router.refresh();
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  async function handleBulkAssign(newAssigneeId: string | null) {
    const ids = Array.from(selected);
    const result = await bulkAssign(ids, newAssigneeId);
    if (result.success) {
      toast.success(t("toastBulkAssigned", { count: ids.length }));
      setSelected(new Set());
      router.refresh();
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  /* ── Export CSV ── */

  async function handleExport() {
    const filters = {
      status: status || undefined,
      priority: priority || undefined,
      category: category || undefined,
      type: type || undefined,
      assigneeId: assigneeId || undefined,
      search: search || undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
    };
    const exportedTickets = await getTicketsForExport(filters);
    const headers = [
      "#",
      "Title",
      "Status",
      "Priority",
      "Category",
      "Type",
      "Author",
      "Email",
      "Assigned to",
      "Created at",
    ];
    const rows = exportedTickets.map((tk) => [
      `#${String(tk.number).padStart(6, "0")}`,
      tk.title,
      tk.status,
      tk.priority,
      tk.category,
      tk.type,
      tk.author.full_name ?? "",
      tk.author.email ?? "",
      tk.assignedTo?.full_name ?? "",
      new Date(tk.created_at).toISOString(),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${t("exportFilename")}-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ── Detail sheet: load admin notes ── */

  const loadAdminNotes = useCallback(async (ticketId: string) => {
    setLoadingNotes(true);
    try {
      const notes = await getAdminNotes(ticketId);
      setAdminNotes(notes as AdminNote[]);
    } catch {
      setAdminNotes([]);
    }
    setLoadingNotes(false);
  }, []);

  useEffect(() => {
    if (detailSheet && isAdmin) {
      loadAdminNotes(detailSheet.id);
      setEditingTitle(false);
      setEditingDesc(false);
      setEditTitleValue(detailSheet.title);
      setEditDescValue(detailSheet.description);
      setNoteContent("");
    }
  }, [detailSheet, isAdmin, loadAdminNotes]);

  async function handleAddNote() {
    if (!detailSheet || !noteContent.trim()) return;
    const result = await addAdminNote(detailSheet.id, noteContent.trim());
    if (result.success) {
      toast.success(t("toastNoteAdded"));
      setNoteContent("");
      loadAdminNotes(detailSheet.id);
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  async function handleSaveDetails() {
    if (!detailSheet) return;
    const updates: { title?: string; description?: string } = {};
    if (editTitleValue !== detailSheet.title) updates.title = editTitleValue;
    if (editDescValue !== detailSheet.description)
      updates.description = editDescValue;
    if (Object.keys(updates).length === 0) return;
    const result = await updateTicketDetails(detailSheet.id, updates);
    if (result.success) {
      toast.success(t("toastDetailsSaved"));
      setEditingTitle(false);
      setEditingDesc(false);
      router.refresh();
    } else {
      toast.error(t("toastUpdateFailed", { error: result.error ?? "" }));
    }
  }

  /* ── Date formatting ── */

  const today = new Date().toLocaleDateString(
    locale === "es" ? "es-ES" : "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-[28px] font-black text-white tracking-tight leading-none">
            {t("title")}
          </h1>
          <p className="text-[13px] text-white/25 mt-1.5 capitalize">{today}</p>
        </div>
        <div className="flex items-center gap-2.5">
          {isAdmin && (
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-medium bg-[#13151e] border border-white/[0.06] text-white/50 hover:text-white hover:border-white/[0.1] transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
            >
              <Download className="h-3.5 w-3.5" />
              {t("export")}
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 ${
              showFilters
                ? "bg-white/[0.1] text-white shadow-[0_1px_4px_rgba(0,0,0,0.3)]"
                : "bg-[#13151e] border border-white/[0.06] text-white/50 hover:text-white hover:border-white/[0.1] shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            {t("filter")}
          </button>
          <Link
            href={`/${locale}/dashboard/tickets/new`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl accent-gradient hover:brightness-110 text-white text-[13px] font-semibold transition-all duration-200 shadow-[0_1px_4px_rgba(255,122,46,0.3)] hover:shadow-[0_2px_8px_rgba(255,122,46,0.35)]"
          >
            <Plus className="h-3.5 w-3.5" />
            {t("newTicket")}
          </Link>
        </div>
      </div>

      {/* ── Filters (collapsible) ── */}
      {showFilters && (
        <div className="flex flex-col gap-3 bg-black/30 backdrop-blur-sm border border-white/[0.06] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25" />
            <Input
              placeholder={t("searchPlaceholder")}
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9 bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/25 rounded-xl"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["", ...TICKET_STATUSES].map((s) => (
              <button
                key={s}
                onClick={() => {
                  setStatus(s || null);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 ${
                  status === s
                    ? "bg-white/[0.1] text-white shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
                    : "text-white/35 hover:text-white/60 hover:bg-white/[0.04]"
                }`}
              >
                {s === "" ? t("allStatuses") : t(`status${capitalize(s)}`)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["", ...TICKET_PRIORITIES].map((p) => (
              <button
                key={p}
                onClick={() => {
                  setPriority(p || null);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 ${
                  priority === p
                    ? "bg-white/[0.1] text-white shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
                    : "text-white/35 hover:text-white/60 hover:bg-white/[0.04]"
                }`}
              >
                {p === "" ? t("allPriorities") : t(`priority${capitalize(p)}`)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {projects.length > 0 && (
              <Select
                value={category || "all"}
                onValueChange={(v) => {
                  setCategory(v === "all" ? null : v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-full sm:w-[160px] bg-white/[0.03] border-white/[0.06] text-[11px] h-8">
                  <SelectValue placeholder={t("allCategories")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("allCategories")}</SelectItem>
                  {TICKET_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {t(`category${capitalize(c)}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Select
              value={type || "all"}
              onValueChange={(v) => {
                setType(v === "all" ? null : v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-full sm:w-[160px] bg-white/[0.03] border-white/[0.06] text-[11px] h-8">
                <SelectValue placeholder={t("allTypes")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allTypes")}</SelectItem>
                {TICKET_TYPES.map((tp) => (
                  <SelectItem key={tp} value={tp}>
                    {t(`type${capitalize(tp)}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {isAdmin && (
              <Select
                value={assigneeId || "all"}
                onValueChange={(v) => {
                  setAssigneeId(v === "all" ? null : v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-full sm:w-[160px] bg-white/[0.03] border-white/[0.06] text-[11px] h-8">
                  <SelectValue placeholder={t("allAssignees")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("allAssignees")}</SelectItem>
                  {assignableUsers.map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.full_name || u.email || u.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value || null);
                  setPage(1);
                }}
                placeholder={t("filterDateFrom")}
                className="flex-1 sm:w-[140px] sm:flex-none bg-white/[0.03] border-white/[0.06] text-[11px] h-8 text-white/50"
              />
              <span className="text-white/25 text-[11px]">-</span>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value || null);
                  setPage(1);
                }}
                placeholder={t("filterDateTo")}
                className="flex-1 sm:w-[140px] sm:flex-none bg-white/[0.03] border-white/[0.06] text-[11px] h-8 text-white/50"
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Filter chips ── */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-white/40">{t("activeFilters")}:</span>
          {search && (
            <FilterChip
              label={search}
              onRemove={() => {
                setSearch(null);
                setSearchInput("");
              }}
            />
          )}
          {status && (
            <FilterChip
              label={t(`status${capitalize(status)}`)}
              onRemove={() => setStatus(null)}
            />
          )}
          {priority && (
            <FilterChip
              label={t(`priority${capitalize(priority)}`)}
              onRemove={() => setPriority(null)}
            />
          )}
          {category && (
            <FilterChip
              label={t(`category${capitalize(category)}`)}
              onRemove={() => setCategory(null)}
            />
          )}
          {type && (
            <FilterChip
              label={t(`type${capitalize(type)}`)}
              onRemove={() => setType(null)}
            />
          )}
          {assigneeId && (
            <FilterChip
              label={
                assignableUsers.find((u) => u.id === assigneeId)?.full_name ??
                assigneeId
              }
              onRemove={() => setAssigneeId(null)}
            />
          )}
          {dateFrom && (
            <FilterChip
              label={`${t("filterDateFrom")}: ${dateFrom}`}
              onRemove={() => setDateFrom(null)}
            />
          )}
          {dateTo && (
            <FilterChip
              label={`${t("filterDateTo")}: ${dateTo}`}
              onRemove={() => setDateTo(null)}
            />
          )}
          <button
            onClick={clearAllFilters}
            className="text-xs text-white/40 hover:text-white/60 transition-colors"
          >
            {t("clearFilters")}
          </button>
        </div>
      )}

      {/* ── Table ── */}
      <div className="relative rounded-2xl border border-white/[0.07] shadow-[0_4px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)] bg-[#141414]">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none rounded-2xl" />
        <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />

        <div className="rounded-2xl overflow-x-auto">
          <Table className="min-w-[640px]">
            <TableHeader>
              <TableRow className="border-b border-white/[0.06] hover:bg-transparent bg-black/20">
                {/* Checkbox */}
                <TableHead className="w-[44px] px-4 py-3">
                  <Checkbox
                    checked={
                      allChecked ? true : someChecked ? "indeterminate" : false
                    }
                    onCheckedChange={toggleAll}
                    aria-label="Select all"
                    className="border-white/20 data-[state=checked]:bg-white/20 data-[state=checked]:border-white/30"
                  />
                </TableHead>
                {/* S.No */}
                <TableHead className="hidden sm:table-cell w-[56px] px-4 py-3 text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                  S.No
                </TableHead>
                {/* # */}
                <TableHead className="w-[100px] px-4 py-3 text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                  {t("columnNumber")}
                </TableHead>
                {/* Title — sortable */}
                <SortableHeader
                  field="title"
                  label={t("columnTitle")}
                  sort={sort}
                  dir={dir}
                  onSort={handleSort}
                />
                {/* Priority — sortable */}
                <SortableHeader
                  field="priority"
                  label={t("columnPriority")}
                  sort={sort}
                  dir={dir}
                  onSort={handleSort}
                  className="w-[110px]"
                />
                {/* Category */}
                <TableHead className="hidden lg:table-cell w-[120px] px-4 py-3 text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                  {t("columnCategory")}
                </TableHead>
                {/* Type */}
                <TableHead className="hidden lg:table-cell w-[56px] px-4 py-3 text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                  {t("columnType")}
                </TableHead>
                {/* Name */}
                <TableHead className="hidden md:table-cell w-[140px] px-4 py-3 text-[11px] font-semibold text-white/35 uppercase tracking-wider">
                  {t("columnName")}
                </TableHead>
                {/* Status — sortable */}
                <SortableHeader
                  field="status"
                  label={t("columnStatus")}
                  sort={sort}
                  dir={dir}
                  onSort={handleSort}
                  className="w-[120px]"
                />
                {/* Created at — sortable */}
                <SortableHeader
                  field="created_at"
                  label={t("columnCreatedAt")}
                  sort={sort}
                  dir={dir}
                  onSort={handleSort}
                  className="hidden lg:table-cell w-[110px]"
                />
                {/* Actions */}
                {isAdmin && <TableHead className="w-[44px] px-2 py-3" />}
              </TableRow>
            </TableHeader>

            <TableBody>
              {tickets.length === 0 && (
                <TableRow className="hover:bg-transparent border-0">
                  <TableCell
                    colSpan={isAdmin ? 12 : 11}
                    className="px-4 py-14 text-center text-white/25 text-sm"
                  >
                    {hasActiveFilters ? t("noResults") : t("noTickets")}
                  </TableCell>
                </TableRow>
              )}

              {tickets.map((ticket, idx) => {
                const tc = typeConfig[ticket.type] ?? typeConfig.task;
                const TypeIcon = tc.icon;
                const isSelected = selected.has(ticket.id);
                const currentStatus = getStatus(ticket);
                const currentPriority = getPriority(ticket);
                const currentCategory = getCategory(ticket);

                return (
                  <TableRow
                    key={ticket.id}
                    className={`border-b border-white/[0.04] transition-colors duration-150 ${
                      isSelected
                        ? "bg-white/[0.04] hover:bg-white/[0.05]"
                        : "hover:bg-white/[0.025]"
                    }`}
                  >
                    {/* Checkbox */}
                    <TableCell
                      className="px-4 py-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleOne(ticket.id);
                      }}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleOne(ticket.id)}
                        aria-label={`Select ticket ${ticket.number}`}
                        className="border-white/20 data-[state=checked]:bg-white/20 data-[state=checked]:border-white/30"
                      />
                    </TableCell>

                    {/* S.No */}
                    <TableCell className="hidden sm:table-cell px-4 py-3 text-white/30 font-mono text-xs">
                      {String(
                        idx + 1 + (serverPage - 1) * serverPageSize,
                      ).padStart(2, "0")}
                    </TableCell>

                    {/* Ticket ID */}
                    <TableCell className="px-4 py-3">
                      <span className="font-mono text-[12px] text-white/50 font-medium">
                        #{String(ticket.number).padStart(6, "0")}
                      </span>
                    </TableCell>

                    {/* Title — clickable, opens Sheet */}
                    <TableCell className="px-4 py-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailSheet(ticket);
                        }}
                        className="text-[13px] text-white/80 font-medium max-w-[240px] truncate block text-left hover:text-white transition-colors"
                      >
                        {ticket.title}
                      </button>
                    </TableCell>

                    {/* Priority */}
                    <TableCell
                      className="px-4 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isAdmin ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="inline-flex items-center gap-2 text-sm hover:opacity-80 transition-opacity">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${priorityDot[currentPriority] ?? "bg-zinc-500"}`}
                              />
                              <span
                                className={
                                  priorityText[currentPriority] ??
                                  "text-white/70"
                                }
                              >
                                {t(`priority${capitalize(currentPriority)}`)}
                              </span>
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="start"
                            className="w-[160px]"
                          >
                            {TICKET_PRIORITIES.map((p) => (
                              <DropdownMenuItem
                                key={p}
                                onClick={() => handlePriorityChange(ticket, p)}
                              >
                                <span
                                  className={`w-2 h-2 rounded-full mr-2 ${priorityDot[p]}`}
                                />
                                {t(`priority${capitalize(p)}`)}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-sm text-white/70">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${priorityDot[currentPriority] ?? "bg-zinc-500"}`}
                          />
                          {t(`priority${capitalize(currentPriority)}`)}
                        </span>
                      )}
                    </TableCell>

                    {/* Category */}
                    <TableCell
                      className="hidden lg:table-cell px-4 py-3 text-sm text-white/55"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isAdmin ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="hover:opacity-80 transition-opacity text-left">
                              {t(
                                `category${capitalize(currentCategory || "product")}`,
                              )}
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="start"
                            className="w-[160px]"
                          >
                            {TICKET_CATEGORIES.map((c) => (
                              <DropdownMenuItem
                                key={c}
                                onClick={() => handleCategoryChange(ticket, c)}
                              >
                                {t(`category${capitalize(c)}`)}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : (
                        t(`category${capitalize(currentCategory || "product")}`)
                      )}
                    </TableCell>

                    {/* Type */}
                    <TableCell className="hidden lg:table-cell px-4 py-3">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center ${tc.bg}`}
                      >
                        <TypeIcon className={`w-3.5 h-3.5 ${tc.color}`} />
                      </div>
                    </TableCell>

                    {/* Author name */}
                    <TableCell className="hidden md:table-cell px-4 py-3 text-sm text-white/70">
                      <span className="truncate block max-w-[120px]">
                        {ticket.author.full_name || "\u2014"}
                      </span>
                    </TableCell>

                    {/* Status */}
                    <TableCell
                      className="px-4 py-3 text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isAdmin ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity">
                              <span
                                className={
                                  statusStyle[currentStatus] ?? "text-white/50"
                                }
                              >
                                {t(`status${capitalize(currentStatus)}`)}
                              </span>
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="start"
                            className="w-[160px]"
                          >
                            {TICKET_STATUSES.map((s) => (
                              <DropdownMenuItem
                                key={s}
                                onClick={() => handleStatusChange(ticket, s)}
                              >
                                <span
                                  className={`w-2 h-2 rounded-full mr-2 ${statusDot[s]}`}
                                />
                                {t(`status${capitalize(s)}`)}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : (
                        <span
                          className={
                            statusStyle[currentStatus] ?? "text-white/50"
                          }
                        >
                          {t(`status${capitalize(currentStatus)}`)}
                        </span>
                      )}
                    </TableCell>

                    {/* Created at */}
                    <TableCell className="hidden lg:table-cell px-4 py-3 text-sm text-white/40">
                      {formatDate(ticket.created_at, locale)}
                    </TableCell>

                    {/* Actions — admin only */}
                    {isAdmin && (
                      <TableCell
                        className="px-2 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-white/[0.06] text-white/40 hover:text-white/70 transition-colors">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="w-[180px]"
                          >
                            <DropdownMenuItem
                              onClick={() => setDetailSheet(ticket)}
                            >
                              {t("viewDetail")}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handleStatusChange(ticket, "in_review")
                              }
                            >
                              {t("changeStatus")}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                handlePriorityChange(ticket, "urgent")
                              }
                            >
                              {t("markUrgent")}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-400 focus:text-red-400"
                              onClick={() => setDeleteTarget(ticket)}
                            >
                              {t("deleteTicket")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* ── Pagination ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-4 py-3 border-t border-white/[0.06] relative">
          <span className="text-xs text-white/40">
            {t("showing", {
              from: total === 0 ? 0 : (serverPage - 1) * serverPageSize + 1,
              to: Math.min(serverPage * serverPageSize, total),
              total,
            })}
          </span>
          <div className="flex items-center gap-2">
            <select
              value={serverPageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="h-7 px-2 text-xs text-white/60 bg-[#1a1a1a] border border-white/[0.06] rounded-md outline-none cursor-pointer hover:border-white/[0.12] focus:border-white/[0.12]"
            >
              {[10, 25, 50].map((n) => (
                <option key={n} value={n}>
                  {n} {t("perPage")}
                </option>
              ))}
            </select>
            <button
              disabled={serverPage <= 1}
              onClick={() => setPage(serverPage - 1)}
              className="h-7 w-7 flex items-center justify-center rounded-md text-white/40 hover:text-white/70 hover:bg-white/[0.06] disabled:opacity-30 disabled:pointer-events-none transition-colors text-sm"
            >
              &larr;
            </button>
            <span className="text-xs text-white/50">
              {serverPage} / {serverTotalPages || 1}
            </span>
            <button
              disabled={serverPage >= serverTotalPages}
              onClick={() => setPage(serverPage + 1)}
              className="h-7 w-7 flex items-center justify-center rounded-md text-white/40 hover:text-white/70 hover:bg-white/[0.06] disabled:opacity-30 disabled:pointer-events-none transition-colors text-sm"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* ── Bulk action bar ── */}
      {isAdmin && selected.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-black/80 backdrop-blur-xl border border-white/[0.1] rounded-2xl px-3 sm:px-5 py-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.8)] animate-in slide-in-from-bottom-4 duration-200 max-w-[calc(100vw-2rem)] w-auto">
          <span className="text-sm text-white/70 mr-2">
            {t("bulkSelected", { count: selected.size })}
          </span>

          {/* Bulk status */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 text-white/60 hover:text-white"
              >
                {t("bulkChangeStatus")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {TICKET_STATUSES.map((s) => (
                <DropdownMenuItem key={s} onClick={() => handleBulkStatus(s)}>
                  <span
                    className={`w-2 h-2 rounded-full mr-2 ${statusDot[s]}`}
                  />
                  {t(`status${capitalize(s)}`)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Bulk priority */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 text-white/60 hover:text-white"
              >
                {t("bulkChangePriority")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {TICKET_PRIORITIES.map((p) => (
                <DropdownMenuItem key={p} onClick={() => handleBulkPriority(p)}>
                  <span
                    className={`w-2 h-2 rounded-full mr-2 ${priorityDot[p]}`}
                  />
                  {t(`priority${capitalize(p)}`)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Bulk assign */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 text-white/60 hover:text-white"
              >
                {t("bulkAssign")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => handleBulkAssign(null)}>
                {t("removeAssignment")}
              </DropdownMenuItem>
              {assignableUsers.map((u) => (
                <DropdownMenuItem
                  key={u.id}
                  onClick={() => handleBulkAssign(u.id)}
                >
                  {u.full_name || u.email}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Separator orientation="vertical" className="h-5 bg-white/10" />

          <button
            onClick={() => setBulkDeleteOpen(true)}
            className="text-red-400 hover:text-red-300 text-sm transition-colors"
          >
            {t("bulkDelete")}
          </button>
        </div>
      )}

      {/* ── Bulk delete AlertDialog ── */}
      <AlertDialog open={bulkDeleteOpen} onOpenChange={setBulkDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("bulkDeleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("bulkDeleteConfirm", { count: selected.size })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {t("confirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Single delete AlertDialog ── */}
      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("deleteTicketTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("deleteTicketConfirm")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteTarget && handleDeleteTicket(deleteTarget.id)
              }
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {t("confirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Detail Sheet ── */}
      <Sheet
        open={detailSheet !== null}
        onOpenChange={(open) => {
          if (!open) setDetailSheet(null);
        }}
      >
        <SheetContent
          side="right"
          className="w-full sm:max-w-[580px] bg-[#0f1014] border-white/[0.08] p-0 flex flex-col overflow-hidden shadow-[-8px_0_40px_rgba(0,0,0,0.8)]"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{t("detailTitle")}</SheetTitle>
          </SheetHeader>

          {detailSheet && (
            <>
              {/* ── Scrollable content ── */}
              <div className="flex-1 overflow-y-auto scrollbar-none px-6 pt-6 pb-4 space-y-6">
                {/* ── Header: ticket number + title ── */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.08] font-mono text-xs text-white/50 tracking-wide">
                      #{String(detailSheet.number).padStart(6, "0")}
                    </span>
                    {detailSheet.closed_at && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-zinc-500/10 border border-zinc-500/20 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                        {t("statusClosed")}
                      </span>
                    )}
                  </div>

                  {isAdmin && editingTitle ? (
                    <Input
                      value={editTitleValue}
                      onChange={(e) => setEditTitleValue(e.target.value)}
                      onBlur={handleSaveDetails}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSaveDetails();
                      }}
                      autoFocus
                      className="bg-white/[0.03] border-white/[0.08] text-white font-title text-lg font-bold h-auto py-1.5"
                    />
                  ) : (
                    <h2
                      className={`font-title text-lg font-bold text-white leading-snug ${isAdmin ? "cursor-pointer hover:text-white/80 transition-colors" : ""}`}
                      onClick={() => {
                        if (isAdmin) {
                          setEditingTitle(true);
                          setEditTitleValue(detailSheet.title);
                        }
                      }}
                    >
                      {detailSheet.title}
                    </h2>
                  )}
                </div>

                <div className="h-px bg-white/[0.06]" />

                {/* ── Description ── */}
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                    {t("formDescription")}
                  </span>
                  {isAdmin && editingDesc ? (
                    <Textarea
                      value={editDescValue}
                      onChange={(e) => setEditDescValue(e.target.value)}
                      onBlur={handleSaveDetails}
                      rows={4}
                      autoFocus
                      className="bg-white/[0.03] border-white/[0.08] text-white text-sm resize-none"
                    />
                  ) : (
                    <p
                      className={`text-white/60 text-sm whitespace-pre-wrap leading-relaxed ${isAdmin ? "cursor-pointer hover:text-white/80 transition-colors" : ""}`}
                      onClick={() => {
                        if (isAdmin) {
                          setEditingDesc(true);
                          setEditDescValue(detailSheet.description);
                        }
                      }}
                    >
                      {detailSheet.description || (
                        <span className=" text-white/25">
                          {t("noDescription")}
                        </span>
                      )}
                    </p>
                  )}
                </div>

                {/* ── Properties card — admin only ── */}
                {isAdmin && (
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                      {t("columnStatus")} / {t("columnPriority")}
                    </span>
                    <div className="bg-white/[0.03] rounded-2xl border border-white/[0.06] divide-y divide-white/[0.06] shadow-[0_0_20px_4px_rgba(0,0,0,0.5)]">
                      {/* Status */}
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <span className="text-xs text-white/40">
                          {t("columnStatus")}
                        </span>
                        <Select
                          value={getStatus(detailSheet)}
                          onValueChange={(v) =>
                            handleStatusChange(detailSheet, v)
                          }
                        >
                          <SelectTrigger className="w-auto h-auto px-2.5 py-1 bg-transparent border-0 hover:bg-white/[0.04] rounded-lg transition-colors [&>svg]:hidden">
                            <span className="flex items-center gap-2 text-xs">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${statusDot[getStatus(detailSheet)] ?? "bg-zinc-500"}`}
                              />
                              <span
                                className={
                                  statusStyle[getStatus(detailSheet)] ??
                                  "text-white/70"
                                }
                              >
                                {t(
                                  `status${capitalize(getStatus(detailSheet))}`,
                                )}
                              </span>
                            </span>
                          </SelectTrigger>
                          <SelectContent>
                            {TICKET_STATUSES.map((s) => (
                              <SelectItem key={s} value={s}>
                                {t(`status${capitalize(s)}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Priority */}
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <span className="text-xs text-white/40">
                          {t("columnPriority")}
                        </span>
                        <Select
                          value={getPriority(detailSheet)}
                          onValueChange={(v) =>
                            handlePriorityChange(detailSheet, v)
                          }
                        >
                          <SelectTrigger className="w-auto h-auto px-2.5 py-1 bg-transparent border-0 hover:bg-white/[0.04] rounded-lg transition-colors [&>svg]:hidden">
                            <span className="flex items-center gap-2 text-xs">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${priorityDot[getPriority(detailSheet)] ?? "bg-zinc-500"}`}
                              />
                              <span
                                className={
                                  priorityText[getPriority(detailSheet)] ??
                                  "text-white/70"
                                }
                              >
                                {t(
                                  `priority${capitalize(getPriority(detailSheet))}`,
                                )}
                              </span>
                            </span>
                          </SelectTrigger>
                          <SelectContent>
                            {TICKET_PRIORITIES.map((p) => (
                              <SelectItem key={p} value={p}>
                                {t(`priority${capitalize(p)}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Category */}
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <span className="text-xs text-white/40">
                          {t("columnCategory")}
                        </span>
                        <Select
                          value={getCategory(detailSheet)}
                          onValueChange={(v) =>
                            handleCategoryChange(detailSheet, v)
                          }
                        >
                          <SelectTrigger className="w-auto h-auto px-2.5 py-1 bg-transparent border-0 hover:bg-white/[0.04] rounded-lg transition-colors [&>svg]:hidden">
                            <span className="text-xs text-white/70">
                              {t(
                                `category${capitalize(getCategory(detailSheet) || "product")}`,
                              )}
                            </span>
                          </SelectTrigger>
                          <SelectContent>
                            {TICKET_CATEGORIES.map((c) => (
                              <SelectItem key={c} value={c}>
                                {t(`category${capitalize(c)}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Type */}
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <span className="text-xs text-white/40">
                          {t("columnType")}
                        </span>
                        <Select
                          value={detailSheet.type}
                          onValueChange={(v) =>
                            handleTypeChange(detailSheet, v)
                          }
                        >
                          <SelectTrigger className="w-auto h-auto px-2.5 py-1 bg-transparent border-0 hover:bg-white/[0.04] rounded-lg transition-colors [&>svg]:hidden">
                            <span className="text-xs text-white/70">
                              {t(`type${capitalize(detailSheet.type)}`)}
                            </span>
                          </SelectTrigger>
                          <SelectContent>
                            {TICKET_TYPES.map((tp) => (
                              <SelectItem key={tp} value={tp}>
                                {t(`type${capitalize(tp)}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Assignee — admin only ── */}
                {isAdmin && (
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                      {t("columnAssignedTo")}
                    </span>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] text-white/70 text-sm h-9 font-normal rounded-xl"
                        >
                          {getAssignedUser(detailSheet)?.full_name ||
                            getAssignedUser(detailSheet)?.email || (
                              <span className="text-white/25 ">
                                {t("notAssigned")}
                              </span>
                            )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[260px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder={t("searchAssignee")} />
                          <CommandList>
                            <CommandGroup>
                              <CommandItem
                                onSelect={() =>
                                  handleAssigneeChange(detailSheet, null)
                                }
                              >
                                {t("removeAssignment")}
                              </CommandItem>
                              {assignableUsers.map((u) => (
                                <CommandItem
                                  key={u.id}
                                  onSelect={() =>
                                    handleAssigneeChange(detailSheet, u.id)
                                  }
                                >
                                  {u.full_name || u.email}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </div>
                )}

                {/* ── Metadata grid card ── */}
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                    {t("columnCreatedAt")}
                  </span>
                  <div className="bg-white/[0.03] rounded-2xl border border-white/[0.06] overflow-hidden">
                    <div className="grid grid-cols-2 divide-x divide-white/[0.06]">
                      <div className="px-4 py-3 space-y-0.5">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider block">
                          {t("columnCreatedAt")}
                        </span>
                        <p className="text-xs text-white/70">
                          {formatDate(detailSheet.created_at, locale)}
                        </p>
                      </div>
                      <div className="px-4 py-3 space-y-0.5">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider block">
                          {t("columnName")}
                        </span>
                        <p className="text-xs text-white/70 truncate">
                          {detailSheet.author.full_name ||
                            detailSheet.author.email}
                        </p>
                      </div>
                    </div>
                    <div className="h-px bg-white/[0.06]" />
                    <div className="grid grid-cols-2 divide-x divide-white/[0.06]">
                      <div className="px-4 py-3 space-y-0.5">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider block">
                          {detailSheet.closed_at
                            ? t("closedAt")
                            : t("columnStatus")}
                        </span>
                        <p className="text-xs text-white/70">
                          {detailSheet.closed_at
                            ? formatDate(detailSheet.closed_at, locale)
                            : t(`status${capitalize(getStatus(detailSheet))}`)}
                        </p>
                      </div>
                      <div className="px-4 py-3 space-y-0.5">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider block">
                          {t("comments")}
                        </span>
                        <p className="text-xs text-white/70">
                          {detailSheet._count.comments}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Admin Notes ── */}
                {isAdmin && (
                  <div className="space-y-3">
                    <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                      {t("adminNotes")}
                    </span>
                    <div className="bg-white/[0.03] rounded-2xl border border-white/[0.06] p-4 space-y-3 shadow-[0_0_20px_4px_rgba(0,0,0,0.5)]">
                      {loadingNotes ? (
                        <div className="text-xs text-white/25 py-2 text-center">
                          ...
                        </div>
                      ) : adminNotes.length === 0 ? (
                        <p className="text-xs text-white/25 py-1 text-center ">
                          {t("noNotes")}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {adminNotes.slice(-3).map((note) => (
                            <div
                              key={note.id}
                              className="bg-white/[0.04] rounded-xl px-3 py-2 space-y-1"
                            >
                              <p className="text-sm text-white/70 leading-relaxed">
                                {note.content}
                              </p>
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] text-white/30">
                                  {note.author.full_name || note.author.email}
                                </span>
                                <span className="text-[10px] text-white/20">
                                  {formatDate(note.created_at, locale)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2 pt-1">
                        <Textarea
                          value={noteContent}
                          onChange={(e) => setNoteContent(e.target.value)}
                          placeholder={t("notePlaceholder")}
                          rows={2}
                          className="bg-white/[0.03] border-white/[0.08] text-white text-sm resize-none flex-1 rounded-xl placeholder:text-white/20 focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-white/[0.15]"
                        />
                        <button
                          onClick={handleAddNote}
                          disabled={!noteContent.trim()}
                          className="self-end h-9 px-4 rounded-xl text-[13px] font-medium bg-white/[0.06] border border-white/[0.08] text-white/60 hover:text-white hover:bg-white/[0.09] hover:border-white/[0.14] disabled:opacity-30 disabled:pointer-events-none transition-all duration-200"
                        >
                          {t("addNote")}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Sticky footer — action buttons ── */}
              {isAdmin && (
                <div className="shrink-0 border-t border-white/[0.06] bg-[#0f1014] px-6 py-4 flex items-center gap-2">
                  <button
                    className="flex-1 h-9 rounded-xl text-[13px] font-medium bg-white/[0.04] border border-white/[0.07] text-white/50 hover:text-white hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-200"
                    onClick={() => {
                      handleStatusChange(detailSheet, "closed");
                      setDetailSheet(null);
                    }}
                  >
                    {t("closeTicket")}
                  </button>
                  <button
                    className="flex-1 h-9 rounded-xl text-[13px] font-medium bg-white/[0.04] border border-white/[0.07] text-red-400/70 hover:text-red-400 hover:bg-red-500/[0.07] hover:border-red-500/20 transition-all duration-200"
                    onClick={() => {
                      setDetailSheet(null);
                      setDeleteTarget(detailSheet);
                    }}
                  >
                    {t("deleteTicket")}
                  </button>
                </div>
              )}
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
