import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { ServicesHero } from "./components/services-hero"
import { ServicesStats } from "./components/services-stats"
import { ServicesParallaxReveal } from "./components/services-parallax-reveal"
import { ServicesProcessDeck } from "./components/services-process-deck"
import { ServicesPageWrapper } from "./components/services-page-wrapper"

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
            <ServicesPageWrapper>
                <ServicesHero />
                <ServicesStats />
                <ServicesParallaxReveal />
                <ServicesProcessDeck />
                {/* ServicesCTA temporarily hidden */}
            </ServicesPageWrapper>
        </main>
    )
}
