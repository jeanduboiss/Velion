"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { ArrowRight } from "lucide-react"
import { VelionCard } from "@/components/dashboard/velion-card"

interface QuickActionLink {
  href: string
  title: string
  description?: string
}

interface QuickActionsProps {
  links: QuickActionLink[]
}

export function QuickActions({ links }: QuickActionsProps) {
  const t = useTranslations("dashboard.overview")

  return (
    <VelionCard className="p-4 sm:p-6">
      <p className="text-[10px] uppercase tracking-[0.12em] text-white/25 mb-5">
        {t("quickActions")}
      </p>

      <div className="flex flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0 hover:border-white/[0.08] transition-colors"
          >
            <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
              {link.title}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-white/0 group-hover:text-[#ff5500] transition-all group-hover:translate-x-0.5 shrink-0 ml-4" />
          </Link>
        ))}
      </div>
    </VelionCard>
  )
}
