import { getTranslations } from "next-intl/server"
import { PageHero }          from "@/components/sections/page-hero"
import { ProjectsGrid }      from "./components/ProjectsGrid"
import { ProjectTestimonials } from "./components/ProjectTestimonials"
import { ShowcaseStaticBackground } from "@/components/layout/showcase-static-background"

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
  const { locale } = await params
  const tHero = await getTranslations({ locale, namespace: "ProjectsPage.hero" })
  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <ShowcaseStaticBackground />
      <div className="relative z-10">
        <PageHero
          eyebrow={tHero("eyebrow")}
          title={tHero("headlineLine1")}
          titleAccent={`${tHero("headlineLine2")} ${tHero("headlineLine3")}`}
          scrollLabel={tHero("scrollCta")}
          variant="showcase"
        />

        {/* 2. Grid — ClicLab inspired layout with Velion identity */}
        <ProjectsGrid />

        {/* 3. Testimonials — Filtrables por categoría */}
        <ProjectTestimonials />
      </div>
    </main>
  )
}
