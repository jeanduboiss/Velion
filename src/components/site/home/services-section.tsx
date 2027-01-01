import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Fragment, type ReactNode } from "react"
import type { ServiceItem, SiteCopy } from "@/lib/site/content"
import { BrandScene, FlowScene, SoftwareScene, WebScene } from "@/components/site/scenes"
import { cn } from "@/lib/utils"

interface StageProps {
    item: ServiceItem
    locale: string
    /** Ground and text colour of the scene. */
    tone: string
    button: string
    layout?: string
    children: ReactNode
}

function Stage({ item, locale, tone, button, layout = "lg:grid-cols-[0.8fr_1.2fr] lg:items-center", children }: StageProps) {
    return (
        <article data-testid="what-we-do-service" className={cn("grid grid-cols-[minmax(0,1fr)] gap-6 overflow-hidden rounded-2xl p-6 pb-0 sm:gap-10 sm:p-10 lg:gap-14 lg:p-14", layout, tone)}>
            <div className="flex flex-col items-start gap-3 sm:gap-5">
                <h3 className="font-title text-[clamp(1.625rem,3.5vw,3.25rem)] font-medium leading-[1.05]">
                    {item.name.split(" ").map((word) => <Fragment key={word}><span className="whitespace-nowrap">{word}</span>{" "}</Fragment>)}
                </h3>
                <p className="max-w-[36ch] text-lg leading-relaxed">{item.summary}</p>
                <Link href={`/${locale}/servicios/${item.slug}`} className={cn("btn after:absolute after:inset-0 after:z-10 max-sm:min-h-11 max-sm:px-5", button)}>{item.link}<ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            {/* On phones the scene rises from the edge of the card, so four lines fit in two screens. */}
            <div className="contents max-sm:-mx-6 max-sm:block max-sm:h-44 max-sm:overflow-hidden max-sm:px-6">{children}</div>
        </article>
    )
}

/** Four full scenes that stack while scrolling, each built from the kind of thing that line produces. */
export function ServicesSection({ copy, locale }: { copy: SiteCopy; locale: string }) {
    const [software, web, brand, growth] = copy.services.items
    const scene = copy.demoUi.scene
    return (
        <section id="what-we-do-section" className="wrap pb-8 pt-14 lg:pb-10 lg:pt-28">
            <div className="grid gap-5 pb-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16 lg:pb-16">
                <h2 className="t-display rise">{copy.services.title}</h2>
                <p className="t-lead max-w-[46ch] lg:justify-self-end">{copy.services.intro}</p>
            </div>
            <div className="stack flex flex-col gap-4 lg:block">
                <Stage item={software} locale={locale} tone="bg-panel text-ink" button="btn-action">
                    <SoftwareScene copy={scene} />
                </Stage>
                <Stage item={web} locale={locale} tone="bg-[#CFE4FA] text-[#0a1b38] [.dark_&]:bg-[#F3D3DA] [.dark_&]:text-[#2b0f16]" button="bg-[#0a1b38] text-white [.dark_&]:bg-[#2b0f16]" layout="lg:grid-cols-[1.35fr_0.8fr] lg:items-center lg:[&>div:first-child]:order-2">
                    <WebScene className="lg:-ml-24" />
                </Stage>
                <Stage item={brand} locale={locale} tone="bg-field text-white on-field" button="btn-white">
                    <BrandScene copy={scene} className="-mx-6 min-h-[24rem] sm:-m-10 sm:mt-0 lg:-my-14 lg:-mr-14 lg:ml-0" />
                </Stage>
                <Stage item={growth} locale={locale} tone="bg-raised text-ink border border-ink/12" button="btn-action" layout="lg:grid-rows-[auto_1fr] lg:content-between">
                    <FlowScene copy={scene} className="lg:self-end lg:pb-8" />
                </Stage>
            </div>
        </section>
    )
}
