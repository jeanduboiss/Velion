import { getTranslations } from "next-intl/server"
import { ProcessHero }  from "./components/process-hero"
import { ProcessSteps } from "./components/process-steps"
import { ProcessCTA }   from "./components/process-cta"
import { AboutBackground } from "@/components/sections/about/about-background"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "ProcessPage.metadata" })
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

export default async function ProcessPage({ params }: { params: Promise<{ locale: string }> }) {
  await params
  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <AboutBackground />
      <div className="relative z-10">
        {/* 1. Hero — SplitText chars + parallax scroll */}
        <ProcessHero />

        {/* 2. Steps — 4 editorial sections, one per phase */}
        <ProcessSteps />

        {/* 3. CTA — cierre con SplitText + métricas del proceso */}
        <ProcessCTA />
      </div>
    </main>
  )
}
