import { getTranslations } from "next-intl/server"
import { PortfolioHero } from "./components/portfolio-hero"
import { PortfolioCards } from "./components/portfolio-cards"
import { PortfolioCTA } from "./components/portfolio-cta"
import { AboutBackground } from "@/components/sections/about/about-background"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "ProjectsPage.metadata" })
  return {
    title: `${t("title")} | Velion Agency`,
    description: t("description"),
    openGraph: {
      title: `${t("title")} | Velion Agency`,
      description: t("description"),
      images: ["/assets/logos/Velion-01.svg"],
    },
  }
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  await params
  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <AboutBackground />
      <div className="relative z-10">
        <PortfolioHero />
        <PortfolioCards />
        <PortfolioCTA />
      </div>
    </main>
  )
}
