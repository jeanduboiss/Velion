import { setRequestLocale } from "next-intl/server"
import { Hero } from "@/components/sections/hero"
import { AboutSection } from "@/components/site/home/about-section"
import { PortfolioSection } from "@/components/site/home/portfolio-section"
import { ProcessSection } from "@/components/site/home/process-section"
import { ProjectsSection } from "@/components/site/home/projects-section"
import { ServicesSection } from "@/components/site/home/services-section"
import { StackSection } from "@/components/site/home/stack-section"
import { ContactBand } from "@/components/site/contact-band"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "", ...getSite(locale).meta.home })
}

export default async function HomePage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    return (
        <>
            <Hero copy={copy} locale={locale} />
            <ServicesSection copy={copy} locale={locale} />
            <ProjectsSection copy={copy} locale={locale} />
            <PortfolioSection copy={copy} locale={locale} />
            <ProcessSection copy={copy} locale={locale} />
            <StackSection copy={copy} />
            <AboutSection copy={copy} locale={locale} />
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
