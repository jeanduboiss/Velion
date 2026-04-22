import { DemosHero } from "./components/demos-hero"
import { DemosExplorer } from "./components/demos-explorer"
import { getDemos } from "@/lib/actions/demos"
import { ShowcaseStaticBackground } from "@/components/layout/showcase-static-background"

export const metadata = {
    title: "Demos | Velion Studio",
    description:
        "Explora nuestra colección de soluciones digitales listas para desplegar. Ingeniería de alto nivel empaquetada en productos de élite.",
}

export default async function DemosPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params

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
            <ShowcaseStaticBackground />

            <div className="relative z-10">
                <DemosHero />
                <DemosExplorer demos={demos} locale={locale} />
            </div>
        </main>
    )
}
