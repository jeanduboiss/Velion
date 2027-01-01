import { setRequestLocale } from "next-intl/server"
import { BrandMark } from "@/components/site/brand-mark"
import { ContactBand } from "@/components/site/contact-band"
import { TeamLion } from "@/components/site/team-lion"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/nosotros", ...getSite(locale).meta.about })
}

export default async function AboutPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const { about } = copy
    return (
        <>
            <section className="wrap grid gap-12 pb-16 pt-32 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-36">
                <div>
                    <h1 className="t-display">{about.pageTitle}</h1>
                    <p className="t-lead max-w-[46ch] pt-6">{about.pageIntro}</p>
                </div>
                <TeamLion team={about.team} detail />
            </section>
            <section className="wrap grid gap-8 pb-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:pb-32">
                <h2 className="t-section">{about.whyTitle}</h2>
                <div className="flex max-w-[62ch] flex-col gap-6 text-xl leading-relaxed">{about.why.map((text) => <p key={text}>{text}</p>)}</div>
            </section>
            <section className="cut-field on-field relative overflow-hidden text-white">
                <BrandMark className="pointer-events-none absolute -right-[8%] top-1/2 h-[150%] w-[70%] -translate-y-1/2 opacity-[0.09] lg:w-[50%]" />
                <div className="wrap relative">
                    <h2 className="text-lg font-bold">{about.visionTitle}</h2>
                    <p className="max-w-[38ch] pt-5 font-title text-[clamp(1.25rem,2.3vw,2rem)] font-medium leading-snug tracking-[-0.03em]">{about.vision}</p>
                </div>
            </section>
            <section className="section wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <h2 className="t-section">{about.principlesTitle}</h2>
                <dl>{about.principles.map((item) => <div key={item.t} className="grid gap-1 border-t border-ink/12 py-6 sm:grid-cols-2 sm:gap-10"><dt className="text-xl font-bold">{item.t}</dt><dd className="text-soft">{item.d}</dd></div>)}</dl>
            </section>
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
