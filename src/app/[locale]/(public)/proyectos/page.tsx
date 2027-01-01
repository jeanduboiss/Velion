import { Suspense } from "react"
import { setRequestLocale } from "next-intl/server"
import { ContactBand } from "@/components/site/contact-band"
import { PageIntro } from "@/components/site/page-intro"
import { ProjectBrowser } from "@/components/site/project-browser"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/proyectos", ...getSite(locale).meta.projects })
}

export default async function ProjectsPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    return (
        <>
            <PageIntro title={copy.projects.pageTitle} intro={copy.projects.pageIntro} className="lg:pb-14" />
            <div className="wrap pb-28">
                <Suspense fallback={<div className="min-h-screen" />}>
                    <ProjectBrowser copy={copy.projects} locale={locale} />
                </Suspense>
            </div>
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
