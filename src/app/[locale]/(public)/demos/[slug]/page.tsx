import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import { ArrowLink } from "@/components/site/arrow-link"
import { NextLink } from "@/components/site/next-link"
import { PageIntro } from "@/components/site/page-intro"
import { DemoStage } from "@/components/site/demos/demo-stage"
import { findDemo, findService, getSite, nextOf } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
    return getSite("es").demos.items.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
    const { locale, slug } = await params
    const copy = getSite(locale)
    const demo = findDemo(copy, slug)
    if (!demo) return {}
    return pageMetadata({ locale, path: `/demos/${slug}`, title: `${demo.name}, ${copy.ui.concept.toLowerCase()} | Velion`, description: demo.line })
}

export default async function DemoPage({ params }: Props) {
    const { locale, slug } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const demo = findDemo(copy, slug)
    if (!demo) notFound()

    const { demos, ui } = copy
    const service = findService(copy, demo.service)
    const next = nextOf(demos.items, slug)
    return (
        <>
            <PageIntro title={demo.name} intro={demo.line} className="pb-8 pt-28 lg:pb-10 lg:pt-32" parent={{ label: copy.nav.demos, href: `/${locale}/demos`, navLabel: ui.breadcrumb }} />
            <div className="wrap"><DemoStage slug={slug} copy={copy.demoUi} labels={ui} /></div>
            <section className="section wrap grid gap-9 md:grid-cols-2 lg:gap-24">
                <div>
                    <h2 className="t-item pb-4">{demos.shows}</h2>
                    <ul>{demo.shows.map((line) => <li key={line} className="border-t border-ink/12 py-2.5 md:py-4">{line}</li>)}</ul>
                </div>
                <div>
                    <h2 className="t-item pb-4">{demos.real}</h2>
                    <ul>{demo.real.map((line) => <li key={line} className="border-t border-ink/12 py-2.5 md:py-4 text-soft">{line}</li>)}</ul>
                    {service && <ArrowLink href={`/${locale}/servicios/${service.slug}`} className="mt-4">{service.link}</ArrowLink>}
                </div>
            </section>
            <NextLink label={ui.nextDemo} name={next.name} href={`/${locale}/demos/${next.slug}`} />
        </>
    )
}
