"use client"

import { parseAsString, useQueryState } from "nuqs"
import type { ProjectItem, SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"
import { ProjectCard } from "./project-card"

const KINDS = ["web", "store", "platform"] as const

/** Project list with its filter kept in the URL (?tipo=), so a filtered view can be shared. */
export function ProjectBrowser({ copy, locale }: { copy: SiteCopy["projects"]; locale: string }) {
    const [kind, setKind] = useQueryState("tipo", parseAsString)
    const visible: ProjectItem[] = kind ? copy.items.filter((item) => item.kind === kind) : copy.items
    const options: [string | null, string][] = [[null, copy.filters.all], ...KINDS.map((key): [string, string] => [key, copy.filters[key]])]

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-6">
                <div role="group" aria-label={copy.filters.label} className="flex flex-wrap gap-2">
                    {options.map(([value, label]) => (
                        <button
                            key={label}
                            type="button"
                            aria-pressed={kind === value}
                            onClick={() => void setKind(value)}
                            className={cn("min-h-11 rounded-full border px-5 text-sm font-bold transition-colors duration-150", kind === value ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink")}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <p aria-live="polite" className="text-sm tabular-nums text-soft">{visible.length} {copy.count}</p>
            </div>
            {visible.length === 0 ? (
                <div className="flex min-h-80 flex-col items-start justify-center gap-5">
                    <p className="t-item">{copy.empty}</p>
                    <button type="button" className="btn btn-line" onClick={() => void setKind(null)}>{copy.clear}</button>
                </div>
            ) : (
                <div className="grid gap-x-10 gap-y-16 pt-12 md:grid-cols-2">
                    {visible.map((project, index) => (
                        <ProjectCard
                            key={project.slug}
                            project={project}
                            locale={locale}
                            heading="h2"
                            sizes="(min-width: 768px) 46vw, 90vw"
                            double={index % 3 === 0}
                            className={index % 3 === 0 ? "md:col-span-2" : undefined}
                            frameClassName={index % 3 === 0 ? "md:aspect-[16/8]" : undefined}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
