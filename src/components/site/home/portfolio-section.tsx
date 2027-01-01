import Image from "next/image"
import { findProject, type SiteCopy } from "@/lib/site/content"
import { ArrowLink } from "@/components/site/arrow-link"
import { ConceptScreen } from "./portfolio-screens"
import { PortfolioRail } from "./portfolio-rail"

/** One browser window per sector: a real project where there is one, otherwise a concept that says so. */
export function PortfolioSection({ copy, locale }: { copy: SiteCopy; locale: string }) {
    const { portfolio } = copy
    return (
        <section id="portfolio-section" className="overflow-hidden py-14 lg:py-28">
            <div className="wrap grid gap-5 pb-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16 lg:pb-14">
                <h2 className="t-display rise">{portfolio.title}</h2>
                <p className="t-lead max-w-[46ch] lg:justify-self-end">{portfolio.intro}</p>
            </div>
            <PortfolioRail
                sectors={portfolio.items.map((item) => item.sector)}
                all={{ label: copy.ui.allProjects, href: `/${locale}/proyectos` }}
                labels={portfolio.labels}
            >
                {portfolio.items.map((item, i) => {
                    const project = item.project ? findProject(copy, item.project) : undefined
                    return (
                        <article key={item.sector} data-testid="portfolio-item" data-active={i === 0} className="w-[86%] flex-none snap-start scroll-ml-5 sm:w-[78%] lg:scroll-ml-0">
                            <div className="window overflow-hidden rounded-2xl">
                                <div aria-hidden="true" className="flex h-9 items-center gap-2 bg-[#1b1a1c] px-4 lg:h-11">
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#f05a50]" /><span className="h-2.5 w-2.5 rounded-full bg-[#f0b32e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#35b84a]" />
                                    <span className="mx-auto h-5 w-1/2 rounded-md bg-[#2b292d]" />
                                </div>
                                <div className="relative aspect-[4/3.4] overflow-hidden [container-type:inline-size] sm:aspect-[16/9.6]" style={{ backgroundColor: project?.field }}>
                                    {project
                                        ? <Image src={project.images[0].src} alt={project.images[0].alt} fill sizes="(min-width: 1024px) 58vw, 86vw" className="object-cover object-left-top" />
                                        : <ConceptScreen id={item.screen} labels={item.labels as Record<string, string>} />}
                                </div>
                            </div>
                            <div className="grid gap-x-10 gap-y-3 pt-6 sm:grid-cols-[1fr_auto]">
                                <h3 className="t-section">{item.name}</h3>
                                <p className="font-bold sm:pt-2">{project ? `${portfolio.real}. ${project.status}` : portfolio.concept}</p>
                                <p className="max-w-[56ch] text-lg text-soft">{item.line}</p>
                                <ArrowLink href={`/${locale}${item.href}`} className="self-start justify-self-start">{item.link}</ArrowLink>
                            </div>
                        </article>
                    )
                })}
            </PortfolioRail>
        </section>
    )
}
