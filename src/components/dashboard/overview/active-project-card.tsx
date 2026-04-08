"use client"

import { useTranslations } from "next-intl"
import { VelionCard } from "@/components/dashboard/velion-card"

export function ActiveProjectCard() {
  const t = useTranslations("dashboard.overview")

  return (
    <VelionCard className="p-5 sm:p-8 md:p-10">
      <div className="flex flex-col sm:flex-row sm:items-start gap-6">
        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-4">
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/25">
              {t("activeProject")}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] bg-[#ff5500]/[0.12] text-[#ff7a2e] border border-[#ff5500]/[0.15]">
              <span className="w-1 h-1 rounded-full bg-[#ff5500] animate-pulse" />
              En progreso
            </span>
          </div>

          <h2 className="font-title text-xl font-bold text-white mb-5">
            Proyecto Lorem
          </h2>

          {/* Progress */}
          <div className="mb-5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] uppercase tracking-[0.12em] text-white/25">
                {t("progress")}
              </span>
              <span className="text-[10px] text-white/40 font-medium">72%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ff5500] to-[#ffaa33] transition-all duration-700"
                style={{ width: "72%" }}
              />
            </div>
          </div>

          {/* Bottom metrics row */}
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/20 mb-1">
                {t("openTickets")}
              </p>
              <p className="text-sm font-medium text-white/50">3</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/20 mb-1">
                {t("nextDelivery")}
              </p>
              <p className="text-sm font-medium text-white/50">15 Abr</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-white/20 mb-1">
                {t("pendingInvoices")}
              </p>
              <p className="text-sm font-medium text-white/50">1</p>
            </div>
          </div>
        </div>
      </div>
    </VelionCard>
  )
}
