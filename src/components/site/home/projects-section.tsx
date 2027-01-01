import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowRight } from "lucide-react"
import { findProject, type ProjectItem, type SiteCopy } from "@/lib/site/content"
import { ComputerWheel } from "./computer-wheel"

const ORDER = ["sweet-franny", "nuclear", "solugrifos", "victoria-highlanders", "juan-benites", "velion-finance"]

function Computer({ project }: { project: ProjectItem }) {
    const [main, second] = project.images
    return (
        <span className="computer block">
            <span className="computer-head block">
                <span className="computer-screen block" style={{ backgroundColor: project.field }}>
                    <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 62rem, 90vw" className="object-cover object-left-top" />
                    {second && <Image src={second.src} alt="" fill sizes="(min-width: 1024px) 62rem, 90vw" className="swap object-cover object-left-top" />}
                </span>
            </span>
            <span className="computer-neck block" /><span className="computer-foot block" />
        </span>
    )
}

export function ProjectsSection({ copy, locale }: { copy: SiteCopy; locale: string }) {
    const projects = ORDER.map((slug) => findProject(copy, slug)).filter((item): item is ProjectItem => Boolean(item))
    return (
        <section id="projects-section" className="md:pt-10">
            <ComputerWheel
                names={projects.map((project) => project.name)}
                label={copy.projects.title}
                header={<h2 className="wrap t-section pb-6 pt-12 text-center md:pt-24 lg:pb-8">{copy.projects.title}</h2>}
            >
                {projects.map((project, i) => (
                    <li key={project.slug} data-active={i === 0} className="wheel-item" style={{ "--i": i } as CSSProperties}>
                        <Link href={`/${locale}/proyectos/${project.slug}`} className="group block h-full">
                            <Computer project={project} />
                            <span className="caption block px-5 pt-5 text-center">
                                <h3 className="caption-name font-title font-medium inline-flex max-w-full items-center gap-4">{project.name}<ArrowRight aria-hidden="true" className="h-7 w-7 flex-none transition-transform duration-300 group-hover:translate-x-2" /></h3>
                                <span className="mx-auto mt-1 block max-w-[44ch] text-lg text-soft">{project.line} <span className="font-bold text-ink">{project.status}.</span></span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ComputerWheel>
        </section>
    )
}
