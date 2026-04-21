"use client"

import { useTranslations } from "next-intl"
import { PageHero } from "@/components/sections/page-hero"

export function ServicesHero() {
  const t = useTranslations("servicios.hero")
  return (
    <PageHero
      eyebrow={t("eyebrow")}
      title={t("headlineLine1")}
      titleAccent={t("headlineLine2")}
      scrollLabel={t("scrollCta")}
      variant="showcase"
    />
  )
}
