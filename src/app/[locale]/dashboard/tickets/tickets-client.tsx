'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import {
  AlertTriangle,
  Filter,
  MessageSquare,
  Plus,
  Search,
  User,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

/* ─── Types ─── */

interface TicketAuthor {
  id: string
  full_name: string | null
  email: string | null
  avatar_url: string | null
}

interface TicketLabelData {
  label: {
    id: string
    name: string
    color: string
  }
}

interface TicketData {
  id: string
  number: number
  title: string
  description: string
  status: string
  priority: string
  created_at: string
  author: TicketAuthor
  assignedTo?: TicketAuthor | null
  labels: TicketLabelData[]
  _count: { comments: number }
  project?: { project_name: string }
}

interface ProjectWithTickets {
  id: string
  project_name: string
  project_slug: string
  tickets: TicketData[]
}

interface TicketsClientProps {
  projects: ProjectWithTickets[]
  locale: string
  isAdmin: boolean
  currentUserId: string
}

/* ─── Priority & Status ─── */

const priorityConfig: Record<string, { stripe: string; text: string; bg: string; glow: string }> = {
  low:    { stripe: 'bg-zinc-500',   text: 'text-zinc-400',   bg: 'bg-zinc-500/8',   glow: '' },
  medium: { stripe: 'bg-amber-500',  text: 'text-amber-400',  bg: 'bg-amber-500/8',  glow: '' },
  high:   { stripe: 'bg-orange-500', text: 'text-orange-400', bg: 'bg-orange-500/8', glow: 'shadow-[0_0_12px_rgba(249,115,22,0.15)]' },
  urgent: { stripe: 'bg-red-500',    text: 'text-red-400',    bg: 'bg-red-500/8',    glow: 'shadow-[0_0_16px_rgba(239,68,68,0.2)]' },
}

const statusConfig: Record<string, { dot: string; text: string }> = {
  open:        { dot: 'bg-emerald-400', text: 'text-emerald-400' },
  in_progress: { dot: 'bg-blue-400',   text: 'text-blue-400' },
  closed:      { dot: 'bg-zinc-500',   text: 'text-zinc-500' },
}

/* ─── Helpers ─── */

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'now'
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  return `${days}d`
}

function capitalize(s: string): string {
  return s
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
}

/* ─── Ticket Card ─── */

