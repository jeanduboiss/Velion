import { getTranslations } from "next-intl/server"
import { AboutHero } from "@/components/sections/about/about-hero"
import { AboutManifesto } from "@/components/sections/about/about-manifesto"
import { AboutVision } from "@/components/sections/about/about-vision"
import { AboutTeam } from "@/components/sections/about/about-team"
import { AboutBackground } from "@/components/sections/about/about-background"
import dynamic from "next/dynamic"

const AboutAchievements = dynamic(
  () =>
    import("@/components/sections/about/about-achievements").then(
      (mod) => mod.AboutAchievements
    ),
  { ssr: true }
)
const AboutCTA = dynamic(
  () =>
    import("@/components/sections/about/about-cta").then(
      (mod) => mod.AboutCTA
    ),
  { ssr: true }
)

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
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

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await params

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <AboutBackground />

      <div className="relative z-10">
        {/* 1. Hero — giant title reveal */}
        <AboutHero />

        {/* 2. Manifesto / DNA — word-by-word scrub */}
        <AboutManifesto />

        {/* 3. Visión & Misión — split-screen with GSAP */}
        <AboutVision />

        {/* 4. Team — premium cards with 3D tilt */}
        <AboutTeam />

        {/* 5. Stats — animated counters */}
        <AboutAchievements />

        {/* 6. CTA — SplitText animation */}
        <AboutCTA />
      </div>
    </main>
  )
}
