import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { KeywordTicker } from "@/components/site/home/keyword-ticker"

/** Original hero composition (headline left, copy right, wordmark, keyword strip). */
export function Hero({ copy, locale }: { copy: SiteCopy; locale: string }) {
    const { hero, ui } = copy
    return (
        <section data-hero className="relative isolate flex min-h-[max(38rem,100svh)] flex-col overflow-hidden">
            <span aria-hidden="true" className="hero-word pointer-events-none absolute inset-x-0 bottom-[3.3rem] -z-10 select-none text-center font-title font-medium">velion</span>

            <div className="wrap grid flex-1 content-center gap-10 pb-28 pt-32 lg:grid-cols-[1.55fr_1fr] lg:items-end lg:gap-12 lg:pb-32">
                <h1 className="font-title text-[clamp(1.75rem,8.9vw,3.5rem)] font-medium leading-[1.02] lg:text-[clamp(3rem,4.7vw,5rem)]">
                    <span className="hero-line"><span>{hero.line1}</span></span>{" "}
                    <span className="hero-line"><span>{hero.line2}</span></span>{" "}
                    <span className="hero-line text-accented"><span>{hero.line3}</span></span>
                </h1>
                <div className="hero-copy flex max-w-[30rem] flex-col gap-7 lg:justify-self-end">
                    <p className="text-lg font-semibold leading-relaxed">{hero.sub}</p>
                    <div className="flex flex-wrap gap-3">
                        <Link href={`/${locale}/contacto`} className="btn bg-ink text-paper transition-colors hover:bg-ink/85">
                            {hero.primary}<ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link href={`/${locale}/proyectos`} className="btn border border-ink/50 hover:border-ink">{hero.secondary}</Link>
                    </div>
                </div>
            </div>
            <KeywordTicker words={hero.keywords} pause={ui.pause} play={ui.play} />
        </section>
    )
}
