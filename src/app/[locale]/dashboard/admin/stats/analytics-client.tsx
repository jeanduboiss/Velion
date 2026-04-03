"use client"

import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import {
  AreaChart,
  Area,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"
import {
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  Sparkles,
  Radio,
} from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type {
  AnalyticsMetric,
  FunnelStep,
  Signal,
  EventRow,
} from "@/lib/actions/stats"

interface AnalyticsClientProps {
  metrics: AnalyticsMetric[]
  funnel: FunnelStep[]
  signals: Signal[]
  events: EventRow[]
}

// --- Constants ---

const METRIC_EMOJIS: Record<string, string> = {
  revenue: "\u{1F4B0}",
  activeUsers: "\u{1F465}",
  activeProjects: "\u{1F4C1}",
  openTickets: "\u{1F3AB}",
}

const SPARK_COLORS: Record<string, string> = {
  revenue: "#ff7a2e",
  activeUsers: "#f97316",
  activeProjects: "#fb923c",
  openTickets: "#fbbf24",
}

const SIGNAL_STYLES: Record<string, { dot: string; bg: string }> = {
  success: { dot: "bg-emerald-400", bg: "bg-emerald-400/5" },
  warning: { dot: "bg-amber-400", bg: "bg-amber-400/5" },
  error: { dot: "bg-red-400", bg: "bg-red-400/5" },
  info: { dot: "bg-[#ff7a2e]", bg: "bg-[#ff7a2e]/5" },
}

// --- Helpers ---

function formatValue(value: number, prefix?: string): string {
  if (prefix === "$") {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}k`
    return `$${value.toLocaleString()}`
  }
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`
  return value.toString()
}

function timeAgo(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "now"
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  return `${days}d`
}

function formatDateRange(): string {
  const now = new Date()
  const start = new Date(now.getTime() - 30 * 86400000)
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  return `${fmt(start)} \u2013 ${fmt(now)}, ${now.getFullYear()}`
}

// --- Live Badge ---

function LiveBadge({ className = "" }: { className?: string }) {
  const t = useTranslations("dashboard.metrics.pulse")
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      <span className="text-[11px] font-semibold text-emerald-400 tracking-widest">
        {t("live")}
      </span>
    </div>
  )
}

// --- KPI Card (sparklines stay raw — they're decorative, 60px tall, no tooltip needed) ---