function TicketCard({ ticket, locale, t }: { ticket: TicketData; locale: string; t: ReturnType<typeof useTranslations> }) {
  const authorName = ticket.author.full_name || ticket.author.email || 'Unknown'
  const priority = priorityConfig[ticket.priority] || priorityConfig.medium
  const status = statusConfig[ticket.status] || statusConfig.open

  return (
    <Link
      href={`/${locale}/dashboard/tickets/${ticket.id}`}
      className={`
        relative overflow-hidden rounded-xl aspect-[4/3]
        bg-gradient-to-b from-white/[0.04] to-transparent
        shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_6px_rgba(0,0,0,0.5)]
        hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_16px_rgba(0,0,0,0.6)]
        hover:from-white/[0.06] hover:translate-y-[-1px]
        transition-all duration-200 group flex flex-col
        ${priority.glow}
      `}
    >
      {/* Priority stripe — top edge */}
      <div className={`absolute top-0 left-4 right-4 h-[2px] rounded-b-full ${priority.stripe} opacity-60`} />

      <div className="flex flex-col flex-1 px-4 pt-4 pb-3">
        {/* Header: Author + Time */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            {ticket.author.avatar_url ? (
              <img src={ticket.author.avatar_url} alt="" className="w-5 h-5 rounded-full shrink-0" />
            ) : (
              <div className="w-5 h-5 rounded-full bg-white/[0.08] flex items-center justify-center text-[9px] text-white/50 font-bold shrink-0">
                {authorName.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="text-[12px] font-medium text-white/70 truncate">{authorName}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] text-white/20 tabular-nums font-mono">#{ticket.number}</span>
            <span className="text-[10px] text-white/15 tabular-nums">{timeAgo(ticket.created_at)}</span>
          </div>
        </div>

        {/* Title */}
        <h4 className="text-[13px] text-white/80 leading-[1.45] mb-2 line-clamp-2 group-hover:text-white transition-colors font-semibold">
          {ticket.title}
        </h4>

        {/* Project + Assignee */}
        <div className="flex items-center gap-2 mb-2">
          {ticket.project && (
            <span className="text-[9px] text-white/20 uppercase tracking-wider font-semibold truncate">
              {ticket.project.project_name}
            </span>
          )}
          {ticket.assignedTo && (
            <>
              <span className="text-white/10">&middot;</span>
              <span className="flex items-center gap-1 text-[9px] text-white/30 shrink-0">
                <User className="w-2.5 h-2.5" />
                <span className="truncate max-w-[70px]">{ticket.assignedTo.full_name || ticket.assignedTo.email}</span>
              </span>
            </>
          )}
        </div>

        {/* Labels */}
        {ticket.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {ticket.labels.map(({ label }) => (
              <span
                key={label.id}
                className="inline-flex items-center gap-1 px-1.5 py-[2px] rounded text-[9px] font-semibold"
                style={{
                  backgroundColor: `${label.color}12`,
                  color: label.color,
                }}
              >
                <span className="w-1 h-1 rounded-full" style={{ backgroundColor: label.color }} />
                {label.name}
              </span>
            ))}
          </div>
        )}

        {/* Urgent warning */}
        {(ticket.priority === 'urgent' || ticket.priority === 'high') && (
          <div className={`flex items-center gap-1 text-[10px] mb-2 ${priority.text}`}>
            <AlertTriangle className="w-3 h-3" />
            <span className="font-semibold">{t(`priority${capitalize(ticket.priority)}`)}</span>
          </div>
        )}

        {/* Footer: Status + Priority badge + Comments */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/[0.05]">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className={`w-[5px] h-[5px] rounded-full ${status.dot}`} />
              <span className={`text-[10px] font-medium ${status.text}`}>
                {t(`status${capitalize(ticket.status)}`)}
              </span>
            </div>
            <span className={`text-[9px] font-bold uppercase tracking-wider ${priority.text} ${priority.bg} px-1.5 py-[1px] rounded`}>
              {t(`priority${capitalize(ticket.priority)}`)}
            </span>
          </div>
          {ticket._count.comments > 0 && (
            <div className="flex items-center gap-1 text-white/20">
              <MessageSquare className="w-2.5 h-2.5" />
              <span className="text-[10px] tabular-nums">{ticket._count.comments}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

/* ─── Main Component ─── */

export function TicketsClient({ projects, locale, isAdmin, currentUserId }: TicketsClientProps) {
  const t = useTranslations('dashboard.tickets')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [projectFilter, setProjectFilter] = useState<string>('all')
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all')

  // Flatten all tickets with project info
  const allTickets: TicketData[] = projects.flatMap((p) =>
    p.tickets.map((t) => ({
      ...t,
      project: { project_name: p.project_name },
    }))
  )

  // Build unique assignees list
  const uniqueAssignees = useMemo(() => {
    const map = new Map<string, { id: string; name: string }>()
    allTickets.forEach((t) => {
      if (t.assignedTo) {
        map.set(t.assignedTo.id, {
          id: t.assignedTo.id,
          name: t.assignedTo.full_name || t.assignedTo.email || 'Unknown',
        })
      }
    })
    return Array.from(map.values())
  }, [allTickets])

  // Apply filters
  const filtered = allTickets.filter((ticket) => {
    if (statusFilter !== 'all' && ticket.status !== statusFilter) return false
    if (priorityFilter !== 'all' && ticket.priority !== priorityFilter) return false
    if (projectFilter !== 'all') {
      const proj = projects.find((p) => p.id === projectFilter)
      if (proj && ticket.project?.project_name !== proj.project_name) return false
    }
    if (assigneeFilter === 'unassigned' && ticket.assignedTo) return false
    if (assigneeFilter === 'me' && ticket.assignedTo?.id !== currentUserId) return false
    if (assigneeFilter !== 'all' && assigneeFilter !== 'unassigned' && assigneeFilter !== 'me' && ticket.assignedTo?.id !== assigneeFilter) return false
    if (
      searchQuery &&
      !ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !`#${ticket.number}`.includes(searchQuery)
    )
      return false
    return true
  })

  // Group by status
  const inProgress = filtered.filter((t) => t.status === 'in_progress')
  const open = filtered.filter((t) => t.status === 'open')
  const closed = filtered.filter((t) => t.status === 'closed')

  // Stats
  const totalOpen = allTickets.filter((t) => t.status === 'open').length
  const totalInProgress = allTickets.filter((t) => t.status === 'in_progress').length
  const totalClosed = allTickets.filter((t) => t.status === 'closed').length
  const urgentCount = allTickets.filter(
    (t) => (t.priority === 'urgent' || t.priority === 'high') && t.status !== 'closed'
  ).length
  const total = allTickets.length

  // Next up: most urgent open ticket
  const priorityOrder = ['urgent', 'high', 'medium', 'low']
  const nextUp = [...allTickets]
    .filter((t) => t.status !== 'closed')
    .sort((a, b) => priorityOrder.indexOf(a.priority) - priorityOrder.indexOf(b.priority))[0]

  // Progress bar percentages
  const closedPct = total > 0 ? (totalClosed / total) * 100 : 0
  const inProgressPct = total > 0 ? (totalInProgress / total) * 100 : 0

  const today = new Date().toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black text-white tracking-tight leading-none">
            {t('title')}
          </h1>
          <p className="text-[13px] text-white/25 mt-1.5 capitalize">{today}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 ${
              showFilters
                ? 'bg-white/[0.1] text-white shadow-[0_1px_4px_rgba(0,0,0,0.3)]'
                : 'bg-[#13151e] border border-white/[0.06] text-white/50 hover:text-white hover:border-white/[0.1] shadow-[0_1px_3px_rgba(0,0,0,0.3)]'
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            {t('filter')}
          </button>
          <Link
            href={`/${locale}/dashboard/tickets/new`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl accent-gradient hover:brightness-110 text-white text-[13px] font-semibold transition-all duration-200 shadow-[0_1px_4px_rgba(255,122,46,0.3)] hover:shadow-[0_2px_8px_rgba(255,122,46,0.35)]"
          >
            <Plus className="h-3.5 w-3.5" />
            {t('newTicket')}
          </Link>
        </div>
      </div>

      {/* ── Filters (collapsible) ── */}
      {showFilters && (
        <div className="flex flex-col sm:flex-row gap-3 bg-[#13151e] border border-white/[0.05] rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25" />
            <Input
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/25 rounded-xl"
            />
          </div>
          <div className="flex gap-1.5">
            {['all', 'open', 'in_progress', 'closed'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 ${
                  statusFilter === s
                    ? 'bg-white/[0.1] text-white shadow-[0_1px_3px_rgba(0,0,0,0.2)]'
                    : 'text-white/35 hover:text-white/60 hover:bg-white/[0.04]'
                }`}
              >
                {s === 'all' ? t('allStatuses') : t(`status${capitalize(s)}`)}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5">
            {['all', 'urgent', 'high', 'medium', 'low'].map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 ${
                  priorityFilter === p
                    ? 'bg-white/[0.1] text-white shadow-[0_1px_3px_rgba(0,0,0,0.2)]'
                    : 'text-white/35 hover:text-white/60 hover:bg-white/[0.04]'
                }`}
              >
                {p === 'all' ? t('allPriorities') : t(`priority${capitalize(p)}`)}
              </button>
            ))}
          </div>
          {/* Project + Assignee selects */}
          <div className="flex gap-2">
            {projects.length > 1 && (
              <Select value={projectFilter} onValueChange={setProjectFilter}>
                <SelectTrigger className="w-[160px] bg-white/[0.03] border-white/[0.06] text-[11px] h-8">
                  <SelectValue placeholder={t('allProjects')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allProjects')}</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>{p.project_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
              <SelectTrigger className="w-[160px] bg-white/[0.03] border-white/[0.06] text-[11px] h-8">
                <SelectValue placeholder={t('allAssignees')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('allAssignees')}</SelectItem>
                <SelectItem value="me">{t('assignedToMe')}</SelectItem>
                <SelectItem value="unassigned">{t('unassigned')}</SelectItem>
                {uniqueAssignees.map((u) => (
                  <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {/* ── Next Up Banner ── */}
      {nextUp ? (
        <Link
          href={`/${locale}/dashboard/tickets/${nextUp.id}`}
          className="flex items-center gap-4 bg-[#13151e] border border-white/[0.05] rounded-2xl px-5 py-3.5 hover:border-white/[0.1] transition-all duration-200 group shadow-[0_1px_4px_rgba(0,0,0,0.3)]"
        >
          <span className="text-[9px] font-bold tracking-[0.15em] accent-gradient-text bg-[#ff7a2e]/8 px-2.5 py-1 rounded-lg shrink-0 uppercase">
            {t('nextUp')}
          </span>
          <span className="text-[13px] text-white/50 truncate flex-1 group-hover:text-white/90 transition-colors">
            {nextUp.author.full_name || nextUp.author.email} &mdash; {nextUp.title}
          </span>
          <span className="text-[12px] text-white/20 tabular-nums shrink-0 font-mono">
            {timeAgo(nextUp.created_at)}
          </span>
        </Link>
      ) : (
        <div className="bg-[#13151e] border border-white/[0.05] rounded-2xl px-5 py-3.5 text-[13px] text-white/20 shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
          {t('noNextUp')}
        </div>
      )}

      {/* ── Stats Row (single card) ── */}
      <div className="bg-[#12141c] border border-white/[0.06] rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex flex-col sm:flex-row sm:items-center divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
        {/* Progress */}
        <div className="flex items-center gap-4 px-5 py-4 flex-1">
          <div className="relative w-11 h-11 shrink-0">
            <svg viewBox="0 0 44 44" className="w-11 h-11 -rotate-90">
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
              <circle
                cx="22" cy="22" r="18" fill="none"
                stroke="#ff7a2e" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${(totalClosed / Math.max(total, 1)) * 113} 113`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white tabular-nums">
              {totalClosed}/{total}
            </span>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white/90">{t('todayProgress')}</p>
            <p className="text-[11px] text-white/25 mt-0.5">{t('remaining', { count: total - totalClosed })}</p>
          </div>
        </div>

        {/* Priority Alerts */}
        <div className="flex items-center gap-4 px-5 py-4 flex-1">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-[18px] font-bold shrink-0 ${
            urgentCount > 0 ? 'bg-red-500/10 text-red-400' : 'bg-white/[0.03] text-white/15'
          }`}>
            {urgentCount}
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white/90">{t('priorityAlerts')}</p>
            <p className="text-[11px] text-white/25 mt-0.5">{t('requireAttention')}</p>
          </div>
        </div>

        {/* Fulfillment */}
        <div className="flex items-center gap-4 px-5 py-4 flex-1">
          <div className="flex-1">
            <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden flex">
              <div className="h-full bg-zinc-500/70 transition-all rounded-l-full" style={{ width: `${closedPct}%` }} />
              <div className="h-full bg-blue-500/70 transition-all" style={{ width: `${inProgressPct}%` }} />
            </div>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="flex items-center gap-1 text-[10px] text-white/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                {t('openCount', { count: totalOpen })}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-white/25">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400/80" />
                {t('inProgressCount', { count: totalInProgress })}
              </span>
            </div>
          </div>
          <p className="text-[13px] font-semibold text-white/90 shrink-0">{t('fulfillment')}</p>
        </div>
      </div>

      {/* ── Empty state ── */}
      {filtered.length === 0 && (
        <div className="bg-[#13151e] border border-white/[0.05] rounded-2xl p-12 text-center shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
          <p className="text-white/25">{t('noTickets')}</p>
        </div>
      )}

      {/* ── Kanban Sections ── */}
      {inProgress.length > 0 && (
        <KanbanSection
          title={t('statusInProgress')}
          count={inProgress.length}
          dotColor="bg-blue-400"
          tickets={inProgress}
          locale={locale}
          t={t}
        />
      )}

      {open.length > 0 && (
        <KanbanSection
          title={t('statusOpen')}
          count={open.length}
          dotColor="bg-emerald-400"
          tickets={open}
          locale={locale}
          t={t}
        />
      )}

      {closed.length > 0 && (
        <KanbanSection
          title={t('statusClosed')}
          count={closed.length}
          dotColor="bg-zinc-500"
          tickets={closed}
          locale={locale}
          t={t}
        />
      )}
    </div>
  )
}

/* ─── Kanban Section ─── */

function KanbanSection({
  title,
  count,
  dotColor,
  tickets,
  locale,
  t,
}: {
  title: string
  count: number
  dotColor: string
  tickets: TicketData[]
  locale: string
  t: ReturnType<typeof useTranslations>
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-3">
        <span className={`w-2 h-2 rounded-full ${dotColor}`} />
        <h2 className="text-[11px] font-bold text-white/40 uppercase tracking-[0.12em]">
          {title}
        </h2>
        <span className="text-[10px] font-semibold text-white/20 bg-white/[0.04] px-2 py-0.5 rounded-md tabular-nums">
          {count}
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} locale={locale} t={t} />
        ))}
      </div>
    </div>
  )
}
