import { getTranslations } from "next-intl/server"
import { PortfolioHero }     from "./components/portfolio-hero"
import { PortfolioShowcase } from "./components/portfolio-showcase"
import { PortfolioProcess }  from "./components/portfolio-process"
import { PortfolioCTA }      from "./components/portfolio-cta"
import { AboutBackground }   from "@/components/sections/about/about-background"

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
        {/* 1. Hero — SplitText chars + 3D grid con parallax scroll */}
        <PortfolioHero />

        {/* 2. Showcase — cada proyecto como sección editorial full-width */}
        <PortfolioShowcase />

        {/* 3. Process — las 4 fases con stagger y connectors */}
        <PortfolioProcess />

        {/* 4. CTA — cierre dramático con SplitText + stats grid */}
        <PortfolioCTA />
      </div>
    </main>
  )
}
