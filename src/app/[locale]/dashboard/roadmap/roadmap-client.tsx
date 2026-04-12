"use client"

import { useState, useMemo } from "react"
import { useTranslations } from "next-intl"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"

/* ─── Types ─── */

interface RoadmapItemData {
  id: string
  title: string
  description: string | null
  status: string
  category: string
  start_date: string | null
  end_date: string | null
  sort_order: number
}

interface ProjectWithRoadmap {
  id: string
  project_name: string
  project_slug: string
  items: RoadmapItemData[]
}

/* ─── Constants ─── */

const LABEL_COL_WIDTH = 220
const ROW_HEIGHT = 72

const CATEGORY_BAR_COLORS: Record<string, { bar: string; fill: string; text: string; badge: string }> = {
  feature: {
    bar: "bg-[#ff5500]/20",
    fill: "bg-[#ff5500]",
    text: "text-white",
    badge: "border-[#ff5500]/30 text-[#ff5500]",
  },
  bugfix: {
    bar: "bg-red-500/20",
    fill: "bg-red-500",
    text: "text-white",
    badge: "border-red-500/30 text-red-400",
  },
  improvement: {
    bar: "bg-[#67a0c1]/20",
    fill: "bg-[#67a0c1]",
    text: "text-white",
    badge: "border-[#67a0c1]/30 text-[#67a0c1]",
  },
  maintenance: {
    bar: "bg-zinc-500/20",
    fill: "bg-zinc-500",
    text: "text-white",
    badge: "border-zinc-500/30 text-zinc-400",
  },
}

const STATUS_BADGE: Record<string, string> = {
  planned: "border-zinc-500/30 text-zinc-400",
  in_progress: "border-[#e87121]/30 text-[#e87121]",
  completed: "border-emerald-500/30 text-emerald-400",
  cancelled: "border-red-500/30 text-red-400",
}

/* ─── Date Helpers ─── */

function stripTime(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function parseDate(s: string): Date {
  const [y, m, d] = s.split("T")[0].split("-").map(Number)
  return new Date(y, m - 1, d)
}

function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / (86400000))
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

function computeProgress(start: Date, end: Date, today: Date, status: string): number {
  if (status === "completed") return 100
  if (status === "cancelled" || status === "planned") return 0
  const total = daysBetween(start, end)
  if (total <= 0) return 0
  const elapsed = daysBetween(start, today)
  return clamp(Math.round((elapsed / total) * 100), 0, 100)
}

function isWeekend(d: Date): boolean {
  const day = d.getDay()
  return day === 0 || day === 6
}

function capitalize(s: string): string {
  return s.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")
}

/* ─── Component ─── */

