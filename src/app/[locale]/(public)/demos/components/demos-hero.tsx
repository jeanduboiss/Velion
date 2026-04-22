"use client"

import { useTranslations } from "next-intl"
import { PageHero } from "@/components/sections/page-hero"

export function DemosHero() {
    const t = useTranslations("DemosPage.hero")

    return (
        <PageHero
            eyebrow={t("eyebrow")}
            title={t("headlineLine1")}
            titleAccent={`${t("headlineLine2")} ${t("headlineLine3")}`}
            scrollLabel={t("scrollCta")}
            variant="showcase"
        />
    )
}
