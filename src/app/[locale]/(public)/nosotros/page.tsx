import { getTranslations } from "next-intl/server"
import { preconnect } from "react-dom"
import { PageHero } from "@/components/sections/page-hero"
import { AboutBackground } from "@/components/sections/about/about-background"
import { AboutPillars } from "@/components/sections/about/about-pillars"
import { AboutBento } from "@/components/sections/about/about-bento"
import { AboutStack } from "@/components/sections/about/about-stack"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "About.hero" })

  return {
    title: `${t("title")} | Velion Studio`,
    description: t("subtitle"),
    openGraph: {
      title: `${t("title")} | Velion Studio`,
      description: t("subtitle"),
      images: ["/assets/logos/Velion-01.svg"],
    },
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "About.hero" })
  preconnect("https://cdn.jsdelivr.net", { crossOrigin: "anonymous" })

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <AboutBackground />
      <PageHero
        eyebrow={t("tag")}
        title={t("headlineLine1")}
        titleAccent={t("headlineLine2")}
        scrollLabel={t("scroll")}
      />
      <AboutPillars />
      <AboutBento />
      <AboutStack />
    </main>
  )
}
