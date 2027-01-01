import { setRequestLocale } from "next-intl/server"
import { ContactBand } from "@/components/site/contact-band"
import { PageIntro } from "@/components/site/page-intro"
import { processStages } from "@/components/site/process-stages"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/proceso", ...getSite(locale).meta.process })
}

export default async function ProcessPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const { process } = copy
    const stages = processStages(process.visual)
    return (
        <>
            <PageIntro title={process.pageTitle} intro={process.pageIntro} />
            <ol className="wrap grid gap-5 pb-20 lg:gap-8 lg:pb-28">
                {process.steps.map((step, index) => (
                    <li key={step.name} className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 overflow-hidden rounded-2xl border border-ink/12 bg-panel p-6 sm:p-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center lg:p-14 xl:gap-x-24">
                        <div aria-hidden="true" className="phone mx-auto w-[12.5rem] lg:w-full">{stages[index]}</div>
                        <div>
                            <h2 className="t-section">{index + 1}. {step.name}</h2>
                            <p className="max-w-[40ch] pt-4 text-xl font-bold leading-snug sm:text-2xl">{step.short}</p>
                            <p className="t-lead max-w-[60ch] pt-4">{step.detail}</p>
                            <dl className="grid gap-x-10 gap-y-5 pt-8 sm:grid-cols-2">
                                <div className="border-t-2 border-accented pt-4"><dt className="font-bold">{process.deliver}</dt><dd className="pt-1 text-lg">{step.deliver}</dd></div>
                                <div className="border-t-2 border-ink/25 pt-4"><dt className="font-bold">{process.you}</dt><dd className="pt-1 text-lg text-soft">{step.you}</dd></div>
                            </dl>
                        </div>
                    </li>
                ))}
            </ol>
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
