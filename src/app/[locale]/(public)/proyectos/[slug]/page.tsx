import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import { ArrowUpRight } from "lucide-react"
import { NextLink } from "@/components/site/next-link"
import { PageIntro } from "@/components/site/page-intro"
import { findProject, findService, getSite, nextOf } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
    return getSite("es").projects.items.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
    const { locale, slug } = await params
    const project = findProject(getSite(locale), slug)
    if (!project) return {}
    return pageMetadata({ locale, path: `/proyectos/${slug}`, title: `${project.name} | Velion`, description: project.line, image: `/site/og/${slug}.jpg` })
}

export default async function ProjectPage({ params }: Props) {
    const { locale, slug } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const project = findProject(copy, slug)
    if (!project) notFound()

    const { projects, ui } = copy
    const { facts } = projects
    const next = nextOf(projects.items, slug)
    const [cover, ...rest] = project.images

    return (
        <article>
            <PageIntro title={project.name} intro={project.line} className="lg:pb-14" parent={{ label: copy.nav.projects, href: `/${locale}/proyectos`, navLabel: ui.breadcrumb }}>
                {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-action mt-8">
                        {ui.visit}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">({ui.newTab})</span>
                    </a>
                )}
            </PageIntro>
            <div className="wrap">
                <div className="rounded-2xl p-[4%]" style={{ backgroundColor: project.field }}>
                    <Image src={cover.src} alt={cover.alt} width={cover.w} height={cover.h} priority sizes="(min-width: 1376px) 1180px, 90vw" className="h-auto w-full rounded-lg shadow-[0_30px_70px_-30px_rgb(0_0_0/0.6)]" />
                </div>
                <dl className="grid gap-x-8 gap-y-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.5fr_1.2fr_1.2fr]">
                    <div><dt className="font-bold">{facts.status}: {project.status}</dt><dd className="max-w-[34ch] pt-1 text-sm text-soft">{project.statusNote}</dd></div>
                    <div><dt className="font-bold">{facts.type}</dt><dd className="pt-1 text-soft">{project.type}</dd></div>
                    <div><dt className="font-bold">{facts.year}</dt><dd className="pt-1 text-soft">{project.year}</dd></div>
                    <div>
                        <dt className="font-bold">{facts.services}</dt>
                        {project.services.map((id) => (
                            <dd key={id} className="pt-1"><Link href={`/${locale}/servicios/${id}`} className="text-soft underline underline-offset-4 hover:text-ink">{findService(copy, id)?.name}</Link></dd>
                        ))}
                    </div>
                    <div><dt className="font-bold">{facts.stack}</dt><dd className="pt-1 text-soft">{project.stack.join(", ")}</dd></div>
                </dl>
            </div>

            <section className="wrap grid gap-12 border-t border-ink/12 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
                <div><h2 className="t-section">{projects.contextTitle}</h2><p className="t-lead max-w-[46ch] pt-5">{project.context}</p></div>
                <div>
                    <h2 className="t-section">{projects.workTitle}</h2>
                    <ul className="pt-5">{project.work.map((line) => <li key={line} className="border-t border-ink/12 py-4 text-lg first:border-t-0 first:pt-0">{line}</li>)}</ul>
                </div>
            </section>

            {(rest.length > 0 || project.video) && (
                <div className="wrap flex flex-col gap-10 pb-24 lg:gap-16">
                    {rest.map((image, index) => (
                        <Image key={image.src} src={image.src} alt={image.alt} width={image.w} height={image.h} sizes="(min-width: 1376px) 1100px, 90vw" className={`h-auto w-full rounded-xl border border-ink/12 lg:w-[86%] ${index % 2 === 0 ? "lg:self-end" : ""}`} />
                    ))}
                    {project.video && (
                        <section>
                            <h2 className="t-section">{projects.videoTitle}</h2>
                            <p className="pb-6 pt-2 text-soft">{projects.videoNote}</p>
                            <video controls muted playsInline preload="none" poster={cover.src} className="aspect-[16/10] w-full rounded-xl bg-black object-contain" aria-label={`${projects.videoTitle}: ${project.name}`}>
                                <source src={project.video} type="video/mp4" />
                            </video>
                        </section>
                    )}
                </div>
            )}
            <NextLink label={ui.nextProject} name={next.name} href={`/${locale}/proyectos/${next.slug}`} />
        </article>
    )
}
