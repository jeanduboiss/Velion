import Link from "next/link"
import { Fragment } from "react"
import { setRequestLocale } from "next-intl/server"
import { ArrowLink } from "@/components/site/arrow-link"
import { ContactBand } from "@/components/site/contact-band"
import { PageIntro } from "@/components/site/page-intro"
import { ServicePanel } from "@/components/site/scenes"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"
import { cn } from "@/lib/utils"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/servicios", ...getSite(locale).meta.services })
}

export default async function ServicesPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const { services } = copy
    return (
        <>
            <PageIntro title={services.pageTitle} intro={services.pageIntro} />
            <div className="wrap grid gap-20 pb-20 lg:gap-32 lg:pb-32">
                {services.items.map((item, i) => {
                    const wide = item.slug === "growth-automation"
                    const href = `/${locale}/servicios/${item.slug}`
                    return (
                        <section key={item.slug} className={cn("grid grid-cols-[minmax(0,1fr)] items-center gap-x-16 gap-y-9", !wide && "lg:grid-cols-2")}>
                            {/* Mouse shortcut: the heading and the link below say the same to keyboards and screen readers. */}
                            <Link href={href} tabIndex={-1} aria-hidden="true" className={cn("block rounded-2xl transition-transform duration-300 [transition-timing-function:var(--ease-out)] hover:-translate-y-1", i % 2 && "lg:order-2")}>
                                <ServicePanel slug={item.slug} copy={copy.demoUi.scene} />
                            </Link>
                            <div className={cn(wide && "grid gap-x-16 gap-y-7 lg:grid-cols-2")}>
                                <div>
                                    <h2 className="t-display"><Link href={href} className="transition-colors duration-150 hover:text-accented">{item.name.split(" ").map((word) => <Fragment key={word}><span className="whitespace-nowrap">{word}</span>{" "}</Fragment>)}</Link></h2>
                                    <p className="t-lead max-w-[40ch] pt-4">{item.headline}.</p>
                                    <ArrowLink href={href} className="mt-5">{item.link}</ArrowLink>
                                </div>
                                <dl className={cn("grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2", !wide && "pt-8")}>
                                    {item.includes.map((entry) => (
                                        <div key={entry.t}>
                                            <dt className="text-lg font-bold">{entry.t}</dt>
                                            <dd className="pt-1 text-soft">{entry.d}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </section>
                    )
                })}
            </div>
            <section className="section bg-panel/70">
                <div className="wrap">
                    <h2 className="t-section">{services.models.title}</h2>
                    <p className="t-lead max-w-[54ch] pb-10 pt-4">{services.models.intro}</p>
                    {services.models.items.map((model) => (
                        <div key={model.name} className="grid gap-4 border-t border-ink/15 py-7 md:grid-cols-[0.8fr_1fr_1.2fr] md:gap-10">
                            <h3 className="t-item">{model.name}</h3>
                            <p className="text-soft"><span className="block font-bold text-ink">{services.models.when}</span>{model.when}</p>
                            <p className="text-soft"><span className="block font-bold text-ink">{services.models.gets}</span>{model.gets}</p>
                        </div>
                    ))}
                </div>
            </section>
            <ContactBand copy={copy} locale={locale} />
        </>
    )
}
