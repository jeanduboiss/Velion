import type { SiteCopy } from "@/lib/site/content"
import { ArrowLink } from "@/components/site/arrow-link"
import { processStages } from "@/components/site/process-stages"

/** One order, five times: the same phone goes from a note on the wall to a product in use. */
export function ProcessSection({ copy, locale }: { copy: SiteCopy; locale: string }) {
    const { process } = copy
    const v = process.visual
    const stages = processStages(v)
    return (
        <section className="section overflow-hidden">
            <div className="wrap">
                <div className="grid gap-5 pb-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16 lg:pb-16">
                    <h2 className="t-display">{process.title}</h2>
                    <p className="t-lead max-w-[46ch] lg:justify-self-end">{process.intro}</p>
                </div>
                <ol aria-label={v.alt} tabIndex={0} className="line-rail no-bar rounded-2xl border border-ink/12 bg-panel p-5 sm:p-8 lg:gap-8 lg:p-12">
                    {process.steps.map((step, i) => (
                        <li key={step.name}>
                            <div aria-hidden="true" className="phone">{stages[i]}</div>
                            <h3 className="pt-7 font-title text-xl font-medium leading-tight tracking-[-0.03em]">{i + 1}. {step.name}</h3>
                            <p className="pt-2 text-soft">{step.short}</p>
                        </li>
                    ))}
                </ol>
                <ArrowLink href={`/${locale}/proceso`} className="mt-10">{process.more}</ArrowLink>
            </div>
        </section>
    )
}
