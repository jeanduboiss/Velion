import Link from "next/link"
import { setRequestLocale } from "next-intl/server"
import { ArrowRight } from "lucide-react"
import { ContactBand } from "@/components/site/contact-band"
import { PageIntro } from "@/components/site/page-intro"
import { DemoPreview } from "@/components/site/demos/previews"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/demos", ...getSite(locale).meta.demos })
}

export default async function DemosPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    return (
        <>
            <PageIntro title={copy.demos.pageTitle} intro={copy.demos.pageIntro} className="lg:pb-12" />
            <ul className="wrap grid gap-4 pb-20 md:grid-cols-6 lg:gap-6 lg:pb-28">
                {copy.demos.items.map((demo, i) => (
                    <li key={demo.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                        <Link href={`/${locale}/demos/${demo.slug}`} className={`skin skin-${demo.slug} group flex h-full flex-col overflow-hidden rounded-2xl bg-panel text-ink`}>
                            <span className="flex flex-1 flex-col p-6 pb-5 sm:p-8 sm:pb-6">
                                <span className="flex items-center justify-between gap-4"><span className={i < 2 ? "t-section" : "font-title text-[clamp(1.2rem,6.3vw,2rem)] font-medium leading-tight tracking-[-0.04em] md:text-[clamp(1.1rem,2.1vw,2rem)]"}>{demo.name}</span><ArrowRight aria-hidden="true" className="h-7 w-7 flex-none transition-transform duration-300 group-hover:translate-x-1.5" /></span>
                                <span className="block max-w-[34ch] pt-2 text-lg">{demo.line}</span>
                            </span>
                            <span aria-hidden="true" className={`block overflow-hidden px-6 sm:px-8 ${i < 2 ? "h-48 md:h-64" : "h-48 md:h-56"}`}><DemoPreview slug={demo.slug} /></span>
                        </Link>
                    </li>
                ))}
            </ul>
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
