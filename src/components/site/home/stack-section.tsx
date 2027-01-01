import type { CSSProperties, ReactNode } from "react"
import { Check, FileSpreadsheet } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"

const at = (i: number) => ({ "--i": i }) as CSSProperties
type Visual = SiteCopy["stack"]["visual"]

const scenes: { tone: string; span: string; view: (v: Visual) => ReactNode }[] = [
    {
        tone: "bg-[#0b0b0d] text-white ring-1 ring-inset ring-white/15", span: "lg:col-span-3",
        view: () => (
            <div className="grid h-full grid-cols-3 grid-rows-[1.2fr_1fr] gap-3 rounded-t-xl bg-white p-3">
                <span style={at(0)} className="t-load col-span-2 rounded-lg bg-spark" /><span style={at(1)} className="t-load rounded-lg bg-action" />
                <span style={at(2)} className="t-load rounded-lg bg-action/40 [.dark_&]:bg-[color:var(--blue)]" /><span style={at(3)} className="t-load col-span-2 rounded-lg bg-[#0b0b0d]" />
            </div>
        ),
    },
    {
        tone: "bg-[color:var(--blue-panel)] text-white", span: "lg:col-span-3",
        view: (v) => (
            <div className="relative h-full rounded-t-xl bg-[#101c2c] p-6 font-mono text-[clamp(1.1rem,1.9vw,1.75rem)]">
                <p className="text-[#9fd0ff]">{"{"}</p>
                <div className="relative pl-[1.2em]">
                    <div className="t-wrong"><p className="underline decoration-[#ff6b57] decoration-wavy underline-offset-8">{v.wrong}</p><p className="mt-5 inline-block rounded-md bg-[#ff6b57] px-3 py-1.5 font-sans text-base font-bold text-[#2a0905]">{v.err}</p></div>
                    <div className="t-right absolute inset-0 pl-[1.2em] opacity-0"><p className="text-[#a9f0c5]">{v.right}</p><p className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#a9f0c5] px-3 py-1.5 font-sans text-base font-bold text-[#0c3320]"><Check size={18} strokeWidth={3} />{v.ok}</p></div>
                </div>
            </div>
        ),
    },
    {
        tone: "bg-[#1d6b57] text-white", span: "lg:col-span-2",
        view: (v) => (
            <div className="flex h-full items-center justify-between gap-4">
                <div className="grid gap-2">{[0, 1, 2, 3].map((i) => <span key={i} style={at(i)} className="t-fly flex gap-2 rounded-md bg-white p-2"><span className="h-3 w-8 rounded-sm bg-[#1d6b57]" /><span className="h-3 w-14 rounded-sm bg-[#b9d8cd]" /></span>)}</div>
                <span className="relative z-10 grid h-40 w-32 place-items-center rounded-xl bg-[#f4efe4] text-center text-sm font-bold text-[#14322a]"><span><FileSpreadsheet className="mx-auto mb-3 h-10 w-10" />{v.file}</span></span>
            </div>
        ),
    },
    {
        tone: "bg-[#5a50ee] text-white", span: "lg:col-span-2",
        view: (v) => (
            <div className="relative mx-auto h-full max-w-[17rem]">
                <div className="t-card absolute inset-x-4 top-4 h-36 rounded-xl bg-[#ffcf4a] p-4 text-[#231c6b]"><span className="block h-7 w-10 rounded-md bg-[#231c6b]" /><span className="mt-10 block font-mono text-lg font-bold">•••• 4242</span></div>
                <div className="absolute inset-x-0 bottom-0 h-20 rounded-t-xl bg-[#231c6b]" />
                <p className="t-paid absolute inset-x-0 bottom-5 mx-auto flex w-max items-center gap-2 rounded-full bg-white px-4 py-2 font-bold text-[#231c6b]"><Check size={18} strokeWidth={3} />{v.paid}</p>
            </div>
        ),
    },
    {
        tone: "bg-[#cfe4fa] text-[#0a1b38] [.dark_&]:bg-[#ffd9c7] [.dark_&]:text-[#3a1408]", span: "lg:col-span-2",
        view: (v) => (
            <div className="grid h-full content-center gap-4">
                <span className="t-hue block h-20 rounded-xl bg-[color:var(--blue)]" />
                <div className="flex items-center gap-4"><span className="t-hue h-14 w-14 flex-none rounded-full bg-[color:var(--blue)]" /><span className="t-hue grid h-14 flex-1 place-items-center rounded-xl bg-[color:var(--blue)] text-lg font-bold text-white">{v.button}</span></div>
            </div>
        ),
    },
]

/** Five panels that act out a benefit, with the tools behind it at full size. */
export function StackSection({ copy }: { copy: SiteCopy }) {
    const { stack } = copy
    return (
        <section id="stack-section" className="section">
            <div className="wrap">
                <div className="grid gap-5 pb-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16 lg:pb-16">
                    <h2 className="t-display">{stack.title}</h2>
                    <p className="t-lead max-w-[46ch] lg:justify-self-end">{stack.intro}</p>
                </div>
                <ul tabIndex={0} aria-label={stack.title} className="swipe no-bar -mx-5 flex gap-4 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0">
                    {stack.items.map((item, i) => {
                        const scene = scenes[i]
                        return (
                            <li key={item.benefit} className={cn("flex w-[82%] max-w-[26rem] flex-none flex-col overflow-hidden rounded-2xl p-6 pb-0 sm:p-8 sm:pb-0 lg:w-auto lg:max-w-none", scene.tone, scene.span)}>
                                <p className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-7 font-bold">
                                    {item.tools.map(([name, icon]) => (
                                        <span key={name} className="flex items-center gap-2.5"><span aria-hidden="true" className="tool-logo text-[2.25rem]" style={{ "--icon": `url(/assets/icons/${icon}.svg)` } as CSSProperties} />{name}</span>
                                    ))}
                                </p>
                                <h3 className={cn("font-title font-medium leading-[1.05]", i < 2 ? "text-[clamp(1.75rem,3.2vw,3rem)]" : "text-[clamp(1.6rem,2.2vw,2.1rem)]")}>{item.benefit}</h3>
                                <p className="max-w-[40ch] pb-8 pt-3 text-lg">{item.detail}</p>
                                <div aria-hidden="true" className={cn("mt-auto", i < 2 ? "h-56" : "h-60 pb-6")}>{scene.view(stack.visual)}</div>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}
