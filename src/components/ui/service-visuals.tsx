"use client"

import { memo } from "react"
import { Apple, Bell, Workflow } from "lucide-react"

const GLASS =
    "absolute top-6 right-0 bottom-0 left-6 overflow-hidden rounded-tl-xl bg-white/[0.04] backdrop-blur-3xl border border-white/[0.08] shadow-2xl"

// --- 2. SaaS: Metrics dashboard ---
export const MetricsVisual = memo(function MetricsVisual() {
    const bars = [42, 68, 55, 78, 62, 85, 72]
    return (
        <div className={GLASS}>
            <div className="px-5 pt-4 pb-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/50">
                    MRR overview
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#ff5500]/[0.12] border border-[#ff5500]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7a2e] animate-pulse" />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#ff7a2e]">
                        live
                    </span>
                </span>
            </div>
            <div className="px-5 py-4 grid grid-cols-3 gap-3 border-b border-white/[0.06]">
                {[
                    { label: "MRR", value: "$48.2k", delta: "+12.4%" },
                    { label: "Churn", value: "1.8%", delta: "-0.3%" },
                    { label: "Seats", value: "2,341", delta: "+214" },
                ].map((k) => (
                    <div key={k.label}>
                        <p className="font-mono text-[9px] tracking-widest uppercase text-white/40">
                            {k.label}
                        </p>
                        <p className="mt-1 font-title text-lg tracking-tight text-white">
                            {k.value}
                        </p>
                        <p className="font-mono text-[10px] text-[#ff7a2e]">{k.delta}</p>
                    </div>
                ))}
            </div>
            <div className="flex-1 px-5 pt-4 pb-6">
                <div className="flex items-end justify-between gap-2 h-[72px]">
                    {bars.map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 rounded-t-sm bg-gradient-to-t from-[#ff5500]/70 to-[#ffaa33]/60"
                            style={{ height: `${h}%` }}
                        />
                    ))}
                </div>
                <div className="mt-2 flex justify-between font-mono text-[9px] tracking-widest uppercase text-white/30">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                </div>
            </div>
        </div>
    )
})

// --- 3. Apps Nativas: Phone mockup + notification ---
export const PhoneVisual = memo(function PhoneVisual() {
    return (
        <div className={GLASS}>
            <div className="absolute inset-0 flex items-end justify-center pb-4">
                <div className="relative w-[160px] h-[250px] rounded-[28px] border border-white/15 bg-black/60 backdrop-blur-xl overflow-hidden shadow-2xl">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black/80 border border-white/10" />
                    <div className="absolute top-8 inset-x-3 flex items-center justify-between font-mono text-[8px] text-white/60">
                        <span>9:41</span>
                        <Apple className="w-2.5 h-2.5" />
                    </div>
                    <div className="absolute top-14 inset-x-3 flex flex-col gap-2">
                        <div className="p-2 rounded-lg bg-white/[0.06] border border-white/10 backdrop-blur-md">
                            <div className="flex items-center gap-1.5 mb-1">
                                <Bell className="w-2.5 h-2.5 text-[#ff7a2e]" />
                                <span className="font-mono text-[8px] uppercase tracking-wider text-white/70">
                                    Velion
                                </span>
                                <span className="ml-auto font-mono text-[7px] text-white/40">
                                    now
                                </span>
                            </div>
                            <p className="font-sans text-[9px] leading-snug text-white/80">
                                Nuevo pedido #A-2031
                            </p>
                            <p className="font-sans text-[8px] leading-snug text-white/40">
                                $248.50 · María L.
                            </p>
                        </div>
                        <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 backdrop-blur-md">
                            <div className="flex items-center gap-1.5 mb-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                                <span className="font-mono text-[8px] uppercase tracking-wider text-white/70">
                                    Sync
                                </span>
                                <span className="ml-auto font-mono text-[7px] text-white/40">
                                    2m
                                </span>
                            </div>
                            <p className="font-sans text-[9px] leading-snug text-white/70">
                                Offline queue vaciada
                            </p>
                        </div>
                    </div>
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 rounded-full bg-white/25" />
                </div>
            </div>
            <div className="absolute top-5 left-5 font-mono text-[9px] tracking-[0.25em] uppercase text-white/40">
                iOS · Android
            </div>
        </div>
    )
})