function KpiCard({
  metric,
  wide = false,
}: {
  metric: AnalyticsMetric
  wide?: boolean
}) {
  const t = useTranslations("dashboard.metrics")
  const color = SPARK_COLORS[metric.key] || "#ff7a2e"
  const emoji = METRIC_EMOJIS[metric.key] || ""
  const isPositive = metric.delta >= 0
  const chartData = metric.sparkline.map((v, i) => ({ i, v }))

  return (
    <div
      className={`
        relative bg-[#141414] border border-white/[0.05] rounded-xl
        hover:bg-[#181818] hover:-translate-y-0.5
        transition-all duration-200 cursor-default overflow-hidden
        shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]
        ${wide ? "sm:col-span-2" : "col-span-1"}
      `}
    >
      <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div
        className={`absolute top-0 right-0 ${wide ? "w-[180px] h-[80px]" : "w-[120px] h-[60px]"} opacity-60`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient
                id={`pulse-grad-${metric.key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="i" hide />
            <YAxis hide domain={["dataMin", "dataMax"]} />
            <Area
              type="monotone"
              dataKey="v"
              stroke={color}
              strokeWidth={1.5}
              fill={`url(#pulse-grad-${metric.key})`}
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="relative z-10 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">{emoji}</span>
          <span className="text-[11px] font-medium text-white/35 tracking-[0.12em]">
            {t(metric.key as Parameters<typeof t>[0])}
          </span>
        </div>

        <div className="flex items-end gap-3">
          <span
            className={`font-bold text-white tracking-tight leading-none ${wide ? "text-[36px]" : "text-[28px]"}`}
          >
            {formatValue(metric.value, metric.prefix)}
          </span>
          <div
            className={`flex items-center gap-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-md mb-1 ${
              isPositive
                ? "text-emerald-400 bg-emerald-400/10"
                : "text-red-400 bg-red-400/10"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {Math.abs(metric.delta)}%
          </div>
        </div>

        <p className="text-[12px] text-white/25 mt-2">
          {t(`kpiSubtext.${metric.key}` as Parameters<typeof t>[0])}
        </p>
      </div>
    </div>
  )
}

// --- Activity Trend (shadcn Bar Chart - Interactive) ---

function ActivityTrend({ metrics }: { metrics: AnalyticsMetric[] }) {
  const t = useTranslations("dashboard.metrics.trend")
  const [activeChart, setActiveChart] = useState<"users" | "projects" | "tickets">("users")

  const usersData = metrics.find((m) => m.key === "activeUsers")?.sparkline ?? []
  const projectsData = metrics.find((m) => m.key === "activeProjects")?.sparkline ?? []
  const ticketsData = metrics.find((m) => m.key === "openTickets")?.sparkline ?? []

  const len = Math.max(usersData.length, projectsData.length, ticketsData.length, 1)

  const chartData = Array.from({ length: len }, (_, i) => {
    const date = new Date(Date.now() - (len - 1 - i) * 86400000)
    return {
      date: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      users: usersData[i] ?? 0,
      projects: projectsData[i] ?? 0,
      tickets: ticketsData[i] ?? 0,
    }
  })

  const chartConfig = {
    users: { label: t("users"), color: "#f97316" },
    projects: { label: t("projects"), color: "#fb923c" },
    tickets: { label: t("tickets"), color: "#fbbf24" },
  } satisfies ChartConfig

  const totals = useMemo(
    () => ({
      users: usersData.reduce((a, b) => a + b, 0),
      projects: projectsData.reduce((a, b) => a + b, 0),
      tickets: ticketsData.reduce((a, b) => a + b, 0),
    }),
    [usersData, projectsData, ticketsData]
  )

  return (
    <div className="relative bg-[#141414] border border-white/[0.05] rounded-xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      {/* Header */}
      <div className="flex flex-col sm:flex-row">
        {/* Title + description */}
        <div className="flex-1 px-6 py-5 border-b sm:border-b-0 sm:border-r border-white/[0.05]">
          <h3 className="text-[15px] font-semibold text-white">{t("title")}</h3>
          <p className="text-[13px] text-white/30 mt-0.5">{t("subtitle")}</p>
        </div>

        {/* Metric selectors */}
        {(["users", "projects", "tickets"] as const).map((key) => (
          <button
            key={key}
            onClick={() => setActiveChart(key)}
            className={`relative flex flex-1 flex-col items-center justify-center gap-1 px-6 py-4 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/[0.05] transition-colors ${
              activeChart === key
                ? "bg-white/[0.04]"
                : "hover:bg-white/[0.02]"
            }`}
          >
            {activeChart === key && (
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ backgroundColor: chartConfig[key].color }}
              />
            )}
            <span className="text-[12px] text-white/40">
              {chartConfig[key].label}
            </span>
            <span className="text-[28px] font-bold text-white leading-none tabular-nums tracking-tight">
              {totals[key].toLocaleString()}
            </span>
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="px-6 pt-4 pb-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 4, right: 0, bottom: 0, left: -20 }}
          >
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fontSize: 11, fill: "rgba(255,255,255,0.2)" }}
              minTickGap={32}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="bg-[#1a1a1a] border-white/[0.08] text-white shadow-2xl rounded-lg"
                  labelClassName="text-white/50"
                  nameKey={activeChart}
                />
              }
            />
            <Bar
              dataKey={activeChart}
              fill={`var(--color-${activeChart})`}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  )
}

// --- Funnel ---

function FunnelSection({ funnel }: { funnel: FunnelStep[] }) {
  const t = useTranslations("dashboard.metrics.funnel")
  const maxValue = funnel[0]?.value || 1
  const endToEnd = funnel[funnel.length - 1]?.percentage ?? 0

  let insightFrom = ""
  let insightTo = ""
  let insightRate = 0
  if (funnel.length > 1) {
    let maxDrop = 0
    for (let i = 1; i < funnel.length; i++) {
      const drop = funnel[i - 1].percentage - funnel[i].percentage
      if (drop > maxDrop) {
        maxDrop = drop
        insightFrom = t(funnel[i - 1].key as Parameters<typeof t>[0])
        insightTo = t(funnel[i].key as Parameters<typeof t>[0])
        insightRate = funnel[i].percentage
      }
    }
  }

  return (
    <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] lg:col-span-2">
      <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-semibold text-white">{t("title")}</h3>
          <button className="flex items-center gap-1 text-[12px] text-white/30 bg-white/[0.04] px-2 py-0.5 rounded-md hover:bg-white/[0.06] transition-colors">
            {t("allUsers")}
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
        <span className="text-[12px] text-white/25">
          30 {t("days")} &middot; {endToEnd}% {t("endToEnd")}
        </span>
      </div>

      <div className="space-y-5">
        {funnel.map((step, idx) => {
          const barWidth = Math.max((step.value / maxValue) * 100, 3)
          const dropFromPrev =
            idx > 0 ? funnel[idx - 1].percentage - step.percentage : 0

          return (
            <div key={step.key}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-[13px] text-white/60 font-medium">
                    {t(step.key as Parameters<typeof t>[0])}
                  </span>
                  <span className="text-[11px] text-white/20 ml-2">
                    {step.percentage}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold text-white tabular-nums">
                    {step.value.toLocaleString()}
                  </span>
                  {dropFromPrev > 0 && (
                    <span className="text-[10px] text-red-400/60 font-medium">
                      -{dropFromPrev}%
                    </span>
                  )}
                </div>
              </div>
              <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${barWidth}%`,
                    background: `linear-gradient(90deg, #ff7a2e 0%, #ff7a2e${idx === 0 ? "ff" : idx === 1 ? "cc" : idx === 2 ? "99" : "66"} 100%)`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {insightFrom && (
        <div className="mt-6 relative p-[1px] rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#ff7a2e]/20 via-white/[0.04] to-[#ff7a2e]/10 rounded-lg" />
          <div className="relative bg-[#0f0f0f] rounded-lg px-4 py-3 flex items-start gap-3">
            <div className="w-6 h-6 rounded-md bg-[#ff7a2e]/10 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-3.5 h-3.5 accent-gradient-text" />
            </div>
            <p className="text-[12px] text-white/40 leading-relaxed">
              {t("insight", {
                from: insightFrom,
                to: insightTo,
                rate: insightRate.toString(),
              })}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

// --- Signals ---

function SignalsSection({ signals }: { signals: Signal[] }) {
  const t = useTranslations("dashboard.metrics.signals")

  return (
    <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] lg:col-span-1">
      <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-semibold text-white">{t("title")}</h3>
          {signals.length > 0 && (
            <span className="text-[11px] font-semibold text-white/40 bg-white/[0.06] px-1.5 py-0.5 rounded-md tabular-nums">
              {signals.length}
            </span>
          )}
        </div>
        <button className="text-[12px] accent-gradient-text opacity-70 hover:text-[#ffaa33] transition-colors">
          {t("viewAll")}
        </button>
      </div>

      {signals.length === 0 ? (
        <p className="text-[13px] text-white/20">{t("noSignals")}</p>
      ) : (
        <div className="space-y-1">
          {signals.map((signal, idx) => {
            const style = SIGNAL_STYLES[signal.type] || SIGNAL_STYLES.info
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 px-3 py-3 rounded-lg ${style.bg} transition-colors`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${style.dot} mt-1.5 shrink-0`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-white/80">
                    {t(`titles.${signal.messageKey}` as Parameters<typeof t>[0])}
                  </p>
                  <p className="text-[12px] text-white/35 mt-0.5">
                    {t(
                      signal.messageKey as Parameters<typeof t>[0],
                      signal.messageArgs
                    )}
                  </p>
                </div>
                <span className="text-[10px] text-white/20 shrink-0 mt-1">
                  {t("detected", { time: timeAgo(signal.time) })}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// --- Event Feed ---

function EventFeed({ events }: { events: EventRow[] }) {
  const t = useTranslations("dashboard.metrics.events")

  const ACTION_STYLES: Record<
    string,
    { dot: string; text: string; bg: string }
  > = {
    create: {
      dot: "bg-emerald-400",
      text: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    update: {
      dot: "bg-[#ff7a2e]",
      text: "text-[#ff7a2e]",
      bg: "bg-[#ff7a2e]/10",
    },
    delete: {
      dot: "bg-red-400",
      text: "text-red-400",
      bg: "bg-red-400/10",
    },
  }

  return (
    <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <LiveBadge />
          <h3 className="text-[15px] font-semibold text-white">
            {t("eventFeed")}
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <Radio className="w-3.5 h-3.5 text-white/20" />
        </div>
      </div>

      {events.length === 0 ? (
        <p className="text-[13px] text-white/20 py-8 text-center">
          {t("noEvents")}
        </p>
      ) : (
        <div className="overflow-x-auto scrollbar-none">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-white/[0.05]">
                <th className="text-left text-[11px] text-white/25 font-medium pb-3 pr-6 tracking-wider">
                  {t("colAction")}
                </th>
                <th className="text-left text-[11px] text-white/25 font-medium pb-3 pr-6 tracking-wider">
                  {t("colUser")}
                </th>
                <th className="text-left text-[11px] text-white/25 font-medium pb-3 pr-6 tracking-wider hidden sm:table-cell">
                  {t("colEntity")}
                </th>
                <th className="text-left text-[11px] text-white/25 font-medium pb-3 pr-6 tracking-wider hidden md:table-cell">
                  {t("colDetail")}
                </th>
                <th className="text-right text-[11px] text-white/25 font-medium pb-3 tracking-wider">
                  {t("colTime")}
                </th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => {
                const actionStyle =
                  ACTION_STYLES[event.action] || ACTION_STYLES.update
                return (
                  <tr
                    key={event.id}
                    className="border-b border-white/[0.03] last:border-0 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3 pr-6">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${actionStyle.dot} shrink-0`}
                        />
                        <span
                          className={`text-[12px] font-medium px-2 py-0.5 rounded ${actionStyle.text} ${actionStyle.bg}`}
                        >
                          {event.action}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-6">
                      <div className="flex items-center gap-2">
                        {event.avatarUrl ? (
                          <img
                            src={event.avatarUrl}
                            alt=""
                            className="w-5 h-5 rounded-full"
                          />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-white/[0.06] flex items-center justify-center text-[10px] text-white/30 font-medium">
                            {event.user.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="text-white/50 truncate max-w-[140px]">
                          {event.user}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-6 hidden sm:table-cell">
                      <span className="text-[11px] text-white/25 bg-white/[0.04] px-2 py-0.5 rounded font-medium">
                        {event.entityType}
                      </span>
                    </td>
                    <td className="py-3 pr-6 hidden md:table-cell">
                      <span className="text-white/20 font-mono text-[11px]">
                        {event.detail.slice(0, 8)}...
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className="text-[12px] text-white/20 tabular-nums">
                        {timeAgo(event.time)}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// --- Main ---

export function AnalyticsClient({
  metrics,
  funnel,
  signals,
  events,
}: AnalyticsClientProps) {
  const t = useTranslations("dashboard.metrics")
  const tp = useTranslations("dashboard.metrics.pulse")
  const [activeRange, setActiveRange] = useState<"7d" | "30d" | "90d">("30d")

  const revenueMetric = metrics.find((m) => m.key === "revenue")
  const otherMetrics = metrics.filter((m) => m.key !== "revenue")

  const ranges = [
    { key: "7d" as const, label: tp("range7d") },
    { key: "30d" as const, label: tp("range30d") },
    { key: "90d" as const, label: tp("range90d") },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-black text-white tracking-tight leading-none">
            Pulse
          </h1>
          <p className="text-[13px] text-white/30 mt-1.5">{tp("subtitle")}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/[0.04] rounded-lg p-0.5">
            {ranges.map((r) => (
              <button
                key={r.key}
                onClick={() => setActiveRange(r.key)}
                className={`px-3 py-1 text-[12px] font-semibold rounded-md transition-all duration-150 ${
                  activeRange === r.key
                    ? "bg-white/[0.08] text-white"
                    : "text-white/30 hover:text-white/50"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <span className="text-[12px] text-white/20 hidden md:inline tabular-nums">
            {formatDateRange()}
          </span>

          <LiveBadge />
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">
        {revenueMetric && <KpiCard metric={revenueMetric} wide />}
        {otherMetrics.map((metric) => (
          <KpiCard key={metric.key} metric={metric} />
        ))}
      </div>

      {/* Activity Trend — shadcn ChartContainer */}
      <ActivityTrend metrics={metrics} />

      {/* Funnel + Signals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <FunnelSection funnel={funnel} />
        <SignalsSection signals={signals} />
      </div>

      {/* Event Feed */}
      <EventFeed events={events} />
    </div>
  )
}
