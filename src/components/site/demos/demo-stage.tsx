"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { RotateCcw } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"

const BookingDemo = dynamic(() => import("./booking-demo"))
const OpsDemo = dynamic(() => import("./ops-demo"))
const StoreDemo = dynamic(() => import("./store-demo"))
const BrandDemo = dynamic(() => import("./brand-demo"))
const FlowDemo = dynamic(() => import("./flow-demo"))

export interface DemoStageProps {
    slug: string
    copy: SiteCopy["demoUi"]
    labels: { concept: string; conceptNote: string; reset: string }
}

function renderDemo(slug: string, copy: SiteCopy["demoUi"]) {
    switch (slug) {
        case "operaciones": return <OpsDemo copy={copy.ops} />
        case "tienda": return <StoreDemo copy={copy.store} />
        case "marca": return <BrandDemo copy={copy.brand} />
        case "automatizacion": return <FlowDemo copy={copy.flow} />
        default: return <BookingDemo copy={copy.booking} />
    }
}

/** A browser window with its own product inside. Every demo wears its own colours, so it reads as a separate product. */
export function DemoStage({ slug, copy, labels }: DemoStageProps) {
    const [run, setRun] = useState(0)
    return (
        <div data-testid="demo-stage" className={`skin skin-${slug} overflow-hidden rounded-2xl bg-panel text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]`}>
            <div className="grid grid-cols-[1fr_auto] items-center gap-4 bg-[#1b1a1c] px-4 text-white sm:grid-cols-[1fr_auto_1fr]">
                <span aria-hidden="true" className="hidden gap-2 sm:flex"><span className="h-3 w-3 rounded-full bg-[#f05a50]" /><span className="h-3 w-3 rounded-full bg-[#f0b32e]" /><span className="h-3 w-3 rounded-full bg-[#35b84a]" /></span>
                <p className="font-title text-base font-medium tracking-[-0.03em]">{copy.products[slug as keyof typeof copy.products]}</p>
                <button type="button" onClick={() => setRun((value) => value + 1)} className="flex min-h-12 items-center gap-2 justify-self-end text-sm font-bold transition-opacity duration-150 hover:opacity-75">
                    <RotateCcw size={15} aria-hidden="true" />{labels.reset}
                </button>
            </div>
            <div key={`${slug}-${run}`} className="min-h-[30rem]">{renderDemo(slug, copy)}</div>
            <p className="border-t border-ink/15 px-5 py-4 text-sm sm:px-8"><strong className="font-bold">{labels.concept}.</strong> <span className="text-soft">{labels.conceptNote}</span></p>
        </div>
    )
}
