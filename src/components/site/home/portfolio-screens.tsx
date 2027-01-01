import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Concept screens drawn in code. Sizes are in em and the root follows the frame width,
 * so a screen scales as one piece. They hold sample data and are hidden from assistive tech.
 */
type Labels = Record<string, string>

const order = (i: number) => ({ "--i": i }) as CSSProperties

function Screen({ className, children }: { className: string; children: ReactNode }) {
    return <div aria-hidden="true" className={cn("screen absolute inset-0 overflow-hidden", className)}>{children}</div>
}

function Health({ t }: { t: Labels }) {
    const rows = [["09:00", t.a, t.a2, "#1d6b57"], ["09:45", t.b, t.b2, "#e0794f"], ["10:30", t.c, t.c2, "#1d6b57"], ["11:15", t.d, t.d2, "#c9a227"]]
    return (
        <Screen className="grid grid-cols-[1.5fr_1fr] bg-[#f4efe4] text-[#14322a]">
            <div className="p-[2.6em]">
                <p className="text-[1.1em] font-bold">Pulso</p>
                <p className="mt-[0.75em] font-title text-[3.5em] font-medium leading-[1] tracking-[-0.04em]">{t.title}</p>
                <div className="mt-[2.2em] grid gap-[0.7em]">
                    {rows.map(([hour, name, kind, color], i) => (
                        <div key={hour} style={order(i)} className="pop flex items-center gap-[1.2em] rounded-[0.8em] bg-white px-[1.2em] py-[0.95em]">
                            <span className="h-[2.2em] w-[0.35em] rounded-full" style={{ background: color }} />
                            <span className="w-[3.4em] text-[1.1em] font-bold tabular-nums">{hour}</span>
                            <span className="text-[1.1em] font-bold">{name}</span>
                            <span className="ml-auto text-[1em]">{kind}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="relative overflow-hidden bg-[#1d6b57] p-[2.6em] text-white">
                <p className="text-[1.1em]">{t.next}</p>
                <p className="mt-[0.3em] font-title text-[2em] font-medium leading-[1.1]">{t.b}</p>
                <svg viewBox="0 0 300 120" className="absolute inset-x-0 top-[36%] w-full" fill="none" stroke="#f4c9a8" strokeWidth="5" strokeLinejoin="round"><path className="trace" pathLength={1} d="M0 64h70l16-34 24 74 26-100 22 78 14-18h128" /></svg>
                <div style={order(3)} className="pop absolute inset-x-[2.6em] bottom-[2.6em] rounded-[0.8em] bg-[#f4efe4] p-[1.2em] text-center text-[1.05em] font-bold text-[#14322a]">{t.cta}</div>
            </div>
        </Screen>
    )
}

function Reader({ t }: { t: Labels }) {
    return (
        <Screen className="grid grid-cols-[1.15fr_1fr] bg-[#1c1a2e] text-[#f2f0ff]">
            <div className="m-[2.4em] mb-0 rounded-t-[0.9em] bg-[#fbfaf6] p-[2.4em] text-[#25223a]">
                <p className="font-title text-[1.6em] font-medium">{t.doc}</p>
                {[92, 100, 84].map((w) => <span key={w} className="mt-[1em] block h-[0.6em] rounded-full bg-[#d9d5e6]" style={{ width: `${w}%` }} />)}
                <p style={order(1)} className="pop mt-[1.5em] bg-[#ffe27a] p-[0.6em] text-[1.2em] font-bold leading-snug">{t.clause}</p>
                {[96, 70, 100, 88, 60, 94].map((w, i) => <span key={i} className="mt-[1em] block h-[0.6em] rounded-full bg-[#d9d5e6]" style={{ width: `${w}%` }} />)}
            </div>
            <div className="flex flex-col py-[2.4em] pr-[2.4em]">
                <p className="text-[1.1em] font-bold">Criterio</p>
                <p style={order(0)} className="pop ml-auto mt-[2em] max-w-[88%] rounded-[1em] rounded-br-none bg-[#4a43a8] p-[1em] text-[1.15em]">{t.ask}</p>
                <p style={order(2)} className="pop mt-[1em] max-w-[94%] rounded-[1em] rounded-bl-none bg-[#2d2a47] p-[1em] text-[1.15em] leading-relaxed">{t.answer}</p>
                <p style={order(3)} className="pop mt-[0.8em] self-start rounded-[0.5em] bg-[#ffe27a] px-[0.8em] py-[0.4em] text-[1em] font-bold text-[#25223a]">{t.source}</p>
                <div className="mt-auto rounded-[0.8em] border border-[#5b5786] p-[1em] text-[1.05em] text-[#c9c5ea]">{t.input}</div>
            </div>
        </Screen>
    )
}

function Routes({ t }: { t: Labels }) {
    const stops = [[150, 420], [300, 330], [430, 380], [560, 215], [720, 250], [850, 120]]
    return (
        <Screen className="bg-[#cfe0b4] text-[#1d3315]">
            <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
                <path d="M0 470C180 400 250 540 470 470s330-120 530-60v150H0Z" fill="#8fc3c9" />
                <path d="M-20 120 1020 40M-20 260 1020 190M120-20 260 580M400-20 480 580M690-20 740 580M900-20 920 580" stroke="#eef5df" strokeWidth="15" />
                <path className="trace" pathLength={1} d="M150 420 300 330 430 380 560 215 720 250 850 120" stroke="#1f5a2a" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
                {stops.map(([x, y], i) => <circle key={x} cx={x} cy={y} r="15" fill={i > 3 ? "#eef5df" : "#f08a24"} stroke="#1f5a2a" strokeWidth="6" />)}
            </svg>
            <div className="absolute left-[2.4em] top-[2.4em] w-[22em] rounded-[1em] bg-[#1f3d1f] p-[1.8em] text-[#eef5df]">
                <p className="text-[1.1em] font-bold">Ciclo</p>
                <p className="mt-[0.5em] font-title text-[2.5em] font-medium leading-[1.02] tracking-[-0.04em]">{t.title}</p>
                <p className="mt-[0.9em] text-[1.15em]">{t.line}</p>
            </div>
            <div style={order(2)} className="pop absolute bottom-[2.4em] right-[2.4em] flex items-center gap-[1.4em] rounded-[1em] bg-white p-[1.4em]">
                <span className="grid h-[3em] w-[3em] place-items-center rounded-full bg-[#f08a24] text-[1.1em] font-bold">4/6</span>
                <span><span className="block text-[1.2em] font-bold">{t.stop}</span><span className="text-[1.05em]">{t.stop2}</span></span>
            </div>
        </Screen>
    )
}

function Learning({ t }: { t: Labels }) {
    const lessons = [t.a, t.b, t.c, t.d]
    return (
        <Screen className="grid grid-cols-[1.7fr_1fr] bg-[#ffd23f] text-[#1b1f5e]">
            <div className="flex flex-col p-[2.6em]">
                <p className="text-[1.1em] font-bold">Aula Doce</p>
                <p className="mt-[0.6em] font-title text-[3.6em] font-medium leading-[0.98] tracking-[-0.045em]">{t.title}</p>
                <svg viewBox="0 0 520 210" className="mt-auto w-full" fill="none" stroke="#1b1f5e" strokeWidth="6" strokeLinecap="round">
                    <path d="M10 200h500" />
                    <path className="trace" pathLength={1} d="M30 200C130-50 300-50 400 200" stroke="#e4432d" strokeWidth="10" />
                    <path d="M215 16v184" strokeDasharray="3 16" />
                    <circle cx="215" cy="14" r="12" fill="#1b1f5e" />
                </svg>
            </div>
            <div className="flex flex-col gap-[0.8em] bg-[#1b1f5e] p-[2em] text-white">
                <p className="mb-[0.4em] text-[1.15em] font-bold">{t.list}</p>
                {lessons.map((lesson, i) => (
                    <div key={lesson} style={order(i)} className={cn("pop rounded-[0.8em] p-[1.1em] text-[1.15em] font-bold", i === 1 ? "bg-white text-[#1b1f5e]" : "bg-[#2c3180]")}>
                        {lesson}
                        {i < 2 && <span className="mt-[0.7em] block h-[0.4em] rounded-full bg-[#7d83d6]"><span className="block h-full rounded-full bg-[#e4432d]" style={{ width: i ? "45%" : "100%" }} /></span>}
                    </div>
                ))}
            </div>
        </Screen>
    )
}

function Planning({ t }: { t: Labels }) {
    const bars = [[t.a, 0, 30, "#e85d3a"], [t.b, 18, 34, "#22324a"], [t.c, 42, 30, "#5b8fb0"], [t.d, 62, 34, "#e85d3a"]] as const
    return (
        <Screen className="bg-[#e6e9ec] p-[2.6em] text-[#22324a]">
            <div className="flex items-start justify-between">
                <p className="text-[1.1em] font-bold">Hito</p>
                <p className="text-[1.1em]">{t.period}</p>
            </div>
            <p className="mt-[0.5em] max-w-[11em] font-title text-[3.1em] font-medium leading-[1] tracking-[-0.04em]">{t.title}</p>
            <div className="relative mt-[2.2em] rounded-[1em] bg-white p-[1.6em]">
                <div className="grid grid-cols-4 text-[1.05em]">{[1, 2, 3, 4].map((w) => <span key={w}>{t.week} {w}</span>)}</div>
                <div className="mt-[1.1em] grid gap-[0.7em]">
                    {bars.map(([label, start, width, color], i) => (
                        <div key={label} className="relative h-[3.1em] bg-[#f1f3f5]">
                            <span style={{ ...order(i), left: `${start}%`, width: `${width}%`, background: color }} className="pop absolute inset-y-0 flex items-center overflow-hidden whitespace-nowrap px-[1em] font-bold text-white [clip-path:polygon(0_0,100%_0,calc(100%-0.8em)_100%,0_100%)]"><span className="text-[1.1em]">{label}</span></span>
                        </div>
                    ))}
                </div>
                <span className="absolute inset-y-0 left-[68%] w-[0.2em] bg-[#22324a]"><span className="absolute left-0 top-0 whitespace-nowrap bg-[#22324a] px-[0.7em] py-[0.3em] text-[1em] font-bold text-white">{t.today}</span></span>
            </div>
        </Screen>
    )
}

function Practice({ t }: { t: Labels }) {
    return (
        <Screen className="bg-[#3b0f1c] text-[#f6e9dd]">
            <svg viewBox="0 0 400 560" className="absolute -right-[2%] top-0 h-full" fill="#5a1a2c"><path d="M90 0h310v560H190Z" /><path fill="#c98a4b" d="M128 210h64l62 350h-64Z" /></svg>
            <div className="relative flex h-full flex-col p-[2.6em]">
                <div className="flex gap-[2em] text-[1.1em]"><span className="mr-auto font-bold">Alegato</span><span>{t.nav1}</span><span>{t.nav2}</span></div>
                <p className="mt-auto max-w-[8.5em] font-title text-[4.5em] font-medium leading-[0.96] tracking-[-0.05em]">{t.title}</p>
                <div className="mt-[2em] flex flex-wrap gap-[0.7em]">
                    {[t.a, t.b, t.c].map((area, i) => <span key={area} style={order(i)} className={cn("pop rounded-full px-[1.2em] py-[0.7em] text-[1.15em] font-bold", i ? "border border-[#a77a6e]" : "bg-[#f6e9dd] text-[#3b0f1c]")}>{area}</span>)}
                </div>
                <p className="mt-[1.4em] text-[1.15em]">{t.line}</p>
            </div>
        </Screen>
    )
}

function Match({ t }: { t: Labels }) {
    return (
        <Screen className="bg-[#0f5c3a] text-white">
            <svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" stroke="#3c8d63" strokeWidth="6">
                <path fill="#0c5033" stroke="none" d="M0 0h170l-90 620H0ZM340 0h170l-90 620H250ZM680 0h170l-90 620H590Z" />
                <path d="M500 0v620" /><circle className="trace" pathLength={1} cx="500" cy="310" r="150" />
            </svg>
            <div className="relative flex h-full flex-col p-[2.6em]">
                <div className="flex justify-between text-[1.15em] font-bold"><span>Minuto Uno</span><span>{t.when}</span></div>
                <div className="my-auto grid grid-cols-[1fr_auto_1fr] items-center gap-[2em] text-center">
                    <span className="font-title text-[3em] font-medium leading-[1] tracking-[-0.04em]">{t.home}</span>
                    <span className="bg-[#f5f04a] px-[1em] py-[0.5em] font-title text-[2em] font-medium text-[#0c3a25] [clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)]">vs</span>
                    <span className="font-title text-[3em] font-medium leading-[1] tracking-[-0.04em]">{t.away}</span>
                </div>
                <div className="grid grid-cols-3 gap-[0.9em] text-[#0c3a25]">
                    {[[t.a, "S/ 25"], [t.b, "S/ 40"], [t.c, "S/ 70"]].map(([zone, price], i) => (
                        <div key={zone} style={order(i)} className={cn("pop rounded-[0.8em] p-[1.2em]", i === 1 ? "bg-[#f5f04a]" : "bg-white")}><p className="text-[1.15em] font-bold">{zone}</p><p className="mt-[0.2em] font-title text-[1.7em] font-medium tabular-nums">{price}</p></div>
                    ))}
                </div>
            </div>
        </Screen>
    )
}

const SCREENS: Record<string, (props: { t: Labels }) => ReactNode> = {
    health: Health, reader: Reader, routes: Routes, learning: Learning, planning: Planning, practice: Practice, match: Match,
}

export function ConceptScreen({ id, labels }: { id: string; labels: Labels }) {
    const View = SCREENS[id]
    return View ? <View t={labels} /> : null
}
