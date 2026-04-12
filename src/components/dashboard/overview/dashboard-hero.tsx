"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import type { ProfileWithRole } from "@/lib/auth/types"
import { VelionCard } from "@/components/dashboard/velion-card"

interface DashboardHeroProps {
  profile: ProfileWithRole
}

function getGreetingKey(): "morning" | "afternoon" | "evening" {
  const hour = new Date().getHours()
  if (hour < 12) return "morning"
  if (hour < 18) return "afternoon"
  return "evening"
}

function getFormattedDate(): string {
  return new Intl.DateTimeFormat("es-PE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date())
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
}

export function DashboardHero({ profile }: DashboardHeroProps) {
  const t = useTranslations("dashboard")
  const greetingKey = getGreetingKey()
  const displayName = profile.full_name?.split(" ")[0] || profile.email || ""
  const formattedDate = getFormattedDate()

  return (
    <VelionCard className="p-8 md:p-10">
      <motion.div
        className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left column */}
        <div className="flex-1 min-w-0">
          <motion.p
            variants={itemVariants}
            className="text-[10px] uppercase tracking-[0.16em] text-white/25 mb-3 font-medium"
          >
            {formattedDate}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-title text-3xl md:text-4xl font-black tracking-tight text-white leading-none mb-4"
          >
            {t(`greeting.${greetingKey}`)},{" "}
            <span className="accent-gradient-text">{displayName}</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-white/40 text-sm leading-relaxed max-w-md"
          >
            {t("overview.heroNarrativePlaceholder")}
          </motion.p>
        </div>

        {/* Right column — decorative accent block */}
        <motion.div
          variants={itemVariants}
          className="shrink-0 lg:w-48 h-20 lg:h-auto relative"
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#ff5500]/[0.08] to-[#ffaa33]/[0.03] border border-white/[0.04]" />
          <div className="relative h-full flex flex-col justify-between p-4">
            <div className="flex gap-1.5">
              {[40, 65, 50, 80, 55, 70, 90].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-[#ff5500]/40 to-[#ffaa33]/20"
                  style={{ height: `${h}%`, alignSelf: "flex-end" }}
                />
              ))}
            </div>
            <p className="text-[10px] text-white/20 uppercase tracking-[0.12em] mt-2">
              Actividad
            </p>
          </div>
        </motion.div>
      </motion.div>
    </VelionCard>
  )
}
