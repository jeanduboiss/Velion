import { getTranslations } from "next-intl/server"
import { PortfolioHero }     from "./components/portfolio-hero"
import { ProjectsGrid }      from "./components/ProjectsGrid"
import { ProjectTestimonials } from "./components/ProjectTestimonials"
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
        {/* 1. Hero — SplitText chars + 3D grid con carrusel infinito */}
        <PortfolioHero />

        {/* 2. Grid — ClicLab inspired layout with Velion identity */}
        <ProjectsGrid />

        {/* 3. Testimonials — Filtrables por categoría */}
        <ProjectTestimonials />
      </div>
    </main>
  )
}
