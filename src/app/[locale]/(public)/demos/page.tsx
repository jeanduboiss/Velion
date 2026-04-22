import { DemosPortfolioHero } from "./components/demos-portfolio-hero"
import { DemosExplorer } from "./components/demos-explorer"
import { getDemos } from "@/lib/actions/demos"
import { AboutBackground } from "@/components/sections/about/about-background"

export const metadata = {
  title: "Demos | Velion Agency",
  description:
    "Explora nuestra colección de soluciones digitales listas para desplegar. Ingeniería de alto nivel empaquetada en productos de élite.",
}

export default async function DemosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  
  // Obtenemos las mismas demos que el HOME
  const rawDemos = await getDemos()

  const demos = rawDemos.map((d) => ({
      slug: d.slug,
      industry: d.industry,
      title: d.title as Record<string, string>,
      description: d.description as Record<string, string>,
      features: d.features,
      thumbnail_url: d.thumbnail_url,
      preview_url: d.preview_url,
  }))

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      {/* Fondo cinemático del HOME/About */}
      <AboutBackground />

      <div className="relative z-10">
        {/* Hero inspirado en Proyectos — SplitText + 3D carousel */}
        <DemosPortfolioHero />

        {/* Explorador de Demos con Grid Editorial y filtros Liquid Glass */}
        <DemosExplorer demos={demos} locale={locale} />
      </div>
    </main>
  )
}
