import { getTranslations } from "next-intl/server"
import { ProjectsHero } from "@/components/sections/projects/projects-hero"
import { ProjectsSpotlight } from "@/components/sections/projects/projects-spotlight"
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
      {/* Background Reused from About to maintain consistency as requested */}
      <AboutBackground />

      {/* Content wrapper with higher z-index */}
      <div className="relative z-10">
        <ProjectsHero />
        <div className="h-[20vh]" /> {/* Spacer between Hero and Spotlight */}
        <ProjectsSpotlight />
      </div>
    </main>
  )
}
