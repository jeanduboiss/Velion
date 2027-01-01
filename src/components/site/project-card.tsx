import Image from "next/image"
import Link from "next/link"
import type { ProjectItem } from "@/lib/site/content"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
    project: ProjectItem
    locale: string
    sizes: string
    /** Shows a second capture over the first one. */
    double?: boolean
    className?: string
    frameClassName?: string
    heading?: "h2" | "h3"
}

export function ProjectCard({ project, locale, sizes, double = false, className, frameClassName, heading: Heading = "h3" }: ProjectCardProps) {
    const [main, second] = project.images
    return (
        <Link href={`/${locale}/proyectos/${project.slug}`} className={cn("group block", className)}>
            <span className={cn("relative block aspect-[16/11] overflow-hidden rounded-2xl", frameClassName)} style={{ backgroundColor: project.field }}>
                <Image
                    src={main.src}
                    alt={main.alt}
                    width={main.w}
                    height={main.h}
                    sizes={sizes}
                    className={cn(
                        "absolute rounded-lg shadow-[0_18px_40px_-18px_rgb(0_0_0/0.5)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1.5",
                        double && second ? "left-[7%] top-[10%] w-[70%]" : "inset-0 m-auto w-[84%]"
                    )}
                />
                {double && second && (
                    <Image src={second.src} alt={second.alt} width={second.w} height={second.h} sizes={sizes} className="absolute bottom-[8%] right-[5%] w-[56%] rounded-lg shadow-[0_18px_40px_-14px_rgb(0_0_0/0.65)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-3" />
                )}
            </span>
            <span className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <Heading className="t-item transition-colors duration-150 group-hover:text-accented">{project.name}</Heading>
                <span className="text-sm font-bold">{project.status}</span>
            </span>
            <span className="mt-1.5 block max-w-[52ch] text-soft">{project.line}</span>
        </Link>
    )
}
