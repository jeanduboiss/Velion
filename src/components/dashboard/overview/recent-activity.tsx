"use client"

import { useTranslations } from "next-intl"
import { VelionCard } from "@/components/dashboard/velion-card"

type ActivityType = "success" | "warning" | "error"

interface ActivityItem {
  id: number
  text: string
  timestamp: string
  type: ActivityType
}

const DOT_COLORS: Record<ActivityType, string> = {
  success: "bg-emerald-400",
  warning: "bg-[#ff5500]",
  error: "bg-red-400",
}

const PLACEHOLDER_ITEMS: ActivityItem[] = [
  { id: 1, text: "Ticket #42 marcado como resuelto", timestamp: "hace 12 min", type: "success" },
  { id: 2, text: "Nueva factura generada — $2,400", timestamp: "hace 1 hora", type: "warning" },
  { id: 3, text: "Entrega de sprint aprobada por el cliente", timestamp: "hace 3 horas", type: "success" },
  { id: 4, text: "Ticket #38 escalado a prioridad alta", timestamp: "hace 5 horas", type: "error" },
  { id: 5, text: "Roadmap actualizado — Q2 2025", timestamp: "ayer", type: "warning" },
  { id: 6, text: "Nuevo comentario en ticket #35", timestamp: "ayer", type: "success" },
  { id: 7, text: "Deploy exitoso a produccion", timestamp: "hace 2 dias", type: "success" },
]

export function RecentActivity() {
  const t = useTranslations("dashboard.overview")

  return (
    <VelionCard className="p-4 sm:p-6">
      <p className="text-[10px] uppercase tracking-[0.12em] text-white/25 mb-5">
        {t("recentActivity")}
      </p>

      <div>
        {PLACEHOLDER_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 py-3 border-b border-white/[0.04] last:border-0"
          >
            <span
              className={`w-2 h-2 rounded-full mt-2 shrink-0 ${DOT_COLORS[item.type]}`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white/60 leading-snug">{item.text}</p>
              <p className="text-[11px] text-white/20 mt-0.5">{item.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </VelionCard>
  )
}