export function RoadmapClient({
  projects,
  locale,
}: {
  projects: ProjectWithRoadmap[]
  locale: string
}) {
  const t = useTranslations("dashboard.roadmap")
  const [selectedProject, setSelectedProject] = useState(projects[0]?.id ?? "")
  const [statusFilter, setStatusFilter] = useState("all")

  const today = useMemo(() => stripTime(new Date()), [])
  const [viewStart, setViewStart] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )

  /* Días del mes visible */
  const visibleDays = new Date(viewStart.getFullYear(), viewStart.getMonth() + 1, 0).getDate()

  const project = projects.find((p) => p.id === selectedProject)
  const items = project?.items ?? []
  const filteredItems = items.filter(
    (item) => statusFilter === "all" || item.status === statusFilter
  )

  /* Day columns */
  const dayColumns = useMemo(() => {
    return Array.from({ length: visibleDays }, (_, i) => {
      const d = new Date(viewStart)
      d.setDate(d.getDate() + i)
      return d
    })
  }, [viewStart, visibleDays])

  const viewEnd = dayColumns[dayColumns.length - 1]

  /* Month header spans */

  /* Today column index */
  const todayIndex = useMemo(() => {
    const diff = daysBetween(viewStart, today)
    return diff >= 0 && diff < visibleDays ? diff : null
  }, [viewStart, today, visibleDays])

  /* Navigation */
  function navigatePrev() {
    setViewStart((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }
  function navigateNext() {
    setViewStart((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }
  function navigateToday() {
    setViewStart(new Date(today.getFullYear(), today.getMonth(), 1))
  }

  /* Bar computation for an item */
  function getBarInfo(item: RoadmapItemData) {
    if (!item.start_date) return null

    const start = parseDate(item.start_date)
    const end = item.end_date
      ? parseDate(item.end_date)
      : new Date(start.getFullYear(), start.getMonth(), start.getDate() + 14)

    const barStartIdx = daysBetween(viewStart, start)
    const barEndIdx = daysBetween(viewStart, end)

    // Fully outside visible range
    if (barEndIdx < 0 || barStartIdx >= visibleDays) return null

    const clampedStart = clamp(barStartIdx, 0, visibleDays - 1)
    const clampedEnd = clamp(barEndIdx, 0, visibleDays - 1)

    const progress = computeProgress(start, end, today, item.status)

    return { clampedStart, clampedEnd, progress, start, end }
  }

  /* Category legend data */
  const categoryEntries = Object.entries(CATEGORY_BAR_COLORS)

  return (
    <TooltipProvider delayDuration={150}>
      <div className="space-y-4 w-full">
        {/* ─── Toolbar ─── */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
          {/* Filters */}
          {projects.length > 1 && (
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-full sm:w-[200px] bg-[#1c1c1c] border-white/[0.06] h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.project_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <div className="flex gap-0 border-b border-white/[0.06] overflow-x-auto scrollbar-none -mx-1 px-1">
            {[
              { value: "all", label: t("allStatuses"), dot: null },
              { value: "planned", label: t("statusPlanned"), dot: "bg-zinc-500" },
              { value: "in_progress", label: t("statusInProgress"), dot: "bg-[#e87121]" },
              { value: "completed", label: t("statusCompleted"), dot: "bg-emerald-500" },
              { value: "cancelled", label: t("statusCancelled"), dot: "bg-red-500" },
            ].map(({ value, label, dot }) => (
              <button
                key={value}
                onClick={() => setStatusFilter(value)}
                className={`flex items-center px-3 sm:px-4 py-2.5 text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-all border-b-2 -mb-px shrink-0 ${
                  statusFilter === value
                    ? 'border-[#ff7a2e] text-white'
                    : 'border-transparent text-white/35 hover:text-white/60'
                }`}
              >
                {dot && <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5 shrink-0", dot)} />}
                {label}
              </button>
            ))}
          </div>

          {/* Spacer */}
          <div className="hidden sm:block flex-1" />

          {/* Navigation */}
          <div className="flex items-center gap-1 self-end sm:self-auto">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/[0.06]"
              onClick={navigatePrev}
              title={t("previousMonth")}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-3 text-xs font-medium text-[#ff5500] hover:bg-[#ff5500]/10 hover:text-[#ff5500] capitalize min-w-[140px] justify-center"
              onClick={navigateToday}
              title={t("today")}
            >
              <CalendarDays className="h-3.5 w-3.5 mr-1.5 shrink-0" />
              {viewStart.toLocaleDateString(locale, { month: "long", year: "numeric" })}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white/40 hover:text-white hover:bg-white/[0.06]"
              onClick={navigateNext}
              title={t("nextMonth")}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* ─── Gantt Chart ─── */}
        {filteredItems.length === 0 ? (
          <div className="relative bg-[#1c1c1c] border border-white/[0.06] rounded-xl p-8 md:p-12 text-center shadow-[0_0_40px_8px_rgba(0,0,0,0.8)] overflow-hidden">
            <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none" />
            <CalendarDays className="h-8 w-8 text-white/20 mx-auto mb-3" />
            <p className="text-white/40 text-sm">{t("noItems")}</p>
          </div>
        ) : (
          <div className="relative w-full bg-[#1c1c1c] border border-white/[0.06] rounded-xl overflow-hidden shadow-[0_0_40px_8px_rgba(0,0,0,0.8)]">
            <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-20" />
            <div className="overflow-x-auto">
              {/* Grid container */}
              <div
                className="relative"
                style={{
                  display: "grid",
                  gridTemplateColumns: `${LABEL_COL_WIDTH}px repeat(${visibleDays}, 1fr)`,
                  gridTemplateRows: `auto repeat(${filteredItems.length}, 1fr)`,
                  minHeight: "calc(100vh - 340px)",
                  minWidth: `${LABEL_COL_WIDTH + visibleDays * 36}px`,
                }}
              >
                {/* ── Day header row ── */}
                <div className="sticky top-0 left-0 z-30 bg-[#1c1c1c] border-b border-white/[0.06] px-3 py-2 text-xs text-white/40 font-semibold uppercase tracking-wider flex items-center">
                  {t("itemColumn")}
                </div>
                {dayColumns.map((d, i) => {
                  const isToday = todayIndex === i
                  const weekend = isWeekend(d)
                  return (
                    <div
                      key={i}
                      className={cn(
                        "sticky top-0 z-10 border-b border-white/[0.06] border-l border-l-white/[0.04] flex flex-col items-center justify-center py-1.5 text-center",
                        isToday ? "bg-[#ff5500]/[0.08]" : weekend ? "bg-white/[0.01]" : "bg-[#1c1c1c]"
                      )}
                    >
                      <span className={cn(
                        "text-[11px] font-semibold leading-none mb-0.5",
                        isToday
                          ? "bg-[#ff5500] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]"
                          : weekend ? "text-white/20" : "text-white/40"
                      )}>
                        {d.getDate()}
                      </span>
                      <span className={cn(
                        "text-[9px] uppercase leading-none",
                        isToday ? "text-[#ff5500]" : weekend ? "text-white/15" : "text-white/25"
                      )}>
                        {d.toLocaleDateString(locale, { weekday: "short" }).slice(0, 3)}
                      </span>
                    </div>
                  )
                })}

                {/* ── Item rows ── */}
                {filteredItems.map((item) => {
                  const bar = getBarInfo(item)
                  const catColors = CATEGORY_BAR_COLORS[item.category] ?? CATEGORY_BAR_COLORS.feature
                  const statusBadge = STATUS_BADGE[item.status] ?? STATUS_BADGE.planned
                  const isCancelled = item.status === "cancelled"

                  return (
                    <div key={item.id} className="contents group">
                      {/* Label cell */}
                      <div className="border-b border-white/[0.04] p-4 flex flex-col justify-center gap-1.5 bg-[#1c1c1c] group-hover:bg-white/[0.02] transition-colors sticky left-0 z-20" style={{ minHeight: ROW_HEIGHT }}>
                        <p className={cn(
                          "text-sm text-white font-medium truncate max-w-[200px]",
                          isCancelled && "line-through opacity-50"
                        )}>
                          {item.title}
                        </p>
                        <div className="flex gap-1">
                          <Badge variant="outline" className={cn("text-[9px] px-1.5 py-0", statusBadge)}>
                            {t(`status${capitalize(item.status)}` as Parameters<typeof t>[0])}
                          </Badge>
                          <Badge variant="outline" className={cn("text-[9px] px-1.5 py-0", catColors.badge)}>
                            {t(`category${capitalize(item.category)}` as Parameters<typeof t>[0])}
                          </Badge>
                        </div>
                      </div>

                      {/* Timeline cells */}
                      {dayColumns.map((d, colIdx) => {
                        const isInBar = bar && colIdx >= bar.clampedStart && colIdx <= bar.clampedEnd
                        const isBarStart = bar && colIdx === bar.clampedStart
                        const isBarEnd = bar && colIdx === bar.clampedEnd
                        const isToday = todayIndex === colIdx
                        const weekend = isWeekend(d)

                        // Progress fill: only fill cells up to progress%
                        const barLen = bar ? bar.clampedEnd - bar.clampedStart + 1 : 0
                        const cellPosInBar = bar ? colIdx - bar.clampedStart : 0
                        const fillThreshold = bar ? Math.round((bar.progress / 100) * barLen) : 0
                        const isFilled = bar ? cellPosInBar < fillThreshold : false

                        return (
                          <div
                            key={colIdx}
                            className={cn(
                              "border-b border-white/[0.04] border-l border-l-white/[0.04] relative",
                              isToday && "bg-[#ff5500]/[0.04]",
                              weekend && !isToday && "bg-white/[0.01]",
                              !isInBar && "group-hover:bg-white/[0.02]"
                            )}
                            style={{ minHeight: ROW_HEIGHT }}
                          >
                            {/* Bar segment */}
                            {isInBar && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div
                                    className={cn(
                                      "absolute inset-y-2 inset-x-0",
                                      isFilled ? catColors.fill : catColors.bar,
                                      isFilled ? "opacity-80" : "opacity-100",
                                      isBarStart && "rounded-l-md ml-1",
                                      isBarEnd && "rounded-r-md mr-1",
                                      isCancelled && "opacity-30",
                                      "transition-opacity hover:opacity-100 cursor-default"
                                    )}
                                  >
                                    {/* Progress % on last cell only */}
                                    {isBarEnd && bar && (
                                      <span
                                        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white pointer-events-none"
                                        style={{ textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}
                                      >
                                        {bar.progress}%
                                      </span>
                                    )}
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent
                                  side="top"
                                  className="bg-[#1c1c1c] border-white/[0.08] shadow-xl max-w-[280px] p-3"
                                >
                                  <p className="font-semibold text-white text-sm mb-1">{item.title}</p>
                                  {item.description && (
                                    <p className="text-white/50 text-xs mb-2 line-clamp-2">
                                      {item.description}
                                    </p>
                                  )}
                                  <div className="flex items-center gap-3 text-[10px] text-white/40">
                                    {bar && (
                                      <span>
                                        {bar.start.toLocaleDateString(locale, { month: "short", day: "numeric" })}
                                        {" — "}
                                        {bar.end.toLocaleDateString(locale, { month: "short", day: "numeric" })}
                                      </span>
                                    )}
                                    <span className="text-[#ff5500] font-semibold">
                                      {bar?.progress}% {t("complete")}
                                    </span>
                                  </div>
                                </TooltipContent>
                              </Tooltip>
                            )}

                            {/* Today line */}
                            {isToday && (
                              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-px w-0.5 border-l-2 border-dashed border-[#ff5500]/40 z-10 pointer-events-none" />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ─── Legend ─── */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/40">
          {categoryEntries.map(([key, val]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className={cn("w-2.5 h-2.5 rounded-sm", val.fill)} />
              <span>{t(`category${capitalize(key)}` as Parameters<typeof t>[0])}</span>
            </div>
          ))}
          <div className="w-px h-3 bg-white/10 self-center" />
          {Object.entries(STATUS_BADGE).map(([key]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className={cn(
                "w-2.5 h-2.5 rounded-sm border",
                key === "planned" && "border-zinc-500/50 bg-transparent",
                key === "in_progress" && "border-[#e87121]/50 bg-[#e87121]/30",
                key === "completed" && "border-emerald-500/50 bg-emerald-500/50",
                key === "cancelled" && "border-red-500/50 bg-red-500/20 relative overflow-hidden",
              )}>
                {key === "cancelled" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-px bg-red-400/60 rotate-45" />
                  </div>
                )}
              </div>
              <span>{t(`status${capitalize(key)}` as Parameters<typeof t>[0])}</span>
            </div>
          ))}
        </div>
      </div>
    </TooltipProvider>
  )
}
