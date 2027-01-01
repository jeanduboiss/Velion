"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Play, RotateCw } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"

type Copy = SiteCopy["demoUi"]["flow"]
type Entry = { text: string; kind: "ok" | "skip" | "warn" | "end" }

const CRM_STEP = 2
const STEP_MS = 650

export default function FlowDemo({ copy }: { copy: Copy }) {
    const [enabled, setEnabled] = useState(() => copy.steps.map(() => true))
    const [failCrm, setFailCrm] = useState(false)
    const [cursor, setCursor] = useState(-1)
    const [log, setLog] = useState<Entry[]>([])
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const running = cursor >= 0

    useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

    const run = () => {
        setLog([])
        const tick = (index: number) => {
            if (index === copy.steps.length) {
                setCursor(-1)
                const pending = failCrm && enabled[CRM_STEP]
                setLog((lines) => [...lines, { text: pending ? copy.endFail : copy.end, kind: "end" }])
                return
            }
            setCursor(index)
            timer.current = setTimeout(() => {
                const entry: Entry = !enabled[index]
                    ? { text: `${copy.skipped}: ${copy.steps[index][0]}`, kind: "skip" }
                    : index === CRM_STEP && failCrm
                        ? { text: copy.crmFail, kind: "warn" }
                        : { text: copy.lines[index], kind: "ok" }
                setLog((lines) => [...lines, entry])
                tick(index + 1)
            }, STEP_MS)
        }
        tick(0)
    }

    return (
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14 lg:p-10">
            <ol className="relative">
                <span aria-hidden="true" className="absolute bottom-10 left-[1.3rem] top-10 w-0.5 bg-ink/15" />
                {copy.steps.map(([title, sub, locked], index) => {
                    const on = enabled[index]
                    const finished = running ? index < cursor : log.length > 0
                    return (
                        <li key={String(title)} className="relative flex items-center gap-4 py-2.5">
                            <span aria-hidden="true" className={cn("relative grid h-11 w-11 flex-none place-items-center rounded-full border-2 transition-colors duration-200", index === cursor ? "border-accented bg-panel text-accented" : finished && on ? "border-action bg-action text-white" : "border-ink/25 bg-panel text-soft")}>
                                {index === cursor ? <RotateCw size={18} className="animate-spin" /> : finished && on ? <Check size={18} /> : <span className="h-2 w-2 rounded-full bg-current" />}
                            </span>
                            <span className={cn("min-w-0 flex-1 transition-opacity duration-200", !on && "opacity-60")}>
                                <span className="block font-bold">{title}</span>
                                <span className="block text-sm text-soft">{sub}</span>
                            </span>
                            {locked ? (
                                <span className="text-right text-sm text-soft">{copy.required}</span>
                            ) : (
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={on}
                                    aria-label={String(title)}
                                    disabled={running}
                                    onClick={() => { setLog([]); setEnabled((list) => list.map((value, i) => (i === index ? !value : value))) }}
                                    className="grid h-11 w-14 flex-none place-items-center disabled:opacity-60"
                                >
                                    <span className={cn("block h-7 w-12 rounded-full border p-0.5 transition-colors duration-200", on ? "border-action bg-action" : "border-ink/50 bg-transparent")}>
                                        <span className={cn("block h-[1.375rem] w-[1.375rem] rounded-full transition-transform duration-200 [transition-timing-function:var(--ease-out)]", on ? "translate-x-5 bg-white" : "bg-ink/60")} />
                                    </span>
                                </button>
                            )}
                        </li>
                    )
                })}
            </ol>
            <div className="flex min-w-0 flex-col gap-4">
                {/* The contact's record fills in as each step finishes. */}
                <div className="rounded-2xl bg-raised p-5 shadow-[0_1.5rem_2.5rem_-1.5rem_rgb(0_0_0/0.35)] sm:p-6">
                    <div className="flex items-center gap-4">
                        <span aria-hidden="true" className="grid h-12 w-12 flex-none place-items-center rounded-full bg-action font-title text-lg text-white">A</span>
                        <p><span className="block text-lg font-bold leading-tight">{copy.lead}</span><span className="block">{copy.message}</span></p>
                    </div>
                    <dl className="mt-5 grid grid-cols-2 gap-2.5">
                        {copy.fields.map(([label, value], i) => {
                            const step = i + 1
                            const ready = enabled[step] && (running ? cursor > step : log.length > 0)
                            const waiting = step === CRM_STEP && failCrm
                            return (
                                <div key={label} className={cn("rounded-xl border-2 p-3 transition-colors duration-200", ready ? "border-action bg-panel" : "border-dashed border-ink/25")}>
                                    <dt className="text-sm text-soft">{label}</dt>
                                    <dd className={cn("min-h-6 font-bold", ready && "pop", ready && waiting && "text-accented")}>{ready ? (waiting ? copy.queued : value) : ""}</dd>
                                </div>
                            )
                        })}
                    </dl>
                </div>
                <button type="button" onClick={run} disabled={running} className="btn btn-action disabled:opacity-70">
                    <Play size={16} aria-hidden="true" />{running ? copy.running : copy.run}
                </button>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
                    <input type="checkbox" checked={failCrm} disabled={running} onChange={(event) => { setLog([]); setFailCrm(event.target.checked) }} className="h-5 w-5 accent-[rgb(var(--action))]" />
                    {copy.fail}
                </label>
                <div className="min-h-[13.5rem] flex-1 px-1">
                    <p className="pb-3 text-sm font-bold">{copy.log}</p>
                    <ul aria-live="polite" className="flex flex-col gap-2.5 text-sm">
                        {log.length === 0 && !running && <li className="text-soft">{copy.logEmpty}</li>}
                        {log.map((entry) => (
                            <li key={entry.text} className={cn("pop", entry.kind === "skip" && "text-soft", entry.kind === "warn" && "font-bold text-accented", entry.kind === "end" && "mt-1 border-t border-ink/12 pt-3 font-bold")}>{entry.text}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
