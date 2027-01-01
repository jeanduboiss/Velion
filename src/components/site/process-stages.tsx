import type { CSSProperties, ReactNode } from "react"
import { Check, MousePointer2 } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"

type Visual = SiteCopy["process"]["visual"]
const at = (i: number) => ({ "--i": i }) as CSSProperties

/** A drawn loaf: the bakery is made up, so it borrows no client photography. */
function Loaf() {
    return (
        <svg viewBox="0 0 200 158" preserveAspectRatio="xMidYMid slice" className="block h-[46%] w-full bg-[#f2a65a]">
            <ellipse cx="100" cy="132" rx="84" ry="12" fill="#c9762f" />
            <path d="M20 104c0-40 34-66 80-66s80 26 80 66c0 20-16 28-80 28s-80-8-80-28Z" fill="#8a4518" />
            <path d="M28 97c2-33 32-52 72-52s70 19 72 52c-14 9-36 12-72 12s-58-3-72-12Z" fill="#b5622a" />
            <path d="M62 62c12 8 18 20 18 38M96 54c12 9 18 24 18 46M130 60c9 8 14 19 14 34" fill="none" stroke="#f8dcae" strokeWidth="7" strokeLinecap="round" />
        </svg>
    )
}

function Note({ v }: { v: Visual }) {
    return (
        <div className="!overflow-visible">
            <div className="absolute inset-x-[4%] top-[12%] rotate-[-4deg] bg-[#ffe27a] p-[1.4em] pb-[3em] font-bold text-[#2b2410] shadow-[0_1.5em_2em_-1em_rgb(0_0_0/0.5)]"><p className="text-[1.5em] leading-[1.25]">{v.note}</p></div>
            <div className="absolute inset-x-[10%] top-[56%] rotate-[3deg] bg-[#a9d2ff] [.dark_&]:bg-[#ffb38a] p-[1.4em] pb-[2em] font-bold text-[#0a1b38] [.dark_&]:text-[#3a1a08] shadow-[0_1.5em_2em_-1em_rgb(0_0_0/0.5)]"><p className="text-[1.5em] leading-[1.25]">{v.note2}</p></div>
        </div>
    )
}

function Sketch({ v }: { v: Visual }) {
    return (
        <div className="border-[0.18em] border-dashed border-[color:var(--blue)] bg-[#f3f7fd] p-[1.5em] text-[color:var(--blue)]">
            <p className="mt-[0.6em] text-[1.35em] font-bold">{v.shop}</p>
            <svg viewBox="0 0 200 130" className="mt-[1em] w-full" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 2h196v126H2ZM2 2l196 126M198 2 2 128" /></svg>
            <span className="mt-[1.4em] block h-[0.9em] w-[85%] border-[0.14em] border-current" /><span className="mt-[0.7em] block h-[0.9em] w-[45%] border-[0.14em] border-current" />
            <span className="absolute inset-x-[1.5em] bottom-[1.8em] grid h-[3.2em] place-items-center rounded-[0.8em] border-[0.16em] border-current font-bold">{v.button}</span>
            <span className="hand absolute bottom-[1.2em] right-[1.2em] text-spark"><MousePointer2 className="h-[2em] w-[2em]" fill="currentColor" /></span>
        </div>
    )
}

function Code({ v }: { v: Visual }) {
    const lines = [["#ff9d6b", "<Order>"], ["#9fd0ff", `  <Photo src="bread" />`], ["#f6e7a8", `  ${v.order.split(" ")[0]}…`], ["#9fe0b8", `  price={18}`], ["#9fd0ff", `  <Button onTap={send}>`], ["#f6e7a8", `    ${v.button}`], ["#9fd0ff", "  </Button>"], ["#ff9d6b", "</Order>"]]
    return (
        <div className="bg-[#14121a] text-white">
            <Loaf />
            <div className="p-[1.4em] font-mono text-[0.95em] leading-[1.75]">{lines.map(([color, text], i) => <p key={i} style={{ ...at(i), color }} className="type-line whitespace-pre">{text}</p>)}</div>
        </div>
    )
}

function App({ v, tested = false }: { v: Visual; tested?: boolean }) {
    return (
        <div className={cn("bg-[#fff6ec] text-[#2b160c]", tested && "ring-[0.18em] ring-inset ring-[#1d8a5a]")}>
            <Loaf />
            {tested ? (
                <div className="grid gap-[0.95em] p-[1.5em]">
                    {v.checks.map((check, i) => <span key={check} className="flex items-center gap-[0.7em] text-[1.1em] font-bold"><span style={at(i)} className="tick grid h-[1.6em] w-[1.6em] flex-none place-items-center rounded-full bg-[#1d8a5a] text-white"><Check className="h-[1em] w-[1em]" strokeWidth={4} /></span>{check}</span>)}
                </div>
            ) : (
                <>
                    <div className="p-[1.5em]"><p className="font-title text-[1.5em] font-medium leading-[1.1] tracking-[-0.03em]">{v.order}</p><p className="mt-[0.5em] text-[1.25em] font-bold">{v.price}</p></div>
                    <span className="absolute inset-x-[1.5em] bottom-[1.8em] grid h-[3.2em] place-items-center rounded-[0.8em] bg-action font-bold text-white">{v.button}</span>
                    <div className="arrive absolute inset-x-[1em] top-[1em] rounded-[1em] bg-[#14121a] p-[1em] text-white"><p className="font-bold">{v.toast}</p><p>{v.ready}</p></div>
                </>
            )}
        </div>
    )
}

/** The same order in five states, one per stage. */
export function processStages(v: Visual): ReactNode[] {
    return [
        <Note key="note" v={v} />,
        <Sketch key="sketch" v={v} />,
        <Code key="code" v={v} />,
        <App key="tests" v={v} tested />,
        <App key="live" v={v} />,
    ]
}