// --- 4. Automatización: Workflow graph ---
export const WorkflowVisual = memo(function WorkflowVisual() {
    const nodes = [
        { x: 12, y: 30, label: "Webhook", color: "#ff7a2e" },
        { x: 42, y: 20, label: "Transform", color: "#ff5500" },
        { x: 42, y: 60, label: "Enrich", color: "#ff5500" },
        { x: 75, y: 30, label: "CRM", color: "#ffaa33" },
        { x: 75, y: 75, label: "Slack", color: "#ffaa33" },
    ]
    return (
        <div className={GLASS}>
            <div className="absolute top-5 left-5 flex items-center gap-2 font-mono text-[9px] tracking-[0.25em] uppercase text-white/40">
                <Workflow className="w-3 h-3 text-[#ff7a2e]" />
                n8n · event graph
            </div>
            <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="wf-line" x1="0" x2="1">
                        <stop offset="0%" stopColor="#ff5500" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#ffaa33" stopOpacity="0.2" />
                    </linearGradient>
                </defs>
                {[
                    ["12,30", "42,20"],
                    ["12,30", "42,60"],
                    ["42,20", "75,30"],
                    ["42,60", "75,30"],
                    ["42,60", "75,75"],
                ].map(([a, b], i) => {
                    const [x1, y1] = a.split(",").map(Number)
                    const [x2, y2] = b.split(",").map(Number)
                    return (
                        <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="url(#wf-line)"
                            strokeWidth="0.4"
                            strokeDasharray="1.5 1.5"
                        />
                    )
                })}
            </svg>
            {nodes.map((n) => (
                <div
                    key={n.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 backdrop-blur-md font-mono text-[9px] tracking-wider text-white/75 shadow-lg"
                    style={{
                        left: `${n.x}%`,
                        top: `${n.y}%`,
                        borderColor: `${n.color}30`,
                    }}
                >
                    <span
                        className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                        style={{ backgroundColor: n.color }}
                    />
                    {n.label}
                </div>
            ))}
        </div>
    )
})

// --- 5. Marca: Brand palette + type preview ---
export const BrandVisual = memo(function BrandVisual() {
    const swatches = [
        { hex: "#0a0a0a", name: "Void" },
        { hex: "#ff5500", name: "Ignite" },
        { hex: "#ff7a2e", name: "Ember" },
        { hex: "#ffaa33", name: "Solar" },
        { hex: "#f4eee8", name: "Canvas" },
    ]
    return (
        <div className={GLASS}>
            <div className="px-5 pt-4 pb-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/50">
                    brand kit
                </span>
                <span className="font-mono text-[10px] text-white/30">v 2.1</span>
            </div>
            <div className="px-5 py-4">
                <p className="font-serif italic text-2xl leading-none text-white">
                    Velion
                </p>
                <p className="mt-1 font-title text-xs tracking-[0.4em] uppercase text-white/60">
                    engineered · with · intent
                </p>
            </div>
            <div className="px-5 pb-5">
                <div className="flex gap-2">
                    {swatches.map((s) => (
                        <div key={s.hex} className="flex-1">
                            <div
                                className="w-full h-10 rounded-md border border-white/10 shadow-md"
                                style={{ backgroundColor: s.hex }}
                            />
                            <p className="mt-1.5 font-mono text-[8px] tracking-wider uppercase text-white/50">
                                {s.name}
                            </p>
                            <p className="font-mono text-[8px] text-white/30">
                                {s.hex}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
})
