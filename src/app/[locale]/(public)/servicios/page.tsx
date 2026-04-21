import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { ServicesHero } from "./components/services-hero"
import { ServicesStats } from "./components/services-stats"
import { ServicesParallaxReveal } from "./components/services-parallax-reveal"
import { ServicesProcess } from "./components/services-process"
import { ServicesWhy } from "./components/services-why"
import { ServicesCTA } from "./components/services-cta"
import { ShowcaseStaticBackground } from "@/components/layout/showcase-static-background"

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: "servicios.meta" })
    return {
        title: t("title"),
        description: t("description"),
    }
}

export default function ServicesPage() {
    return (
        <main className="relative w-full overflow-x-hidden min-h-screen">
            <ShowcaseStaticBackground />
            <div className="relative z-10">
                <ServicesHero />
                <ServicesStats />
                <ServicesParallaxReveal />
                <ServicesProcess />
                <ServicesWhy />
                <ServicesCTA />
            </div>
        </main>
    )
}
