"use client"

import { useRef, useLayoutEffect, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

// ──────────────────────────────────────────────────────
// TYPES
// ──────────────────────────────────────────────────────

interface Service {
    number: string
    name: string
    tagline: string
    description: string
    tags: string[]
}

// ──────────────────────────────────────────────────────
// VISUALS ABSTRACTOS — uno por servicio
// ──────────────────────────────────────────────────────

// Líneas de código predefinidas (sin Math.random)
const CODE_LINES = [
    { kw: 14, rest: 46, indent: 0 },
    { kw: 0,  rest: 28, indent: 0 },
    { kw: 0,  rest: 55, indent: 16 },
    { kw: 11, rest: 22, indent: 24 },
    { kw: 8,  rest: 36, indent: 24 },
    { kw: 0,  rest: 30, indent: 16 },
    { kw: 0,  rest: 0,  indent: 0  },
    { kw: 18, rest: 44, indent: 8  },
    { kw: 0,  rest: 60, indent: 16 },
    { kw: 0,  rest: 47, indent: 16 },
    { kw: 0,  rest: 0,  indent: 8  },
]

function SoftwareVisual() {
    return (
        <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/[0.06] flex flex-col"
             style={{ background: "linear-gradient(155deg, rgba(16,14,20,0.98) 0%, rgba(28,22,34,0.96) 100%)" }}>

            {/* Top bar */}
            <div className="flex items-center gap-2 px-5 py-4 border-b border-white/[0.05] flex-shrink-0">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <div className="w-3 h-3 rounded-full bg-[#ff5500]/50" />
                </div>
                <span className="font-mono text-[10px] text-white/20 ml-2 tracking-wider">velion_core.ts</span>
            </div>

            {/* Code */}
            <div className="p-6 flex flex-col gap-[9px] flex-1">
                {CODE_LINES.map((line, i) => (
                    <motion.div key={i} className="flex items-center"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.5 }}>
                        <span className="font-mono text-[9px] text-white/[0.12] w-5 text-right mr-4 flex-shrink-0">{i + 1}</span>
                        <div className="flex items-center gap-2 flex-1" style={{ paddingLeft: line.indent }}>
                            {line.kw > 0 && (
                                <div className="h-[7px] rounded-full bg-[#ff5500]/35 flex-shrink-0" style={{ width: `${line.kw}%` }} />
                            )}
                            {line.rest > 0 && (
                                <div className="h-px rounded-full bg-white/[0.07]" style={{ width: `${line.rest}%` }} />
                            )}
                        </div>
                    </motion.div>
                ))}

                {/* Cursor parpadeante */}
                <div className="flex items-center ml-9 mt-1">
                    <motion.div className="w-[2px] h-5 bg-[#ff5500] rounded-full"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity }} />
                </div>
            </div>

            <span className="font-mono text-[8px] tracking-[0.3em] text-white/[0.08] uppercase p-5 pt-0 text-right">
                Velion_Core_System
            </span>
        </div>
    )
}

const METRICS = [
    { label: "Uptime",  value: "99.9%" },
    { label: "Users",   value: "12.4k" },
    { label: "MRR",     value: "$48k"  },
]
const BAR_HEIGHTS = [38, 62, 45, 80, 53, 91, 68]

