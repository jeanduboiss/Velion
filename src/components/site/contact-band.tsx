import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { BrandMark } from "./brand-mark"

/** Closing call, on the brand gradient. */
export function ContactBand({ copy, locale }: { copy: SiteCopy; locale: string }) {
    return (
        <section>
            <div className="wrap grid gap-14 py-24 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10 lg:py-36">
                <div>
                <h2 className="max-w-[12ch] font-title text-[clamp(2.25rem,6.6vw,6rem)] font-medium leading-[1]">{copy.contact.bandTitle}</h2>
                <div className="flex flex-col items-start gap-6 pt-9">
                    <p className="max-w-[36ch] text-lg font-semibold">{copy.contact.bandText}</p>
                    <Link href={`/${locale}/contacto`} className="btn bg-ink text-paper hover:bg-ink/85">{copy.hero.primary}<ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
                </div>
                <div aria-hidden="true" className="mx-auto aspect-[1950/1700] w-full max-w-[20rem] sm:max-w-[26rem] lg:max-w-none">
                    <BrandMark className="h-full w-full text-[color:var(--watermark)]" />
                </div>
            </div>
        </section>
    )
}
