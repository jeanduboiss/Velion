import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import { Check, Plus } from "lucide-react"
import { ArrowLink } from "@/components/site/arrow-link"
import { ContactBand } from "@/components/site/contact-band"
import { NextLink } from "@/components/site/next-link"
import { PageIntro } from "@/components/site/page-intro"
import { ProjectCard } from "@/components/site/project-card"
import { ServiceScene } from "@/components/site/scenes"
import { findDemo, findProject, findService, getSite, nextOf, type ProjectItem } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"
import { cn } from "@/lib/utils"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
    return getSite("es").services.items.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
    const { locale, slug } = await params
    const service = findService(getSite(locale), slug)
    if (!service) return {}
    return pageMetadata({ locale, path: `/servicios/${slug}`, title: `${service.name} | Velion`, description: `${service.headline}. ${service.summary}` })
}

export default async function ServicePage({ params }: Props) {
    const { locale, slug } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const service = findService(copy, slug)
    if (!service) notFound()

    const { services, ui } = copy
    const next = nextOf(services.items, slug)
    const demo = findDemo(copy, service.demo)
    const projects = service.projects.map((id) => findProject(copy, id)).filter((item): item is ProjectItem => Boolean(item))

    return (
        <>
            <PageIntro title={service.headline} parent={{ label: copy.nav.services, href: `/${locale}/servicios`, navLabel: ui.breadcrumb }}>
                <p className="pt-6 text-xl font-bold text-accented">{service.name}</p>
                <p className="t-lead max-w-[60ch] pt-3">{service.body}</p>
            </PageIntro>
            <div className="wrap"><ServiceScene slug={slug} copy={copy.demoUi.scene} /></div>

            <section className="section wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
                <h2 className="t-section">{services.includes}</h2>
                <dl>
                    {service.includes.map((entry) => (
                        <div key={entry.t} className="grid gap-1 border-t border-ink/12 py-5 sm:grid-cols-2 sm:gap-10">
                            <dt className="text-lg font-bold">{entry.t}</dt>
                            <dd className="text-soft">{entry.d}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="bg-panel/70">
                <div className="wrap section grid gap-12 md:grid-cols-2 lg:gap-20">
                    <div>
                        <h2 className="t-item pb-5">{services.fits}</h2>
                        <ul className="flex flex-col gap-4">
                            {service.fits.map((line) => <li key={line} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none text-accented" />{line}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="t-item pb-5">{services.notFits}</h2>
                        <ul className="flex flex-col gap-4 text-soft">{service.not.map((line) => <li key={line}>{line}</li>)}</ul>
                    </div>
                </div>
            </section>

            {demo && (
                <section className="section wrap grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                    <div>
                        <h2 className="t-section">{services.tryIt}: {demo.name}</h2>
                        <p className="t-lead pt-3">{demo.line} {ui.concept}.</p>
                    </div>
                    <ArrowLink href={`/${locale}/demos/${demo.slug}`} className="lg:justify-self-end">{ui.openDemo}</ArrowLink>
                </section>
            )}

            <section className="wrap border-t border-ink/12 pb-24 pt-16">
                <h2 className="t-section pb-10">{services.related}</h2>
                <div className={cn("grid gap-x-10 gap-y-14 md:grid-cols-2", projects.length === 3 && "lg:grid-cols-3")}>
                    {projects.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} sizes="(min-width: 768px) 45vw, 90vw" />)}
                </div>
            </section>

            <section className="wrap grid gap-8 border-t border-ink/12 py-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:py-24">
                <h2 className="t-section">{services.questions}</h2>
                <div className="border-b border-ink/12">
                    {service.faq.map((item) => (
                        <details key={item.q} className="border-t border-ink/12">
                            <summary className="flex items-center justify-between gap-6 py-5 text-lg font-bold">{item.q}<Plus aria-hidden="true" className="chevron h-5 w-5 flex-none" /></summary>
                            <p className="max-w-[62ch] pb-6 text-soft">{item.a}</p>
                        </details>
                    ))}
                </div>
            </section>
            <NextLink label={ui.nextService} name={next.name} href={`/${locale}/servicios/${next.slug}`} />
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