function SaaSVisual() {
    return (
        <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/[0.06] flex flex-col p-6 gap-5"
             style={{ background: "linear-gradient(155deg, rgba(16,14,20,0.98) 0%, rgba(28,22,34,0.96) 100%)" }}>

            {/* Métricas */}
            <div className="grid grid-cols-3 gap-3 flex-shrink-0">
                {METRICS.map((m, i) => (
                    <motion.div key={m.label}
                        className="rounded-2xl p-3 border border-white/[0.06]"
                        style={{ background: "rgba(255,255,255,0.02)" }}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}>
                        <p className="font-mono text-[9px] tracking-wider text-white/25 mb-1">{m.label}</p>
                        <p className="font-mono text-sm font-bold text-white">{m.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Gráfico de barras */}
            <div className="flex items-end gap-[5px] flex-1">
                {BAR_HEIGHTS.map((h, i) => (
                    <motion.div key={i}
                        className="flex-1 rounded-t-lg border-t border-x"
                        style={{
                            borderColor: "rgba(255,85,0,0.12)",
                            background: `rgba(255,85,0,${0.08 + (h / 100) * 0.35})`,
                        }}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.15 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    />
                ))}
            </div>

            {/* Status */}
            <div className="flex items-center gap-3 pt-3 border-t border-white/[0.05] flex-shrink-0">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                <span className="font-mono text-[9px] tracking-widest text-white/25 uppercase">System Operational</span>
            </div>
        </div>
    )
}

function MobileVisual() {
    return (
        <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/[0.06] flex items-center justify-center"
             style={{ background: "linear-gradient(155deg, rgba(16,14,20,0.98) 0%, rgba(28,22,34,0.96) 100%)" }}>

            {/* Phone frame */}
            <div className="relative flex flex-col overflow-hidden"
                 style={{
                     width: 160, height: 300, borderRadius: 28,
                     border: "1.5px solid rgba(255,255,255,0.1)",
                     background: "rgba(10,8,14,0.9)",
                 }}>

                {/* Dynamic Island */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-black rounded-full z-10" />

                {/* Status bar */}
                <div className="flex justify-between items-center px-4 pt-8 pb-2 flex-shrink-0">
                    <span className="font-mono text-[7px] text-white/30">9:41</span>
                    <span className="font-mono text-[7px] text-white/30">●●●</span>
                </div>

                {/* App content */}
                <div className="flex flex-col gap-3 px-3 flex-1">
                    {/* Header */}
                    <div className="h-5 rounded-lg bg-[#ff5500]/25 border border-[#ff5500]/10" />

                    {/* Cards */}
                    {[70, 100, 55].map((w, i) => (
                        <motion.div key={i}
                            className="h-10 rounded-xl bg-white/[0.04] border border-white/[0.06]"
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
                            style={{ width: `${w}%` }}
                        />
                    ))}

                    {/* Notification badge */}
                    <motion.div
                        className="self-start flex items-center gap-2 px-3 py-2 rounded-xl border border-[#ff5500]/20 mt-auto"
                        style={{ background: "rgba(255,85,0,0.08)" }}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                        <span className="font-mono text-[7px] text-white/40">New commit pushed</span>
                    </motion.div>
                </div>

                {/* Home indicator */}
                <div className="w-12 h-1 bg-white/20 rounded-full mx-auto my-3 flex-shrink-0" />
            </div>
        </div>
    )
}

// Nodos del flow con posiciones fijas
const FLOW_NODES = [
    { x: "8%",  y: "50%", label: "Input"  },
    { x: "28%", y: "30%", label: "Parse"  },
    { x: "50%", y: "50%", label: "Logic"  },
    { x: "72%", y: "30%", label: "Action" },
    { x: "90%", y: "50%", label: "Output" },
]

function AutomationVisual() {
    const [active, setActive] = useState(0)

    useEffect(() => {
        const id = setInterval(() => {
            setActive(prev => (prev + 1) % FLOW_NODES.length)
        }, 800)
        return () => clearInterval(id)
    }, [])

    return (
        <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/[0.06] relative"
             style={{ background: "linear-gradient(155deg, rgba(16,14,20,0.98) 0%, rgba(28,22,34,0.96) 100%)" }}>

            {/* SVG paths */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                {/* Líneas conectoras */}
                {FLOW_NODES.slice(0, -1).map((node, i) => {
                    const next = FLOW_NODES[i + 1]
                    const x1 = parseFloat(node.x) * 4
                    const y1 = parseFloat(node.y) * 2
                    const x2 = parseFloat(next.x) * 4
                    const y2 = parseFloat(next.y) * 2
                    return (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke="rgba(255,255,255,0.06)" strokeWidth="1"
                            strokeDasharray="4 4" />
                    )
                })}

                {/* Pulso viajando */}
                {FLOW_NODES.slice(0, -1).map((node, i) => {
                    const next = FLOW_NODES[i + 1]
                    const x1 = parseFloat(node.x) * 4
                    const y1 = parseFloat(node.y) * 2
                    const x2 = parseFloat(next.x) * 4
                    const y2 = parseFloat(next.y) * 2
                    const isActive = active === i
                    return isActive ? (
                        <motion.circle key={`pulse-${i}`} r="4" fill="#ff5500"
                            initial={{ cx: x1, cy: y1 }}
                            animate={{ cx: x2, cy: y2 }}
                            transition={{ duration: 0.8, ease: "linear" }} />
                    ) : null
                })}
            </svg>

            {/* Nodos */}
            {FLOW_NODES.map((node, i) => (
                <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2"
                     style={{ left: node.x, top: node.y }}>
                    <motion.div
                        className="w-12 h-12 rounded-full border flex items-center justify-center"
                        animate={{
                            borderColor: active === i ? "rgba(255,85,0,0.6)" : "rgba(255,255,255,0.08)",
                            boxShadow: active === i ? "0 0 20px rgba(255,85,0,0.25)" : "none",
                            background: active === i ? "rgba(255,85,0,0.1)" : "rgba(255,255,255,0.02)",
                        }}
                        transition={{ duration: 0.3 }}>
                        <div className={cn("w-2.5 h-2.5 rounded-full transition-colors duration-300",
                            active === i ? "bg-[#ff5500]" : "bg-white/20")} />
                    </motion.div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[8px] text-white/20 whitespace-nowrap">
                        {node.label}
                    </span>
                </div>
            ))}

            {/* Label */}
            <span className="absolute bottom-5 right-6 font-mono text-[9px] tracking-[0.3em] text-white/[0.1] uppercase">
                Pipeline_Active
            </span>
        </div>
    )
}

function BrandVisual() {
    return (
        <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/[0.06] flex flex-col items-center justify-center gap-8 relative"
             style={{ background: "linear-gradient(155deg, rgba(16,14,20,0.98) 0%, rgba(28,22,34,0.96) 100%)" }}>

            {/* Gran letra V */}
            <motion.span
                className="font-title leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(6rem, 18vw, 14rem)", color: "rgba(255,255,255,0.04)" }}
                animate={{ opacity: [0.04, 0.09, 0.04] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                V
            </motion.span>

            {/* Overlay con contenido */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-8">
                {/* Tipografía specimen */}
                <div className="text-center">
                    <p className="font-title text-white/10 text-5xl tracking-tight">Velion</p>
                    <p className="font-mono text-white/10 text-xs tracking-[0.5em] mt-2">DIGITAL AGENCY</p>
                </div>

                {/* Paleta de colores */}
                <div className="flex items-center gap-3">
                    {[
                        { bg: "#ff5500", label: "Primary" },
                        { bg: "#ffaa33", label: "Accent"  },
                        { bg: "#4968a9", label: "Deep"    },
                        { bg: "#ffffff", label: "White"   },
                        { bg: "#0d0d0d", label: "Dark"    },
                    ].map((swatch, i) => (
                        <motion.div key={swatch.label}
                            className="flex flex-col items-center gap-2"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08, duration: 0.6 }}>
                            <div className="w-8 h-8 rounded-xl border border-white/10"
                                 style={{ background: swatch.bg }} />
                            <span className="font-mono text-[7px] text-white/20">{swatch.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Peso tipográfico */}
                <div className="flex items-baseline gap-4">
                    {["Light", "Regular", "Bold"].map((w, i) => (
                        <span key={w}
                            className="font-title text-white/[0.12]"
                            style={{
                                fontSize: `${14 + i * 4}px`,
                                fontWeight: [300, 400, 700][i],
                            }}>
                            {w}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}

function ServiceVisual({ index }: { index: number }) {
    const visuals = [
        <SoftwareVisual   key="software"    />,
        <SaaSVisual       key="saas"        />,
        <MobileVisual     key="mobile"      />,
        <AutomationVisual key="automation"  />,
        <BrandVisual      key="brand"       />,
    ]
    return visuals[index] ?? null
}

// Animaciones se definen inline usando el valor `dir` del estado

// ──────────────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ──────────────────────────────────────────────────────

export function ServicesShowcase() {
    const t = useTranslations("servicios.showcase")
    const services = t.raw("services") as Service[]

    const desktopRef = useRef<HTMLDivElement>(null)
    const prevIdxRef = useRef(0)

    const [{ index: activeIndex, dir }, setState] = useState({ index: 0, dir: 1 })
    const [scrollProgress, setScrollProgress] = useState(0)

    // ── Desktop: GSAP ScrollTrigger pin ──
    useLayoutEffect(() => {
        const el = desktopRef.current
        if (!el) return

        const ctx = gsap.context(() => {
            const n = services.length
            const totalH = (n - 1) * window.innerHeight

            ScrollTrigger.create({
                trigger: el,
                start: "top top",
                end: `+=${totalH}`,
                pin: true,
                pinSpacing: true,
                onUpdate(self) {
                    const raw = Math.floor(self.progress * n)
                    const idx = Math.min(raw, n - 1)
                    setScrollProgress(self.progress)
                    if (idx !== prevIdxRef.current) {
                        const newDir = idx > prevIdxRef.current ? 1 : -1
                        prevIdxRef.current = idx
                        setState({ index: idx, dir: newDir })
                    }
                },
            })
        }, desktopRef)

        const timer = setTimeout(() => ScrollTrigger.refresh(), 400)

        return () => {
            ctx.revert()
            clearTimeout(timer)
        }
    }, [services.length])

    const service = services[activeIndex]

    return (
        <>
            {/* ─── MÓVIL: cards apiladas ─── */}
            <div className="md:hidden w-full py-16">
                <div className="px-6 mb-12">
                    <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#ff5500]">
                        {t("label")}
                    </span>
                </div>
                {services.map((svc, i) => (
                    <motion.div key={i}
                        className="px-6 py-12 border-t border-white/[0.06]"
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>

                        <div className="flex items-center gap-4 mb-6">
                            <span className="font-mono text-[#ff5500] text-sm">{svc.number}</span>
                            <div className="h-px w-8 bg-[#ff5500]/30" />
                        </div>
                        <h3 className="font-title text-4xl text-white mb-3 leading-tight tracking-tight">
                            {svc.name}
                        </h3>
                        <p className="font-mono text-xs tracking-widest uppercase text-[#ff5500] mb-6">
                            {svc.tagline}
                        </p>
                        <p className="text-white/40 leading-relaxed mb-8">{svc.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {svc.tags.map(tag => (
                                <span key={tag}
                                    className="px-3 py-1 text-[10px] font-mono tracking-wider text-white/40 border border-white/10 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* ─── DESKTOP: sticky pin con GSAP ─── */}
            <div
                ref={desktopRef}
                className="hidden md:flex h-screen w-full overflow-hidden relative"
            >
                {/* Barra de progreso superior */}
                <motion.div
                    className="absolute top-0 left-0 h-[1px] bg-[#ff5500] z-20"
                    style={{ width: `${scrollProgress * 100}%` }}
                    transition={{ duration: 0.1 }}
                />

                {/* Número en background */}
                <AnimatePresence mode="wait">
                    <motion.span
                        key={`bg-num-${activeIndex}`}
                        className="absolute right-0 bottom-0 font-title text-[28vw] leading-none tracking-tighter text-white select-none pointer-events-none z-0"
                        style={{ opacity: 0.018 }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.018 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}>
                        {service.number}
                    </motion.span>
                </AnimatePresence>

                {/* CONTENIDO PRINCIPAL */}
                <div className="relative z-10 flex w-full h-full">

                    {/* ── PANEL IZQUIERDO: info del servicio ── */}
                    <div className="flex flex-col justify-between w-1/2 px-16 lg:px-24 py-12">

                        {/* Top: label + counter */}
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-white/25">
                                {t("label")}
                            </span>
                            <AnimatePresence mode="wait">
                                <motion.span key={`counter-${activeIndex}`}
                                    className="font-mono text-sm text-white/20"
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.25 }}>
                                    {service.number} <span className="text-white/10">{t("counter")} {String(services.length).padStart(2, "0")}</span>
                                </motion.span>
                            </AnimatePresence>
                        </div>

                        {/* Centro: contenido del servicio */}
                        <AnimatePresence mode="wait">
                            <motion.div key={`content-${activeIndex}`}
                                initial={{ opacity: 0, y: dir * 48 }}
                                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
                                exit={{ opacity: 0, y: dir * -48, transition: { duration: 0.3 } }}
                                className="flex flex-col gap-6">

                                {/* Número */}
                                <div className="flex items-center gap-4">
                                    <span className="font-mono text-[#ff5500] text-base">{service.number}</span>
                                    <div className="h-px w-10 bg-[#ff5500]/30" />
                                </div>

                                {/* Nombre */}
                                <h2 className="font-title text-[clamp(2.5rem,5vw,5rem)] text-white leading-[0.9] tracking-[-0.02em]">
                                    {service.name}
                                </h2>

                                {/* Tagline */}
                                <p className="font-mono text-[11px] tracking-[0.4em] uppercase text-[#ff5500]">
                                    {service.tagline}
                                </p>

                                {/* Descripción */}
                                <p className="text-white/40 text-lg leading-relaxed max-w-md font-light">
                                    {service.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {service.tags.map((tag, i) => (
                                        <motion.span key={`${activeIndex}-${tag}`}
                                            className="px-3 py-1 text-[10px] font-mono tracking-wider text-white/40 border border-white/[0.08] rounded-full hover:border-[#ff5500]/40 hover:text-white/70 transition-colors cursor-default"
                                            initial={{ opacity: 0, scale: 0.85 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.25 + i * 0.04, duration: 0.35 }}>
                                            {tag}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Bottom: puntos de progreso */}
                        <div className="flex items-center gap-3">
                            {services.map((_, i) => (
                                <motion.div key={i}
                                    className="h-[3px] rounded-full"
                                    animate={{
                                        width: i === activeIndex ? 28 : 6,
                                        background: i === activeIndex ? "#ff5500" : "rgba(255,255,255,0.15)",
                                    }}
                                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* ── PANEL DERECHO: visual abstracto ── */}
                    <div className="flex items-center justify-center w-1/2 py-12 pr-12 lg:pr-24">
                        <div className="w-full h-full max-w-xl">
                            <AnimatePresence mode="wait">
                                <motion.div key={`visual-${activeIndex}`}
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    animate={{ opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
                                    exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.3 } }}
                                    className="w-full h-full">
                                    <ServiceVisual index={activeIndex} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Separador vertical */}
                <div className="absolute left-1/2 top-[15%] bottom-[15%] w-px bg-white/[0.04] z-10" />
            </div>
        </>
    )
}
