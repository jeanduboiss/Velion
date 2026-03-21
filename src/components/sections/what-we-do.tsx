"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Server, Database, Globe, Shield, Cloud, MonitorSmartphone } from "lucide-react"
import { AnimatedBeam } from "@/components/ui/animated-beam"

/* ─── Types ─────────────────────────────────── */

interface ServiceItem {
    title: string
    description: string
}

/* ─── Animation Constants ───────────────────── */

const SMOOTH_SPRING = { type: "spring" as const, stiffness: 300, damping: 30 }
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const

/* ─── Product Design Animation ──────────────── */
/* 3 stacking UI cards that smoothly shuffle in a loop */

function ProductDesignAnimation() {
    const CARDS = [
        {
            label: "Analytics",
            gradient: "from-[#ff5500]/10 to-[#ff5500]/4",
            accent: "#ff5500",
            lines: [70, 50, 85],
        },
        {
            label: "Pipeline",
            gradient: "from-[#ffffff]/6 to-[#ffffff]/2",
            accent: "#ffffff",
            lines: [60, 80, 45],
        },
        {
            label: "Revenue",
            gradient: "from-[#ff7a2e]/8 to-[#ffaa33]/4",
            accent: "#ff7a2e",
            lines: [80, 55, 70],
        },
    ]

    /* order[0] = top card, order[2] = bottom card */
    const [order, setOrder] = useState([0, 1, 2])

    useEffect(() => {
        const id = setInterval(() => {
            setOrder((prev) => {
                const next = [...prev]
                const top = next.shift()!
                next.push(top)
                return next
            })
        }, 2200)
        return () => clearInterval(id)
    }, [])

    /* z-index and positional offsets per stack depth */
    const depthStyles = [
        { zIndex: 30, y: 0, scale: 1, opacity: 1 },
        { zIndex: 20, y: 14, scale: 0.95, opacity: 0.7 },
        { zIndex: 10, y: 26, scale: 0.90, opacity: 0.45 },
    ]

    const cardSpring = { type: "spring" as const, stiffness: 200, damping: 28 }

    return (
        <div className="relative w-full h-[480px]">
            <div className="relative w-[280px] h-[180px]">
                {order.map((cardIdx, depth) => {
                    const card = CARDS[cardIdx]
                    const ds = depthStyles[depth]
                    return (
                        <motion.div
                            key={cardIdx}
                            className={`absolute inset-0 rounded-2xl border border-white/[0.06] bg-gradient-to-br ${card.gradient} bg-[#141414] p-5 flex flex-col justify-between overflow-hidden`}
                            style={{ backgroundColor: "#141414", zIndex: ds.zIndex }}
                            animate={{
                                y: ds.y,
                                scale: ds.scale,
                                opacity: ds.opacity,
                            }}
                            transition={cardSpring}
                        >
                            {/* Card header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <motion.div
                                        className="w-[7px] h-[7px] rounded-full"
                                        style={{ backgroundColor: card.accent, opacity: 0.8 }}
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 2.5, repeat: Infinity, delay: cardIdx * 0.4 }}
                                    />
                                    <span
                                        className="text-[9px] font-mono tracking-widest uppercase"
                                        style={{ color: card.accent, opacity: 0.6 }}
                                    >
                                        {card.label}
                                    </span>
                                </div>
                                <div className="h-[3px] w-[28px] rounded-full bg-white/[0.06]" />
                            </div>

                            {/* Bar chart mini */}
                            <div className="flex items-end gap-1.5 h-[52px]">
                                {[40, 65, 45, 80, 55, 70, 90].map((h, j) => (
                                    <motion.div
                                        key={j}
                                        className="flex-1 rounded-[3px]"
                                        style={{
                                            height: `${h}%`,
                                            backgroundColor: card.accent,
                                            opacity: j === 6 ? 0.7 : 0.18,
                                        }}
                                        initial={{ scaleY: 0, originY: 1 }}
                                        animate={{ scaleY: 1 }}
                                        transition={{ delay: 0.1 + j * 0.04, duration: 0.5, ease: "easeOut" }}
                                    />
                                ))}
                            </div>

                            {/* Bottom lines */}
                            <div className="flex flex-col gap-1.5">
                                {card.lines.map((w, j) => (
                                    <div
                                        key={j}
                                        className="h-[3px] rounded-full bg-white/[0.06]"
                                        style={{ width: `${w}%` }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

/* ─── Design Systems Animation ──────────────── */
/* Grid of design tokens animating in with stagger */

function DesignSystemsAnimation() {
    const [count, setCount] = useState(0)
    const bars = [65, 40, 80, 55, 90, 70]

    useEffect(() => {
        let frame = 0
        const target = 2847
        const step = Math.ceil(target / 60)
        const interval = setInterval(() => {
            frame += step
            if (frame >= target) { setCount(target); clearInterval(interval) }
            else setCount(frame)
        }, 16)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative w-full h-[480px]">
            <motion.div
                className="w-full rounded-2xl border border-white/[0.06] bg-[#141414] overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SMOOTH_SPRING}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#ff5500]" />
                        <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">SaaS Dashboard</span>
                    </div>
                    <motion.div
                        className="text-[9px] font-mono text-[#ff5500]/60"
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >● LIVE</motion.div>
                </div>

                {/* Metric cards */}
                <div className="grid grid-cols-3 gap-2 p-3">
                    {[
                        { label: "Users", value: count.toLocaleString(), suffix: "" },
                        { label: "MRR", value: "$12.4", suffix: "k" },
                        { label: "Uptime", value: "99.9", suffix: "%" },
                    ].map((m, i) => (
                        <motion.div
                            key={m.label}
                            className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-2.5"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...SMOOTH_SPRING, delay: 0.1 + i * 0.08 }}
                        >
                            <div className="text-[7px] text-white/30 uppercase tracking-widest mb-1">{m.label}</div>
                            <div className="text-[13px] font-semibold text-white/80">
                                {m.value}<span className="text-[9px] text-[#ff5500]">{m.suffix}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bar chart */}
                <div className="px-3 pb-3">
                    <div className="text-[7px] text-white/20 uppercase tracking-widest mb-2">Revenue / month</div>
                    <div className="flex items-end gap-1.5 h-[60px]">
                        {bars.map((h, i) => (
                            <motion.div
                                key={i}
                                className="flex-1 rounded-t-sm"
                                style={{ background: i === 4 ? "#ff5500" : "rgba(255,255,255,0.08)" }}
                                initial={{ scaleY: 0, originY: 1 }}
                                animate={{ scaleY: 1 }}
                                transition={{ ...SMOOTH_SPRING, delay: 0.3 + i * 0.07 }}
                            >
                                <div style={{ height: `${h}%` }} className="w-full rounded-t-sm" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

/* ─── Native Apps Animation ────────────────── */
/* Phone mockup — modern premium app splash screen */

function NativeAppsAnimation() {
    const sp = { type: "spring" as const, stiffness: 220, damping: 26 }

    return (
        <div className="relative w-full h-[480px] flex items-center justify-center">
            {/* Subtle glow behind phone */}
            <div className="absolute w-[180px] h-[180px] rounded-full bg-[#ff5500]/8 blur-3xl" />

            {/* Phone frame */}
            <motion.div
                className="relative w-[220px] h-[430px] rounded-[38px] border border-white/[0.10] bg-[#080808] overflow-hidden shadow-2xl shadow-black/60"
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...sp, delay: 0.1 }}
            >
                {/* Dynamic island */}
                <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[72px] h-[20px] bg-black rounded-full z-10" />

                {/* Hero gradient background — top half */}
                <motion.div
                    className="absolute top-0 left-0 right-0 h-[220px]"
                    style={{
                        background: "linear-gradient(160deg, #1a0800 0%, #2d0f00 40%, #0a0a0a 100%)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                />

                {/* Status bar */}
                <div className="relative z-10 flex items-center justify-between px-5 pt-3 pb-0">
                    <span style={{ fontSize: 8, color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-neue-haas)", fontWeight: 600 }}>9:41</span>
                    <div className="flex items-center gap-1">
                        <div className="w-[14px] h-[7px] rounded-sm border border-white/30 flex items-center px-[1.5px]">
                            <div className="h-[4px] w-[9px] rounded-[1px] bg-white/55" />
                        </div>
                    </div>
                </div>

                {/* Header */}
                <motion.div
                    className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...sp, delay: 0.45 }}
                >
                    <div>
                        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.40)", fontFamily: "var(--font-neue-haas)" }}>Buenos días</div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.85)", fontWeight: 700, fontFamily: "var(--font-poppins)" }}>Carlos</div>
                    </div>
                    <div className="w-[28px] h-[28px] rounded-full border border-[#ff5500]/50 bg-[#ff5500]/15 flex items-center justify-center">
                        <div style={{ fontSize: 10, color: "#ff5500", fontWeight: 700, fontFamily: "var(--font-poppins)" }}>C</div>
                    </div>
                </motion.div>

                {/* Hero balance card */}
                <motion.div
                    className="relative z-10 mx-3 rounded-2xl overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #ff5500 0%, #cc3300 60%, #8a1a00 100%)" }}
                    initial={{ opacity: 0, scale: 0.88, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ ...sp, delay: 0.55 }}
                >
                    {/* Decorative circles */}
                    <div className="absolute -top-6 -right-6 w-[80px] h-[80px] rounded-full bg-white/[0.07]" />
                    <div className="absolute -bottom-4 -right-2 w-[50px] h-[50px] rounded-full bg-white/[0.05]" />

                    <div className="relative px-4 pt-4 pb-4">
                        <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", letterSpacing: "0.10em" }}>Balance total</div>
                        <motion.div
                            style={{ fontSize: 22, color: "#fff", fontWeight: 800, fontFamily: "var(--font-poppins)", letterSpacing: "-0.02em", lineHeight: 1.2 }}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.75, duration: 0.4 }}
                        >
                            $24,830
                        </motion.div>
                        <div className="flex items-center gap-1 mt-0.5">
                            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.80)", fontFamily: "var(--font-neue-haas)" }}>↑ +8.4%</div>
                            <div style={{ fontSize: 7, color: "rgba(255,255,255,0.50)", fontFamily: "var(--font-neue-haas)" }}>este mes</div>
                        </div>
                        {/* Mini sparkline */}
                        <div className="flex items-end gap-[2.5px] mt-3 h-[22px]">
                            {[35,52,40,68,55,80,62,90,75].map((h, j) => (
                                <motion.div
                                    key={j}
                                    className="flex-1 rounded-t-[1px]"
                                    style={{
                                        height: `${h}%`,
                                        backgroundColor: j === 8 ? "rgba(255,255,255,0.90)" : "rgba(255,255,255,0.28)",
                                    }}
                                    initial={{ scaleY: 0, originY: 1 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ delay: 0.85 + j * 0.04, duration: 0.25 }}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Quick stats row */}
                <motion.div
                    className="relative z-10 flex gap-2 mx-3 mt-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...sp, delay: 0.80 }}
                >
                    {[
                        { label: "Ingresos", value: "$8.4K", up: true  },
                        { label: "Gastos",   value: "$3.1K", up: false },
                        { label: "Ahorro",   value: "62%",   up: true  },
                    ].map((stat, i) => (
                        <div key={i} className="flex-1 rounded-xl bg-white/[0.04] border border-white/[0.06] px-2 py-2 flex flex-col gap-0.5">
                            <div style={{ fontSize: 6, color: "rgba(255,255,255,0.32)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase" }}>{stat.label}</div>
                            <div style={{ fontSize: 9.5, color: stat.up ? "#ff5500" : "rgba(255,255,255,0.70)", fontWeight: 700, fontFamily: "var(--font-poppins)" }}>{stat.value}</div>
                        </div>
                    ))}
                </motion.div>

                {/* Recent transactions */}
                <motion.div
                    className="relative z-10 mx-3 mt-3"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...sp, delay: 0.95 }}
                >
                    <div style={{ fontSize: 7, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Recientes</div>
                    {[
                        { name: "Netflix",   cat: "Suscripción", amount: "-$15", icon: "#ff3300" },
                        { name: "Nómina",    cat: "Ingreso",     amount: "+$2,400", icon: "#ff5500" },
                        { name: "AWS",       cat: "Servicios",   amount: "-$82",  icon: "#cc3300" },
                    ].map((tx, i) => (
                        <motion.div
                            key={i}
                            className="flex items-center gap-2 py-[6px] border-b border-white/[0.04] last:border-0"
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ ...sp, delay: 1.05 + i * 0.09 }}
                        >
                            <div className="w-[22px] h-[22px] rounded-lg flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: `${tx.icon}22`, border: `1px solid ${tx.icon}44` }}>
                                <div className="w-[8px] h-[8px] rounded-sm" style={{ backgroundColor: tx.icon }} />
                            </div>
                            <div className="flex-1">
                                <div style={{ fontSize: 8, color: "rgba(255,255,255,0.72)", fontWeight: 600, fontFamily: "var(--font-poppins)" }}>{tx.name}</div>
                                <div style={{ fontSize: 6.5, color: "rgba(255,255,255,0.28)", fontFamily: "var(--font-neue-haas)" }}>{tx.cat}</div>
                            </div>
                            <div style={{ fontSize: 8.5, color: tx.amount.startsWith("+") ? "#ff5500" : "rgba(255,255,255,0.55)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>{tx.amount}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom tab bar */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[52px] border-t border-white/[0.06] bg-[#080808] flex items-center justify-around px-5 pb-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...sp, delay: 1.2 }}
                >
                    {[true, false, false, false].map((active, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                            <div
                                className="w-[18px] h-[18px] rounded-[5px]"
                                style={{
                                    backgroundColor: active ? "rgba(255,85,0,0.25)" : "rgba(255,255,255,0.06)",
                                    border: active ? "1px solid rgba(255,85,0,0.40)" : "1px solid transparent",
                                }}
                            />
                            {active && <div className="w-[4px] h-[4px] rounded-full bg-[#ff5500]" />}
                        </div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    )
}

/* ─── Brand & Strategy Animation ───────────── */
/* Abstract brand elements assembling: logo, swatches, typography, broadcast */

function BrandStrategyAnimation() {
    return (
        <div className="relative w-full h-[480px]">
            <div className="relative w-full h-full">
                {/* Broadcast rings — centered via style margin trick to avoid transform conflicts */}
                {[0, 1, 2].map((i) => {
                    const size = 80 + i * 48
                    return (
                        <motion.div
                            key={`ring-${i}`}
                            className="absolute rounded-full border border-[#ff5500]"
                            style={{
                                width: size,
                                height: size,
                                top: "40%",
                                left: "50%",
                                marginTop: -size / 2,
                                marginLeft: -size / 2,
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.18, 0], scale: [0.88, 1, 1.12] }}
                            transition={{
                                duration: 3.2,
                                repeat: Infinity,
                                delay: 1.8 + i * 0.55,
                                ease: "easeOut",
                            }}
                        />
                    )
                })}

                {/* Logo circle — centered */}
                <div
                    className="absolute"
                    style={{ top: "40%", left: "50%", transform: "translate(-50%, -50%)" }}
                >
                    {/* Outer ring draws itself */}
                    <motion.svg
                        width="80"
                        height="80"
                        viewBox="0 0 80 80"
                        fill="none"
                        style={{ position: "absolute", top: 0, left: 0 }}
                    >
                        <motion.circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="#ff5500"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
                        />
                        <motion.circle
                            cx="40"
                            cy="40"
                            r="26"
                            stroke="#ff5500"
                            strokeWidth="1"
                            strokeLinecap="round"
                            strokeDasharray="4 6"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.35 }}
                            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.6 }}
                        />
                    </motion.svg>

                    {/* Velion logo centered inside the rings */}
                    <motion.div
                        className="flex items-center justify-center"
                        style={{ width: 80, height: 80 }}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 240, damping: 22, delay: 1.1 }}
                    >
                        <Image
                            src="/assets/logos/Velion-03.svg"
                            alt="Velion"
                            width={32}
                            height={32}
                            className="object-contain"
                            style={{ filter: "brightness(0) invert(1)" }}
                        />
                    </motion.div>
                </div>

                {/* Color swatches - left side */}
                <div className="absolute left-0 top-[25%] flex flex-col gap-2">
                    {["#ff5500", "#ff7a2e", "#ffaa33", "#ffffff"].map((color, i) => (
                        <motion.div
                            key={color}
                            className="flex items-center gap-2"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 24,
                                delay: 1.4 + i * 0.1,
                            }}
                        >
                            <div
                                className="w-[18px] h-[18px] rounded-[5px] border border-white/[0.08]"
                                style={{ backgroundColor: color, opacity: 0.7 }}
                            />
                            <span className="text-[7px] font-mono text-white/20 tracking-wider">
                                {color.toUpperCase()}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* Typography specimen - right side */}
                <div className="absolute right-0 top-[20%] flex flex-col gap-3">
                    {[
                        { size: "text-[16px]", weight: "font-bold", label: "Display" },
                        { size: "text-[12px]", weight: "font-medium", label: "Heading" },
                        { size: "text-[9px]", weight: "font-normal", label: "Body" },
                    ].map((spec, i) => (
                        <motion.div
                            key={spec.label}
                            className="flex flex-col items-end gap-0.5"
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 24,
                                delay: 1.6 + i * 0.12,
                            }}
                        >
                            <span className={`${spec.size} ${spec.weight} text-white/40 leading-none`}>
                                Aa
                            </span>
                            <span className="text-[6px] font-mono text-white/15 tracking-widest uppercase">
                                {spec.label}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom: abstract layout lines */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 w-[140px]">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={`line-${i}`}
                            className="h-[3px] rounded-full bg-white/[0.06]"
                            style={{ width: `${100 - i * 20}%` }}
                            initial={{ scaleX: 0, originX: 0.5 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.6, delay: 2.0 + i * 0.1, ease: "easeOut" }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ─── Architecture & Cloud Animation ────────── */
/* AnimatedBeam hub layout: center node + 3 left + 3 right */

function ArchitectureAnimation() {
    const containerRef = useRef<HTMLDivElement>(null)
    const centerRef = useRef<HTMLDivElement>(null)
    const leftTopRef = useRef<HTMLDivElement>(null)
    const leftMidRef = useRef<HTMLDivElement>(null)
    const leftBotRef = useRef<HTMLDivElement>(null)
    const rightTopRef = useRef<HTMLDivElement>(null)
    const rightMidRef = useRef<HTMLDivElement>(null)
    const rightBotRef = useRef<HTMLDivElement>(null)

    const nodeClass = "z-10 flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-[#141414] shadow-lg"

    return (
        <div className="relative w-full h-[480px] flex items-center justify-center">
            {/* Constrained inner so beams don't stretch across full width */}
            <div
                ref={containerRef}
                className="relative w-[520px] h-[380px] flex items-center justify-center"
            >
                {/* Left column */}
                <div className="absolute left-[8%] top-0 bottom-0 flex flex-col items-center justify-center gap-10">
                    <div ref={leftTopRef} className={nodeClass}>
                        <Globe className="w-5 h-5 text-[#ff5500]" />
                    </div>
                    <div ref={leftMidRef} className={nodeClass}>
                        <Database className="w-5 h-5 text-[#ff5500]" />
                    </div>
                    <div ref={leftBotRef} className={nodeClass}>
                        <Shield className="w-5 h-5 text-[#ff5500]" />
                    </div>
                </div>

                {/* Center hub */}
                <div ref={centerRef} className="z-10 flex items-center justify-center w-16 h-16 rounded-full border-2 border-[#ff5500]/30 bg-[#141414] shadow-xl shadow-[#ff5500]/10">
                    <Server className="w-7 h-7 text-[#ff5500]" />
                </div>

                {/* Right column */}
                <div className="absolute right-[8%] top-0 bottom-0 flex flex-col items-center justify-center gap-10">
                    <div ref={rightTopRef} className={nodeClass}>
                        <Cloud className="w-5 h-5 text-[#ff5500]" />
                    </div>
                    <div ref={rightMidRef} className={nodeClass}>
                        <MonitorSmartphone className="w-5 h-5 text-[#ff5500]" />
                    </div>
                    <div ref={rightBotRef} className={nodeClass}>
                        <Globe className="w-5 h-5 text-[#ff5500]" />
                    </div>
                </div>

                {/* Beams: center → left nodes (reverse) */}
                <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={leftTopRef} curvature={75} reverse gradientStartColor="#ff5500" gradientStopColor="#ff8a33" />
                <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={leftMidRef} reverse gradientStartColor="#ff5500" gradientStopColor="#ff8a33" />
                <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={leftBotRef} curvature={-75} reverse gradientStartColor="#ff5500" gradientStopColor="#ff8a33" />

                {/* Beams: center → right nodes */}
                <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={rightTopRef} curvature={75} gradientStartColor="#ff5500" gradientStopColor="#ff8a33" />
                <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={rightMidRef} gradientStartColor="#ff5500" gradientStopColor="#ff8a33" />
                <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={rightBotRef} curvature={-75} gradientStartColor="#ff5500" gradientStopColor="#ff8a33" />
            </div>
        </div>
    )
}

/* ─── Service Animations Map ────────────────── */

/* ─── Terminal / Code Animation ─────────────── */
/* Typing terminal for Desarrollo de Software */

const CODE_LINES = [
    { indent: 0, text: "const app = createServer({", color: "text-white/60" },
    { indent: 1, text: "port: 8080,", color: "text-[#ff8a33]/70" },
    { indent: 1, text: "database: postgres(),", color: "text-[#ff8a33]/70" },
    { indent: 1, text: "auth: jwt({ secret }),", color: "text-[#ff8a33]/70" },
    { indent: 0, text: "})", color: "text-white/60" },
    { indent: 0, text: "", color: "" },
    { indent: 0, text: "app.route('/api/users')", color: "text-white/50" },
    { indent: 1, text: ".get(authenticate, getUsers)", color: "text-[#ff5500]/80" },
    { indent: 1, text: ".post(validate, createUser)", color: "text-[#ff5500]/80" },
    { indent: 0, text: "", color: "" },
    { indent: 0, text: "▶ Server running on :8080", color: "text-emerald-400/70" },
]

function TerminalAnimation() {
    const [visibleLines, setVisibleLines] = useState(0)

    useEffect(() => {
        if (visibleLines >= CODE_LINES.length) return
        const t = setTimeout(() => setVisibleLines((v) => v + 1), visibleLines === 0 ? 400 : 220)
        return () => clearTimeout(t)
    }, [visibleLines])

    return (
        <div className="relative w-full h-[480px]">
            <motion.div
                className="w-full rounded-2xl border border-white/[0.06] bg-[#0d0d0d] overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SMOOTH_SPRING}
            >
                {/* Title bar */}
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 border-b border-white/[0.06]">
                    <div className="w-[7px] h-[7px] rounded-full bg-white/[0.08]" />
                    <div className="w-[7px] h-[7px] rounded-full bg-white/[0.08]" />
                    <div className="w-[7px] h-[7px] rounded-full bg-white/[0.08]" />
                    <span className="ml-2 text-[9px] font-mono text-white/20 tracking-wider">server.ts</span>
                </div>

                {/* Code area */}
                <div className="p-4 font-mono text-[10px] leading-relaxed space-y-0.5 min-h-[200px]">
                    {CODE_LINES.slice(0, visibleLines).map((line, i) => (
                        <motion.div
                            key={i}
                            className="flex"
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.15 }}
                        >
                            <span className="w-5 text-right mr-3 text-white/15 select-none text-[8px]">{i + 1}</span>
                            <span
                                className={line.color}
                                style={{ paddingLeft: `${line.indent * 14}px` }}
                            >
                                {line.text}
                            </span>
                        </motion.div>
                    ))}
                    {visibleLines < CODE_LINES.length && (
                        <div className="flex">
                            <span className="w-5 text-right mr-3 text-white/15 select-none text-[8px]">{visibleLines + 1}</span>
                            <motion.span
                                className="w-[6px] h-[11px] bg-[#ff5500] inline-block"
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                            />
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    )
}

/* ─── SaaS Dashboard Animation ──────────────── */
/* Miniaturized Velion dashboard with sidebar + cursor interaction loop */

const DASH_CURSOR_SPRING = { type: "spring" as const, stiffness: 38, damping: 22, mass: 0.9 }

/* Nav items with group labels — SaaS product sections */
const DASH_NAV_GROUPS = [
    {
        label: "PRINCIPAL",
        items: [
            { color: "bg-white/30" },  // 0: Overview
            { color: "bg-white/25" },  // 1: Analytics
        ],
    },
    {
        label: "FACTURACIÓN",
        items: [
            { color: "bg-white/20" },  // 2: Billing
        ],
    },
    {
        label: "SEGURIDAD",
        items: [
            { color: "bg-white/20" },  // 3: SSO / 2FA
        ],
    },
    {
        label: "ADMIN",
        items: [
            { color: "bg-white/15" },  // 4: Admin Panel
        ],
    },
]

/*
 * Cursor positions within the animation container.
 * Sidebar is 70px wide. Logo ~28px. Each group label ~10px. Each nav item ~19px.
 * PRINCIPAL label y≈28 → items y≈38, y≈58
 * FACTURACIÓN label y≈80 → item y≈91
 * SEGURIDAD label y≈112 → item y≈123
 * ADMIN label y≈144 → item y≈155
 */
/*
 * Sidebar geometry (all values in px within the 480px-tall container):
 *   py-2.5 = 10px top padding
 *   Logo row (~14px) + mb-3 (12px) = 36px before first group
 *   Each group label = ~10px (6px font + mb-1 4px)
 *   Each nav item = 19px height + mb-0.5 (2px) = 21px
 *   mt-2 between groups = 8px
 *
 *   PRINCIPAL label:  y=36  → items at y=46 (center=55.5) and y=67 (center=76.5)
 *   FACTURACIÓN:      starts at 36+10+21+21+8=96  → label y=96 → item center=96+10+9.5=115.5
 *   SEGURIDAD:        starts at 96+10+21+8=135     → label y=135 → item center=135+10+9.5=154.5
 *   ADMIN:            starts at 135+10+21+8=174    → label y=174 → item center=174+10+9.5=193.5
 */
const DASH_POSITIONS = {
    idle:        { x: 185, y: 280 },
    navOverview: { x: 35,  y: 56  },
    navAnalytics:{ x: 35,  y: 77  },
    navBilling:  { x: 35,  y: 116 },
    navSecurity: { x: 35,  y: 155 },
    navAdmin:    { x: 35,  y: 194 },
    cardClick:   { x: 185, y: 140 },
}

/* 9s animation cycle */
type DashStep = "idle" | "navOverview" | "navAnalytics" | "navBilling" | "navSecurity" | "navAdmin" | "cardClick"

const DASH_CYCLE: Array<{ step: DashStep; at: number }> = [
    { step: "idle",         at: 0     },
    { step: "navAnalytics", at: 1000  },
    { step: "navBilling",   at: 4000  },
    { step: "navSecurity",  at: 7000  },
    { step: "navAdmin",     at: 10000 },
    { step: "navOverview",  at: 13000 },
    { step: "cardClick",    at: 15500 },
    { step: "idle",         at: 16500 },
]

const DASH_CYCLE_DURATION = 17500

function SaaSDashboardAnimation() {
    const [currentStep, setCurrentStep] = useState<DashStep>("idle")
    const [clickKey, setClickKey] = useState(0)

    useEffect(() => {
        let mounted = true
        let timeouts: ReturnType<typeof setTimeout>[] = []

        const runCycle = () => {
            timeouts.forEach(clearTimeout)
            timeouts = []

            DASH_CYCLE.forEach(({ step, at }) => {
                const t = setTimeout(() => {
                    if (!mounted) return
                    setCurrentStep(step)
                    if (step !== "idle") setClickKey((k) => k + 1)
                }, at)
                timeouts.push(t)
            })

            const restart = setTimeout(() => {
                if (!mounted) return
                runCycle()
            }, DASH_CYCLE_DURATION)
            timeouts.push(restart)
        }

        const init = setTimeout(runCycle, 400)
        timeouts.push(init)

        return () => {
            mounted = false
            timeouts.forEach(clearTimeout)
        }
    }, [])

    const cursorPos = DASH_POSITIONS[currentStep]
    const isClicking = currentStep !== "idle"

    const currentView: "overview" | "analytics" | "billing" | "security" | "admin" =
        currentStep === "navAnalytics" ? "analytics" :
        currentStep === "navBilling"   ? "billing"   :
        currentStep === "navSecurity"  ? "security"  :
        currentStep === "navAdmin"     ? "admin"     :
        "overview"

    /* Which flat nav index is active */
    const activeNavIdx: number | null =
        currentStep === "navOverview"  ? 0 :
        currentStep === "navAnalytics" ? 1 :
        currentStep === "navBilling"   ? 2 :
        currentStep === "navSecurity"  ? 3 :
        currentStep === "navAdmin"     ? 4 :
        null

    /* Build flat item list with group boundary info for rendering */
    let flatIdx = 0
    const groupedRender = DASH_NAV_GROUPS.map((group) => ({
        label: group.label,
        startIdx: (() => { const s = flatIdx; flatIdx += group.items.length; return s })(),
        items: group.items,
    }))

    return (
        <div className="relative w-full h-[480px]">
            {/* Outer wrapper: position:relative so cursor can overflow the clipped panel */}
            <div className="relative w-full h-full">

                {/* Dashboard panel — overflow:hidden clips sidebar + main content */}
                <div className="absolute inset-0 rounded-2xl border border-white/[0.06] bg-[#141414] overflow-hidden flex">

                    {/* Left Sidebar — 70px wide */}
                    <div className="w-[70px] bg-[#0c0c0c] border-r border-white/[0.07] flex flex-col py-2.5 shrink-0 overflow-hidden">
                        {/* Logo area */}
                        <div className="flex items-center gap-1.5 px-2.5 mb-3">
                            <div className="w-[9px] h-[9px] rounded-sm bg-[#ff5500] shrink-0" />
                            <div className="flex-1 h-[3px] rounded-full bg-white/[0.18]" />
                        </div>

                        {/* Nav groups */}
                        {groupedRender.map((group, gi) => (
                            <div key={gi} className={gi > 0 ? "mt-2" : ""}>
                                {/* Group label */}
                                <div
                                    className="px-2.5 mb-1"
                                    style={{
                                        fontSize: "6px",
                                        fontWeight: 600,
                                        letterSpacing: "0.12em",
                                        textTransform: "uppercase",
                                        color: "rgba(255,255,255,0.28)",
                                        lineHeight: 1,
                                    }}
                                >
                                    {group.label}
                                </div>

                                {/* Items in this group */}
                                {group.items.map((item, ii) => {
                                    const itemIdx = group.startIdx + ii
                                    const isActive = activeNavIdx === itemIdx
                                    return (
                                        <motion.div
                                            key={itemIdx}
                                            className="relative mx-1.5 mb-0.5 rounded-md flex items-center gap-1.5 px-1.5 overflow-hidden"
                                            style={{ height: "19px" }}
                                            animate={{
                                                backgroundColor: isActive
                                                    ? "rgba(255,85,0,0.12)"
                                                    : "transparent",
                                            }}
                                            transition={{ duration: 0.18 }}
                                        >
                                            {/* Orange left border for active */}
                                            <motion.div
                                                className="absolute left-0 top-[3px] bottom-[3px] w-[2px] rounded-full"
                                                animate={{
                                                    backgroundColor: isActive
                                                        ? "#ff5500"
                                                        : "transparent",
                                                    opacity: isActive ? 1 : 0,
                                                }}
                                                transition={{ duration: 0.18 }}
                                            />

                                            {/* Icon square */}
                                            <motion.div
                                                className="shrink-0 rounded-[3px]"
                                                style={{ width: "8px", height: "8px", marginLeft: "3px" }}
                                                animate={{
                                                    backgroundColor: isActive
                                                        ? "#ff5500"
                                                        : "rgba(255,255,255,0.22)",
                                                }}
                                                transition={{ duration: 0.18 }}
                                            />

                                            {/* Text bar */}
                                            <motion.div
                                                className={`flex-1 rounded-full ${item.color}`}
                                                style={{ height: "4px" }}
                                                animate={{
                                                    opacity: isActive ? 1 : 0.7,
                                                }}
                                                transition={{ duration: 0.18 }}
                                            />
                                        </motion.div>
                                    )
                                })}
                            </div>
                        ))}
                    </div>

                    {/* Main content area */}
                    <div className="flex-1 flex flex-col overflow-hidden">

                        {/* Top header row */}
                        <div className="px-3 pt-3 pb-2 border-b border-white/[0.04] shrink-0">
                            <div className="h-[6px] rounded-full bg-white/[0.18] w-[80px] mb-1.5" />
                            <div className="h-[4px] rounded-full bg-white/[0.08] w-[55px]" />
                        </div>

                        {/* Multi-view content — switches on nav click */}
                        <div className="flex-1 min-h-0 relative">
                        <AnimatePresence mode="wait">

                            {/* ── OVERVIEW ── */}
                            {currentView === "overview" && (
                                <motion.div
                                    key="overview"
                                    className="absolute inset-0 flex flex-col gap-2 p-2 overflow-hidden"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    {/* 4 section stat cards */}
                                    <div className="grid grid-cols-2 gap-1 shrink-0">
                                        {[
                                            { label: "Facturación", value: "$12.4K", accent: true  },
                                            { label: "Usuarios",    value: "1,284",  accent: false },
                                            { label: "Uptime",      value: "99.9%",  accent: false },
                                            { label: "Onboarding",  value: "94%",    accent: false },
                                        ].map((card, i) => (
                                            <motion.div
                                                key={i}
                                                className="rounded-lg border p-1.5 flex flex-col gap-0.5"
                                                style={{ borderColor: card.accent ? "rgba(255,85,0,0.35)" : "rgba(255,255,255,0.07)" }}
                                                initial={{ opacity: 0, y: 4 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.05 * i, duration: 0.22 }}
                                            >
                                                <span style={{ fontSize: 5, color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "var(--font-neue-haas)" }}>{card.label}</span>
                                                <span style={{ fontSize: 8, color: card.accent ? "#ff5500" : "rgba(255,255,255,0.75)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>{card.value}</span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* MRR sparkline */}
                                    <motion.div
                                        className="rounded-lg border border-white/[0.08] p-2 shrink-0"
                                        animate={{
                                            borderColor: currentStep === "cardClick" ? "#ff5500" : "rgba(255,255,255,0.08)",
                                            boxShadow: currentStep === "cardClick" ? "0 0 10px rgba(255,85,0,0.18)" : "none",
                                        }}
                                        transition={{ duration: 0.22 }}
                                    >
                                        <div className="flex items-center justify-between mb-1">
                                            <span style={{ fontSize: 6, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", letterSpacing: "0.08em" }}>MRR · últimos 9 meses</span>
                                            <span style={{ fontSize: 7, color: "#ff5500", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>+18%</span>
                                        </div>
                                        <div className="flex items-end gap-[2px] h-[20px]">
                                            {[30,48,38,65,52,78,60,85,70].map((h, j) => (
                                                <motion.div
                                                    key={j}
                                                    className="flex-1 rounded-t-[1px]"
                                                    style={{
                                                        height: `${h}%`,
                                                        borderTop: `1px solid ${j === 8 ? "rgba(255,85,0,0.6)" : "rgba(255,255,255,0.10)"}`,
                                                        backgroundColor: j === 8 ? "rgba(255,85,0,0.09)" : "rgba(255,255,255,0.03)",
                                                    }}
                                                    initial={{ scaleY: 0, originY: 1 }}
                                                    animate={{ scaleY: 1 }}
                                                    transition={{ delay: 0.06 + j * 0.035, duration: 0.26 }}
                                                />
                                            ))}
                                        </div>
                                    </motion.div>

                                    {/* Recent activity */}
                                    <div className="rounded-lg border border-white/[0.07] p-1.5 flex-1 min-h-0 flex flex-col">
                                        <span className="shrink-0 mb-1.5" style={{ fontSize: 6, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Actividad reciente</span>
                                        {[
                                            { text: "Pago recibido · $299",  dot: "#ff5500" },
                                            { text: "Nuevo usuario · Pro",    dot: "#ff5500" },
                                            { text: "SSO configurado",        dot: "rgba(255,255,255,0.3)" },
                                            { text: "Factura INV-031 emitida",dot: "rgba(255,255,255,0.25)" },
                                            { text: "Admin panel accedido",   dot: "rgba(255,255,255,0.2)" },
                                        ].map((row, i) => (
                                            <motion.div
                                                key={i}
                                                className="flex items-center gap-1.5 py-[2.5px] border-b border-white/[0.04] last:border-0"
                                                initial={{ opacity: 0, x: -3 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.04 * i, duration: 0.2 }}
                                            >
                                                <div className="w-[4px] h-[4px] rounded-full shrink-0" style={{ backgroundColor: row.dot }} />
                                                <span style={{ fontSize: 6, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-neue-haas)" }}>{row.text}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* ── ANALYTICS ── */}
                            {currentView === "analytics" && (
                                <motion.div
                                    key="analytics"
                                    className="absolute inset-0 flex flex-col gap-2 p-2 overflow-hidden"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <span style={{ fontSize: 7, color: "rgba(255,255,255,0.55)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>Analíticas de uso</span>
                                    {/* KPI row */}
                                    <div className="grid grid-cols-3 gap-1 shrink-0">
                                        {[
                                            { label: "MAU", value: "1,284" },
                                            { label: "DAU", value: "148"   },
                                            { label: "Churn", value: "1.2%" },
                                        ].map((kpi, i) => (
                                            <div key={i} className="rounded-md border border-white/[0.06] p-1 flex flex-col gap-0.5">
                                                <span style={{ fontSize: 5, color: "rgba(255,255,255,0.30)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase" }}>{kpi.label}</span>
                                                <span style={{ fontSize: 7, color: "rgba(255,255,255,0.70)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>{kpi.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {/* Bar chart */}
                                    <div className="rounded-lg border border-white/[0.07] p-2 flex-1 min-h-0 flex flex-col gap-1">
                                        <div className="flex items-center justify-between shrink-0">
                                            <span style={{ fontSize: 6, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-neue-haas)" }}>Sesiones / mes</span>
                                            <span style={{ fontSize: 6, color: "#ff5500", fontFamily: "var(--font-neue-haas)" }}>↑ 22%</span>
                                        </div>
                                        <div className="flex items-end gap-[3px] flex-1 min-h-0">
                                            {[42,58,35,72,50,88,64,78,55,92,68,80].map((h, j) => (
                                                <motion.div
                                                    key={j}
                                                    className="flex-1 rounded-t-[1px]"
                                                    style={{
                                                        height: `${h}%`,
                                                        borderTop: `1px solid ${j >= 10 ? "rgba(255,85,0,0.55)" : "rgba(255,255,255,0.10)"}`,
                                                        backgroundColor: j >= 10 ? "rgba(255,85,0,0.08)" : "rgba(255,255,255,0.04)",
                                                    }}
                                                    initial={{ scaleY: 0, originY: 1 }}
                                                    animate={{ scaleY: 1 }}
                                                    transition={{ delay: 0.04 + j * 0.03, duration: 0.28 }}
                                                />
                                            ))}
                                        </div>
                                        <div className="flex justify-between shrink-0">
                                            {["Ene","Abr","Jul","Oct","Dic"].map(m => (
                                                <span key={m} style={{ fontSize: 5, color: "rgba(255,255,255,0.22)", fontFamily: "var(--font-neue-haas)" }}>{m}</span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* ── BILLING ── */}
                            {currentView === "billing" && (
                                <motion.div
                                    key="billing"
                                    className="absolute inset-0 flex flex-col gap-2 p-2 overflow-hidden"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <span style={{ fontSize: 7, color: "rgba(255,255,255,0.55)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>Facturación</span>
                                    {/* Plan card */}
                                    <div className="rounded-lg border p-2 flex items-center gap-2 shrink-0" style={{ borderColor: "rgba(255,85,0,0.30)" }}>
                                        <div className="w-[8px] h-[8px] rounded-sm border border-[#ff5500]/60 shrink-0" />
                                        <div className="flex-1">
                                            <div className="flex items-baseline gap-1">
                                                <span style={{ fontSize: 7, color: "rgba(255,255,255,0.75)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>Plan Pro</span>
                                                <span style={{ fontSize: 6, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-neue-haas)" }}>$299 / mes</span>
                                            </div>
                                            <span style={{ fontSize: 5, color: "rgba(255,85,0,0.70)", fontFamily: "var(--font-neue-haas)" }}>Próximo cobro: 01 Abr 2025</span>
                                        </div>
                                        <span style={{ fontSize: 6, color: "#ff5500", fontFamily: "var(--font-neue-haas)", border: "1px solid rgba(255,85,0,0.40)", padding: "1px 4px", borderRadius: 3 }}>Activo</span>
                                    </div>
                                    {/* Invoice list */}
                                    <div className="rounded-lg border border-white/[0.07] p-1.5 flex-1 min-h-0 flex flex-col">
                                        <div className="flex items-center justify-between mb-1.5 shrink-0">
                                            <span style={{ fontSize: 6, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Historial de facturas</span>
                                        </div>
                                        {[
                                            { id: "INV-031", date: "Mar 2025", amount: "$299", paid: true  },
                                            { id: "INV-030", date: "Feb 2025", amount: "$299", paid: true  },
                                            { id: "INV-029", date: "Ene 2025", amount: "$299", paid: true  },
                                            { id: "INV-028", date: "Dic 2024", amount: "$199", paid: true  },
                                            { id: "INV-027", date: "Nov 2024", amount: "$199", paid: false },
                                        ].map((inv, i) => (
                                            <motion.div
                                                key={i}
                                                className="flex-1 flex items-center gap-1.5 border-b border-white/[0.04] last:border-0"
                                                initial={{ opacity: 0, x: -3 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.05 * i, duration: 0.22 }}
                                            >
                                                <span style={{ fontSize: 6, color: "rgba(255,255,255,0.50)", fontFamily: "var(--font-neue-haas)", minWidth: 40 }}>{inv.id}</span>
                                                <span style={{ fontSize: 5, color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-neue-haas)", flex: 1 }}>{inv.date}</span>
                                                <span style={{ fontSize: 6, color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-neue-haas)", minWidth: 26, textAlign: "right" }}>{inv.amount}</span>
                                                <span style={{
                                                    fontSize: 5, fontFamily: "var(--font-neue-haas)",
                                                    color: inv.paid ? "#ff5500" : "rgba(255,255,255,0.30)",
                                                    border: `1px solid ${inv.paid ? "rgba(255,85,0,0.40)" : "rgba(255,255,255,0.10)"}`,
                                                    padding: "1px 3px", borderRadius: 2,
                                                }}>{inv.paid ? "Pagada" : "Pendiente"}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* ── SECURITY ── */}
                            {currentView === "security" && (
                                <motion.div
                                    key="security"
                                    className="absolute inset-0 flex flex-col gap-2 p-2 overflow-hidden"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <span className="shrink-0" style={{ fontSize: 7, color: "rgba(255,255,255,0.55)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>Seguridad</span>
                                    {/* Toggle rows — flex-1 each so they stretch */}
                                    {[
                                        { name: "SSO / SAML 2.0",  desc: "Google Workspace · Activo",   enabled: true  },
                                        { name: "2FA obligatorio", desc: "TOTP · Todos los usuarios",    enabled: true  },
                                        { name: "IP allowlist",    desc: "0 rangos configurados",        enabled: false },
                                    ].map((row, i) => (
                                        <motion.div
                                            key={i}
                                            className="flex-1 rounded-lg border border-white/[0.07] px-2 flex items-center gap-2"
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.06 * i, duration: 0.22 }}
                                        >
                                            <div className="flex flex-col gap-0.5 flex-1">
                                                <span style={{ fontSize: 6.5, color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-neue-haas)", fontWeight: 600 }}>{row.name}</span>
                                                <span style={{ fontSize: 5, color: "rgba(255,255,255,0.28)", fontFamily: "var(--font-neue-haas)" }}>{row.desc}</span>
                                            </div>
                                            <div
                                                className="w-[18px] h-[9px] rounded-full border relative shrink-0"
                                                style={{ borderColor: row.enabled ? "rgba(255,85,0,0.5)" : "rgba(255,255,255,0.12)" }}
                                            >
                                                <div
                                                    className="absolute top-[1.5px] w-[5px] h-[5px] rounded-full"
                                                    style={{
                                                        right: row.enabled ? "1.5px" : undefined,
                                                        left: row.enabled ? undefined : "1.5px",
                                                        backgroundColor: row.enabled ? "rgba(255,85,0,0.8)" : "rgba(255,255,255,0.22)",
                                                    }}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                    {/* Sessions */}
                                    <div className="rounded-lg border border-white/[0.07] p-1.5 flex-1 min-h-0 flex flex-col">
                                        <span className="shrink-0 mb-1" style={{ fontSize: 6, color: "rgba(255,255,255,0.30)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Sesiones activas · 3</span>
                                        {[
                                            { ip: "192.168.1.10", loc: "Bogotá · Chrome" },
                                            { ip: "10.0.0.42",    loc: "Madrid · Safari" },
                                            { ip: "172.16.0.5",   loc: "CDMX · Firefox"  },
                                        ].map((sess, i) => (
                                            <motion.div
                                                key={i}
                                                className="flex-1 flex items-center gap-1.5 border-b border-white/[0.04] last:border-0"
                                                initial={{ opacity: 0, x: -3 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.04 + 0.05 * i, duration: 0.2 }}
                                            >
                                                <div className="w-[4px] h-[4px] rounded-full bg-[#ff5500]/60 shrink-0" />
                                                <span style={{ fontSize: 6, color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-neue-haas)", minWidth: 56 }}>{sess.ip}</span>
                                                <span style={{ fontSize: 5, color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-neue-haas)" }}>{sess.loc}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* ── ADMIN ── */}
                            {currentView === "admin" && (
                                <motion.div
                                    key="admin"
                                    className="absolute inset-0 flex flex-col gap-2 p-2 overflow-hidden"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <span className="shrink-0" style={{ fontSize: 7, color: "rgba(255,255,255,0.55)", fontWeight: 600, fontFamily: "var(--font-neue-haas)" }}>Panel de administración</span>
                                    {/* Table header */}
                                    <div className="flex items-center gap-2 px-1.5 shrink-0">
                                        {["Usuario","Rol","Estado"].map((h, i) => (
                                            <span key={i} style={{ fontSize: 5, color: "rgba(255,255,255,0.22)", fontFamily: "var(--font-neue-haas)", textTransform: "uppercase", flex: i === 0 ? 1 : undefined, minWidth: i > 0 ? 26 : undefined }}>{h}</span>
                                        ))}
                                    </div>
                                    {/* User rows — flex-1 so they distribute evenly */}
                                    <div className="flex-1 min-h-0 flex flex-col gap-1">
                                        {[
                                            { name: "carlos@velion.co",  role: "Admin",   roleC: "rgba(255,85,0,0.55)",    active: true  },
                                            { name: "ana@empresa.com",   role: "Admin",   roleC: "rgba(255,85,0,0.40)",    active: true  },
                                            { name: "luis@cliente.io",   role: "Cliente", roleC: "rgba(255,255,255,0.20)", active: true  },
                                            { name: "mia@startup.dev",   role: "Cliente", roleC: "rgba(255,255,255,0.18)", active: false },
                                            { name: "dev@interno.co",    role: "Dev",     roleC: "rgba(255,255,255,0.15)", active: true  },
                                            { name: "ops@velion.co",     role: "Ops",     roleC: "rgba(255,255,255,0.13)", active: true  },
                                        ].map((user, i) => (
                                            <motion.div
                                                key={i}
                                                className="flex-1 flex items-center gap-2 rounded-md border border-white/[0.05] px-1.5"
                                                initial={{ opacity: 0, y: 3 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.04 * i, duration: 0.2 }}
                                            >
                                                <div className="w-[7px] h-[7px] rounded-full border border-white/[0.15] shrink-0" />
                                                <span style={{ fontSize: 6, color: "rgba(255,255,255,0.50)", fontFamily: "var(--font-neue-haas)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</span>
                                                <span style={{ fontSize: 5.5, color: user.roleC, fontFamily: "var(--font-neue-haas)", border: `1px solid ${user.roleC}`, padding: "1px 3px", borderRadius: 2, minWidth: 26, textAlign: "center" }}>{user.role}</span>
                                                <div className="w-[4px] h-[4px] rounded-full shrink-0" style={{ backgroundColor: user.active ? "rgba(255,85,0,0.7)" : "rgba(255,255,255,0.18)" }} />
                                            </motion.div>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-center gap-1 shrink-0">
                                        {["‹","1","2","3","›"].map((p, k) => (
                                            <span key={k} style={{ fontSize: 6, color: k === 1 ? "#ff5500" : "rgba(255,255,255,0.22)", fontFamily: "var(--font-neue-haas)", border: `1px solid ${k === 1 ? "rgba(255,85,0,0.40)" : "rgba(255,255,255,0.08)"}`, padding: "1px 3px", borderRadius: 2 }}>{p}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Cursor — sits on the outer relative wrapper, NOT inside overflow:hidden */}
                <motion.div
                    className="absolute z-50 pointer-events-none"
                    style={{ top: 0, left: 0 }}
                    initial={{ opacity: 0, x: cursorPos.x - 8, y: cursorPos.y - 4 }}
                    animate={{ opacity: 1, x: cursorPos.x - 8, y: cursorPos.y - 4 }}
                    transition={{ ...DASH_CURSOR_SPRING, opacity: { delay: 0.5, duration: 0.3 } }}
                >
                    <div style={{ position: "relative" }}>
                        {/* AnimatePresence orange pulse ring — expands and fades on each click */}
                        <AnimatePresence>
                            {isClicking && (
                                <motion.div
                                    key={`pulse-${clickKey}`}
                                    className="absolute rounded-full"
                                    style={{
                                        width: 22,
                                        height: 22,
                                        top: -3,
                                        left: -3,
                                        border: "1.5px solid rgba(255,85,0,0.75)",
                                    }}
                                    initial={{ opacity: 1, scale: 0.35 }}
                                    animate={{ opacity: 0, scale: 2.4 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.55, ease: "easeOut" }}
                                />
                            )}
                        </AnimatePresence>

                        {/* Arrow SVG — 16×20, white fill, black stroke, drop-shadow for contrast */}
                        <svg
                            width="16"
                            height="20"
                            viewBox="0 0 16 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.8))" }}
                        >
                            <path
                                d="M1.5 1.5L1.5 15L4.8 11.8L7.5 18L9.8 17L7.1 10.8L11.5 10.8L1.5 1.5Z"
                                fill="white"
                                stroke="#000000"
                                strokeWidth="1.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

const SERVICE_ANIMATIONS = [
    TerminalAnimation,
    SaaSDashboardAnimation,
    NativeAppsAnimation,
    ArchitectureAnimation,
    BrandStrategyAnimation,
]

/* ═══════════════════════════════════════════════ */

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const services = t.raw("services") as ServiceItem[]
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const toggle = useCallback((i: number) => {
        setOpenIndex((prev) => (prev === i ? null : i))
    }, [])

    return (
        <section className="relative py-24 md:py-40 light-section">
            <div className="max-w-[1600px] mx-auto px-8 lg:px-20">
                <div className="flex flex-col md:flex-row gap-16 lg:gap-32">
                    {/* ── Left: Sticky area ── */}
                    <div className="md:w-[50%] md:sticky md:top-24 md:self-start">
                        <AnimatePresence mode="wait">
                            {openIndex === null ? (
                                <motion.div
                                    key="intro"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                                >
                                    {/* Eyebrow */}
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-5 h-px bg-[#ff5500]" />
                                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                            {t("eyebrow")}
                                        </span>
                                    </div>

                                    {/* Headline */}
                                    <h2 className="font-title font-medium text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] tracking-[-0.04em] text-white mb-6">
                                        {t("headline")}{" "}
                                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                                            {t("headlineAccent")}
                                        </span>
                                    </h2>

                                    {/* Subtitle */}
                                    <p className="text-lg md:text-xl text-white/50 leading-relaxed max-w-md">
                                        {t("subtitle")}
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key={`animation-${openIndex}`}
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                                    className="flex flex-col"
                                >
                                    {/* Keep eyebrow visible */}
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-5 h-px bg-[#ff5500]" />
                                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                            {t("eyebrow")}
                                        </span>
                                    </div>

                                    {/* Service title above animation */}
                                    <h3 className="font-title font-medium text-2xl md:text-3xl tracking-[-0.03em] text-white mb-6">
                                        {services[openIndex]?.title}
                                    </h3>

                                    {/* Interactive animation -- hidden on mobile */}
                                    <div className="hidden md:block">
                                        {(() => {
                                            const AnimComponent = SERVICE_ANIMATIONS[openIndex]
                                            return AnimComponent ? <AnimComponent /> : null
                                        })()}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* ── Right: Accordion ── */}
                    <div className="md:w-[50%]">
                        {services.map((service, i) => {
                            const isOpen = openIndex === i
                            const num = String(i + 1).padStart(2, "0")

                            return (
                                <div
                                    key={i}
                                    className="border-b border-white/[0.06] first:border-t"
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggle(i)}
                                        className="w-full flex items-center justify-between py-6 md:py-7 group cursor-pointer text-left"
                                    >
                                        <div className="flex items-center gap-4 md:gap-5">
                                            <span
                                                className={`font-title text-sm tracking-wide transition-colors duration-300 ${
                                                    isOpen
                                                        ? "text-[#ff5500]"
                                                        : "text-white/20 group-hover:text-white/40"
                                                }`}
                                            >
                                                {num}
                                            </span>
                                            <h3
                                                className={`font-title font-medium text-xl md:text-2xl tracking-[-0.02em] transition-colors duration-300 ${
                                                    isOpen
                                                        ? "text-white"
                                                        : "text-white/60 group-hover:text-white/80"
                                                }`}
                                            >
                                                {service.title}
                                            </h3>
                                        </div>

                                        <motion.div
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{
                                                duration: 0.3,
                                                ease: EASE_OUT_EXPO,
                                            }}
                                            className="flex-shrink-0 ml-4"
                                        >
                                            <ChevronDown
                                                className={`w-5 h-5 transition-colors duration-300 ${
                                                    isOpen
                                                        ? "text-[#ff5500]"
                                                        : "text-white/25 group-hover:text-white/40"
                                                }`}
                                            />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                key={`content-${i}`}
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{
                                                    height: {
                                                        duration: 0.4,
                                                        ease: EASE_OUT_EXPO,
                                                    },
                                                    opacity: {
                                                        duration: 0.3,
                                                        delay: 0.05,
                                                    },
                                                }}
                                                className="overflow-hidden"
                                            >
                                                <p className="pl-9 md:pl-[3.75rem] pr-10 pb-7 text-[15px] md:text-base text-white/40 leading-[1.75] max-w-lg">
                                                    {service.description}
                                                </p>

                                                {/* Show animation inline on mobile */}
                                                <div className="block md:hidden pl-9 pb-6">
                                                    {(() => {
                                                        const AnimComponent = SERVICE_ANIMATIONS[i]
                                                        return AnimComponent ? <AnimComponent /> : null
                                                    })()}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
