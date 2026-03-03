"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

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

const STATUS_COLORS: Record<string, { bg: string; bar: string; text: string }> = {
  planned: { bg: "bg-zinc-500/10", bar: "bg-zinc-500", text: "text-zinc-400" },
  in_progress: { bg: "bg-blue-500/10", bar: "bg-blue-500", text: "text-blue-400" },
  completed: { bg: "bg-emerald-500/10", bar: "bg-emerald-500", text: "text-emerald-400" },
  cancelled: { bg: "bg-red-500/10", bar: "bg-red-500/50", text: "text-red-400" },
}

const CATEGORY_COLORS: Record<string, string> = {
  feature: "border-purple-500/30 text-purple-400",
  bugfix: "border-red-500/30 text-red-400",
  improvement: "border-blue-500/30 text-blue-400",
  maintenance: "border-zinc-500/30 text-zinc-400",
}

function capitalize(s: string): string {
  return s.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")
}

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

  const project = projects.find((p) => p.id === selectedProject)
  const items = project?.items ?? []

  const filteredItems = items.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false
    return true
  })

  // Calculate timeline range
  const now = new Date()
  const dates = filteredItems
    .flatMap((item) => [item.start_date, item.end_date])
    .filter(Boolean)
    .map((d) => new Date(d!))

  const minDate = dates.length > 0 ? new Date(Math.min(...dates.map((d) => d.getTime()))) : new Date(now.getFullYear(), now.getMonth(), 1)
  const maxDate = dates.length > 0 ? new Date(Math.max(...dates.map((d) => d.getTime()))) : new Date(now.getFullYear(), now.getMonth() + 6, 0)

  // Generate month headers
  const months: { label: string; start: Date; end: Date }[] = []
  const current = new Date(minDate.getFullYear(), minDate.getMonth(), 1)
  while (current <= maxDate) {
    const monthEnd = new Date(current.getFullYear(), current.getMonth() + 1, 0)
    months.push({
      label: current.toLocaleDateString(locale, { month: "short", year: "2-digit" }),
      start: new Date(current),
      end: monthEnd,
    })
    current.setMonth(current.getMonth() + 1)
  }
  if (months.length === 0) {
    months.push({
      label: now.toLocaleDateString(locale, { month: "short", year: "2-digit" }),
      start: new Date(now.getFullYear(), now.getMonth(), 1),
      end: new Date(now.getFullYear(), now.getMonth() + 1, 0),
    })
  }

  const totalDays = Math.max(1, (maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24))

  function getBarStyle(item: RoadmapItemData) {
    if (!item.start_date) return { left: "0%", width: "100%" }
    const start = new Date(item.start_date)
    const end = item.end_date ? new Date(item.end_date) : new Date(start.getTime() + 14 * 24 * 60 * 60 * 1000) // default 2 weeks
    const leftPct = Math.max(0, ((start.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24) / totalDays) * 100)
    const widthPct = Math.max(2, ((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24) / totalDays) * 100)
    return { left: `${leftPct}%`, width: `${Math.min(widthPct, 100 - leftPct)}%` }
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex gap-3">
        {projects.length > 1 && (
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="w-[220px] bg-[#16181f] border-white/[0.06]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.project_name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px] bg-[#16181f] border-white/[0.06]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allStatuses")}</SelectItem>
            <SelectItem value="planned">{t("statusPlanned")}</SelectItem>
            <SelectItem value="in_progress">{t("statusInProgress")}</SelectItem>
            <SelectItem value="completed">{t("statusCompleted")}</SelectItem>
            <SelectItem value="cancelled">{t("statusCancelled")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
          <p className="text-white/40">{t("noItems")}</p>
        </div>
      ) : (
        <div className="bg-[#16181f] border border-white/[0.06] rounded-xl overflow-hidden">
          {/* Month headers */}
          <div className="flex border-b border-white/[0.06]">
            <div className="w-[240px] shrink-0 p-3 text-xs text-white/40 font-semibold uppercase tracking-wider">
              {t("itemColumn")}
            </div>
            <div className="flex-1 flex">
              {months.map((m, i) => (
                <div
                  key={i}
                  className="flex-1 p-3 text-xs text-white/40 text-center border-l border-white/[0.04]"
                >
                  {m.label}
                </div>
              ))}
            </div>
          </div>

          {/* Items */}
          {filteredItems.map((item) => {
            const colors = STATUS_COLORS[item.status] ?? STATUS_COLORS.planned
            const barStyle = getBarStyle(item)

            return (
              <div key={item.id} className="flex border-b border-white/[0.04] last:border-0 hover:bg-white/[0.01]">
                {/* Label */}
                <div className="w-[240px] shrink-0 p-3 space-y-1">
                  <p className="text-sm text-white font-medium truncate">{item.title}</p>
                  <div className="flex gap-1.5">
                    <Badge variant="outline" className={`text-[9px] ${colors.text} border-current/20`}>
                      {t(`status${capitalize(item.status)}` as Parameters<typeof t>[0])}
                    </Badge>
                    <Badge variant="outline" className={`text-[9px] ${CATEGORY_COLORS[item.category] ?? ""}`}>
                      {t(`category${capitalize(item.category)}` as Parameters<typeof t>[0])}
                    </Badge>
                  </div>
                </div>

                {/* Timeline bar */}
                <div className="flex-1 relative py-4 px-2">
                  {/* Month dividers */}
                  {months.map((_, i) => (
                    <div
                      key={i}
                      className="absolute top-0 bottom-0 border-l border-white/[0.04]"
                      style={{ left: `${(i / months.length) * 100}%` }}
                    />
                  ))}

                  {/* Bar */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 h-6 rounded-full ${colors.bar} opacity-80`}
                    style={barStyle}
                    title={`${item.start_date ?? "?"} — ${item.end_date ?? "?"}`}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-white/40">
        {Object.entries(STATUS_COLORS).map(([key, val]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-full ${val.bar}`} />
            <span>{t(`status${capitalize(key)}` as Parameters<typeof t>[0])}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
