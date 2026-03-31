import { getTranslations } from "next-intl/server"
import { AboutHero } from "@/components/sections/about/about-hero"
import { AboutManifesto } from "@/components/sections/about/about-manifesto"
import { AboutTeam } from "@/components/sections/about/about-team"
import { AboutBackground } from "@/components/sections/about/about-background"
import dynamic from "next/dynamic"

// Dynamic imports for optimization
const AboutAchievements = dynamic(
  () => import("@/components/sections/about/about-achievements").then(mod => mod.AboutAchievements),
  { ssr: true }
)
const AboutCTA = dynamic(
  () => import("@/components/sections/about/about-cta").then(mod => mod.AboutCTA),
  { ssr: true }
)

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "About.hero" })

  return {
    title: `${t("title")} | Velion Agency`,
    description: t("subtitle"),
    openGraph: {
      title: `${t("title")} | Velion Agency`,
      description: t("subtitle"),
      images: ["/assets/logos/Velion-01.svg"],
    },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  // Await params even if not explicitly used in props to follow Next.js 15 standards
  await params

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      {/* Animated Background like Home Page */}
      <AboutBackground />

      {/* Content wrapper with higher z-index */}
      <div className="relative z-10">
        <AboutHero />
        <AboutManifesto />
        <AboutTeam />
        <AboutAchievements />
        <AboutCTA />
      </div>
    </main>
  )
}
