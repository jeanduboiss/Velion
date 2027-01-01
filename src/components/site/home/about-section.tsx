import type { SiteCopy } from "@/lib/site/content"
import { ArrowLink } from "@/components/site/arrow-link"
import { TeamLion } from "@/components/site/team-lion"

export function AboutSection({ copy, locale }: { copy: SiteCopy; locale: string }) {
    const { about } = copy
    return (
        <section className="section">
            <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
                <div>
                    <h2 className="t-display">{about.title}</h2>
                    <p className="t-lead max-w-[48ch] pb-4 pt-7">{about.intro}</p>
                    <ArrowLink href={`/${locale}/nosotros`}>{about.more}</ArrowLink>
                </div>
                <TeamLion team={about.team} />
            </div>
        </section>
    )
}
