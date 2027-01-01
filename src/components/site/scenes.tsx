import Image from "next/image"
import type { SiteCopy } from "@/lib/site/content"
import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { BrandMark } from "./brand-mark"

/** How many pixels a layer travels with the pointer (see SceneDepth). */
const depth = (d: number) => ({ "--d": d }) as CSSProperties

type Scene = SiteCopy["demoUi"]["scene"]

const BARS = [38, 52, 47, 66, 80, 94, 61]
const DOTS = ["bg-amber-500", "bg-emerald-500", "bg-sky-500", "bg-emerald-500"]

/** Software: one order board and the customer's phone, two sides of the same system. */
export function SoftwareScene({ copy, className }: { copy: Scene; className?: string }) {
    return (
        <div role="img" aria-label={copy.softwareAlt} data-scene className={cn("relative select-none pb-10 pr-8 sm:pr-14", className)}>
            <div aria-hidden="true" className="rounded-xl border border-ink/12 bg-raised p-5 shadow-[0_24px_60px_-28px_rgb(10_27_56/0.45)] [.dark_&]:shadow-none sm:p-7">
                <div className="flex items-baseline justify-between border-b border-ink/12 pb-4">
                    <p className="font-title text-lg font-medium tracking-[-0.03em]">{copy.board}</p>
                    <p className="text-sm tabular-nums text-soft">4</p>
                </div>
                <div className="grid gap-x-10 sm:grid-cols-[1.3fr_1fr]">
                    <ul className="divide-y divide-ink/12">
                        {copy.orders.map((order, index) => (
                            <li key={order} style={{ "--i": index } as CSSProperties} className="order-row flex items-center justify-between gap-3 py-3 text-sm">
                                <span className="truncate font-semibold">{order}</span>
                                <span className="flex flex-none items-center gap-2 text-soft"><span className={cn("h-2 w-2 rounded-full", DOTS[index])} />{copy.states[index]}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="hidden flex-col justify-end pt-4 sm:flex">
                        <p className="pb-3 text-sm text-soft">{copy.week}</p>
                        <div className="flex h-28 items-end gap-2 pr-28 lg:pr-24">
                            {BARS.map((height, index) => (
                                <span key={height} className="flex flex-1 flex-col items-center gap-1.5">
                                    <span className={cn("bar w-full origin-bottom rounded-t", index === 5 ? "bg-action" : "bg-ink/15")} style={{ height: `${height}px`, "--i": index } as CSSProperties} />
                                    <span className="text-xs text-soft">{copy.days[index]}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div aria-hidden="true" style={depth(18)} className="depth absolute bottom-0 right-0 w-36 rounded-[1.5rem] border-4 border-[#14121a] bg-white p-3 text-[#14121a] shadow-[0_20px_40px_-16px_rgb(0_0_0/0.55)] sm:w-44">
                <div className="relative mb-3 h-24 overflow-hidden rounded-xl bg-[#DCEBF8] sm:h-28">
                    <svg viewBox="0 0 160 110" className="h-full w-full" fill="none">
                        <path d="M0 78h160M52 0v110M118 0v110M0 30h160" stroke="#fff" strokeWidth="9" />
                        <path d="M18 78h34V30h66" stroke="rgb(var(--action))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="18" cy="78" r="5" fill="#14121a" /><circle cx="118" cy="30" r="5" fill="#14121a" /><circle className="courier" r="8" fill="rgb(var(--spark))" />
                    </svg>
                </div>
                <p className="text-sm font-bold leading-tight">{copy.phone}</p>
                <p className="mt-1 text-xs text-[#55505c]">{copy.phoneSub}</p>
                <p className="mt-3 rounded-lg bg-[#14121a] py-2 text-center text-xs font-bold text-white">{copy.track}</p>
            </div>
        </div>
    )
}

/** Web: real captures, the store in front and the corporate site behind. */
export function WebScene({ className, sizes = "(min-width: 1024px) 50vw, 90vw" }: { className?: string; sizes?: string }) {
    return (
        <div data-scene className={cn("relative aspect-[16/11.5]", className)}>
            <Image src="/site/solugrifos-1.webp" alt="" width={1600} height={909} sizes={sizes} style={depth(-12)} className="depth absolute right-0 top-0 w-[74%] rounded-xl border border-ink/12" />
            <Image src="/site/sweet-franny-1.webp" alt="" width={1600} height={906} sizes={sizes} style={depth(20)} className="depth absolute bottom-0 left-0 w-[84%] rounded-xl shadow-[0_24px_50px_-18px_rgb(0_0_0/0.6)]" />
        </div>
    )
}

/** Brand: the Velion mark on its construction grid, with the palette and the typeface that go with it. */
export function BrandScene({ copy, className }: { copy: Scene; className?: string }) {
    return (
        <div role="img" aria-label={copy.brandAlt} data-scene className={cn("relative flex flex-col justify-between overflow-hidden bg-field text-white", className)}>
            <div aria-hidden="true" className="field-grid absolute inset-0" />
            <div aria-hidden="true" className="relative mx-auto w-[78%] max-w-[26rem] flex-1 py-8">
                <svg viewBox="400 150 1950 1700" className="draw absolute inset-0 m-auto h-full w-full overflow-visible" fill="none" stroke="rgb(255 255 255 / 0.55)" strokeWidth="5">
                    <circle cx="1330" cy="985" r="800" pathLength={1} />
                    <circle cx="1850" cy="800" r="420" pathLength={1} />
                    <line x1="300" y1="330" x2="2450" y2="330" pathLength={1} />
                    <line x1="300" y1="1790" x2="2450" y2="1790" pathLength={1} />
                    <line x1="760" y1="120" x2="1560" y2="1880" pathLength={1} />
                    <line x1="2330" y1="700" x2="1300" y2="1880" pathLength={1} />
                </svg>
                <BrandMark className="assemble relative mx-auto h-full max-h-64 w-full" />
            </div>
            <div aria-hidden="true" className="relative flex items-end justify-between gap-4 p-5 sm:p-7">
                <span className="font-title text-5xl font-medium tracking-[-0.05em] sm:text-6xl">Vv</span>
                <span className="flex overflow-hidden rounded-lg border border-white/40">
                    {["#080708", "#C2210F", "#FF5500", "#2F66C8", "#FFFFFF"].map((color) => (
                        <span key={color} className="h-9 w-9 sm:h-11 sm:w-11" style={{ backgroundColor: color }} />
                    ))}
                </span>
            </div>
        </div>
    )
}

/** Automation: one enquiry travelling through the five points it touches. */
export function FlowScene({ copy, className }: { copy: Scene; className?: string }) {
    return (
        <div role="img" aria-label={copy.flowAlt} className={cn("relative", className)}>
            <svg aria-hidden="true" viewBox="0 0 1000 120" preserveAspectRatio="none" className="draw absolute inset-x-0 top-0 hidden h-28 w-full text-accented lg:block" fill="none">
                <path d="M0 92 H130 C180 92 170 28 220 28 H330 C380 28 370 92 420 92 H530 C580 92 570 28 620 28 H730 C780 28 770 92 820 92 H1000" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength={1} />
                <path className="signal" d="M0 92 H130 C180 92 170 28 220 28 H330 C380 28 370 92 420 92 H530 C580 92 570 28 620 28 H730 C780 28 770 92 820 92 H1000" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} />
            </svg>
            <ol aria-hidden="true" className="relative flex flex-col max-lg:border-l-2 max-lg:border-accented lg:grid lg:grid-cols-5">
                {copy.flow.map((step, index) => (
                    <li key={step} className={cn("relative py-3 pl-6 lg:px-0 lg:py-0 lg:pr-6", index % 2 === 0 ? "lg:pt-[4.9rem]" : "lg:pt-[1.15rem]")}>
                        <span style={{ "--i": index } as CSSProperties} className={cn("node absolute -left-[9px] top-[1.15rem] h-4 w-4 rounded-full  lg:static lg:mb-4 lg:block lg:h-5 lg:w-5", index === 4 ? "bg-spark" : "bg-accented")} />
                        <span className="block font-title text-lg font-medium leading-tight tracking-[-0.03em]">{step}</span>
                        <span className="mt-1 block text-sm text-soft">{copy.flowSub[index]}</span>
                    </li>
                ))}
            </ol>
        </div>
    )
}

export function ServiceScene({ slug, copy }: { slug: string; copy: Scene }) {
    switch (slug) {
        case "software-apps": return <div className="rounded-2xl bg-panel/80 p-5 sm:p-10 lg:p-14"><SoftwareScene copy={copy} className="mx-auto max-w-4xl" /></div>
        case "web-ecommerce": return <WebScene sizes="(min-width: 1024px) 70vw, 90vw" className="mx-auto max-w-5xl" />
        case "brand-design": return <BrandScene copy={copy} className="min-h-[26rem] rounded-2xl lg:min-h-[34rem]" />
        default: return <div className="border-y border-ink/12 py-12"><FlowScene copy={copy} /></div>
    }
}

/** The same scenes framed as a picture beside the text of the services page. */
export function ServicePanel({ slug, copy, className }: { slug: string; copy: Scene; className?: string }) {
    const frame = cn("overflow-hidden rounded-2xl", className)
    switch (slug) {
        case "software-apps": return <div className={cn(frame, "bg-panel p-5 pt-8 sm:p-10")}><SoftwareScene copy={copy} className="[&_ul+*]:invisible" /></div>
        case "web-ecommerce": return <div className={cn(frame, "bg-[#CFE4FA] [.dark_&]:bg-[#F3D3DA] p-5 sm:p-10")}><WebScene /></div>
        case "brand-design": return <BrandScene copy={copy} className={cn(frame, "min-h-[24rem] lg:min-h-[32rem]")} />
        default: return <div className={cn(frame, "border border-ink/12 bg-raised p-6 sm:p-10 lg:px-14 lg:py-12")}><FlowScene copy={copy} /></div>
    }
}
