"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Code2, LineChart, Sparkles, Layers } from "lucide-react"

/* ─── Premium Noise Filter ─── */
const NoiseFilter = () => (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" style={{ zIndex: 10, mixBlendMode: 'overlay' }}>
        <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
)

/* ─── 1. Desarrollo: Matrix / Node Graph ─── */
function DevNodes() {
    return (
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center group/dev bg-[#04060b]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.05)_0%,transparent_70%)] opacity-0 group-hover/dev:opacity-100 transition-opacity duration-1000" />

            <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                {/* Connections */}
                <motion.path
                    d="M 100 150 Q 200 50 300 100 T 350 200"
                    fill="none"
                    stroke="rgba(0, 229, 255, 0.4)" strokeWidth="2" strokeDasharray="5 5"
                    animate={{ strokeDashoffset: [0, 100] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                    d="M 50 200 Q 150 250 250 150 T 350 100"
                    fill="none"
                    stroke="rgba(255, 85, 0, 0.4)" strokeWidth="2"
                    animate={{ pathLength: [0, 1, 0], pathOffset: [0, 0, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Nodes */}
                <motion.circle cx="100" cy="150" r="10" fill="#00e5ff" animate={{ scale: [1, 1.5, 1], filter: ["blur(0px)", "blur(4px)", "blur(0px)"] }} transition={{ duration: 3, repeat: Infinity }} />
                <motion.circle cx="300" cy="100" r="15" fill="#ff5500" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} />
                <motion.circle cx="250" cy="150" r="8" fill="#fff" animate={{ y: [-10, 10, -10] }} transition={{ duration: 5, repeat: Infinity }} />
                <motion.circle cx="50" cy="200" r="12" fill="#28c840" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
                <motion.circle cx="350" cy="200" r="9" fill="#ffbd2e" animate={{ x: [-5, 5, -5] }} transition={{ duration: 3.5, repeat: Infinity }} />

                {/* Floating Code block */}
                <motion.g animate={{ y: [-10, 10, -10], rotate: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "200px 150px" }}>
                    <rect x="120" y="100" width="160" height="90" rx="8" fill="rgba(6, 8, 14, 0.9)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <rect x="130" y="115" width="40" height="4" rx="2" fill="#ff5f57" />
                    <rect x="130" y="130" width="120" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
                    <rect x="140" y="145" width="100" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
                    <rect x="140" y="160" width="80" height="4" rx="2" fill="#00e5ff" />
                    <rect x="130" y="175" width="50" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
                </motion.g>
            </svg>
        </div>
    )
}

/* ─── 2. Diseño UX/UI: 3D Isometric Layers ─── */
function IsometricUI() {
    return (
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center group/ui bg-[#04060b]" style={{ perspective: 1000 }}>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#ffaa00]/5 to-transparent opacity-0 group-hover/ui:opacity-100 transition-opacity duration-700" />

            <motion.div
                className="relative w-[150px] lg:w-48 h-[200px] lg:h-64 scale-75 lg:scale-[0.85]"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateX: [60, 50, 60], rotateZ: [-35, -25, -35], y: [-10, 10, -10] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* Base Layer */}
                <motion.div
                    className="absolute inset-0 bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
                    animate={{ z: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Middle Layer (Content) */}
                <motion.div
                    className="absolute inset-4 bg-white/[0.05] backdrop-blur-sm rounded-xl border border-white/20 p-3 lg:p-4 flex flex-col gap-3"
                    animate={{ z: [30, 50, 30] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                >
                    <div className="w-full h-6 lg:h-8 bg-white/10 rounded-lg" />
                    <div className="flex gap-2 w-full h-[3rem] lg:h-16">
                        <div className="flex-1 bg-gradient-to-br from-[#ff5500]/40 to-transparent rounded-lg" />
                        <div className="flex-1 bg-white/5 rounded-lg" />
                    </div>
                    <div className="w-full flex-1 bg-white/5 rounded-lg" />
                </motion.div>

                {/* Top Layer (Floating Elements) */}
                <motion.div
                    className="absolute -inset-4 pointer-events-none"
                    animate={{ z: [60, 100, 60] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                >
                    <div className="absolute top-8 -right-8 w-16 h-16 bg-[#00e5ff]/20 rounded-full blur-xl" />
                    <div className="absolute bottom-12 -left-8 w-20 h-20 bg-[#ff5500]/20 rounded-full blur-xl" />
                    <div className="absolute top-10 right-0 w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 shadow-xl" />
                </motion.div>
            </motion.div>
        </div>
    )
}

/* ─── 3. Marketing Digital: Radar / Data Globe ─── */
function RadarChart() {
    return (
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center group/radar bg-[#04060b]">
            <div className="absolute w-48 h-48 bg-[#00e5ff]/5 rounded-full blur-[50px] opacity-50 group-hover/radar:opacity-100 transition-opacity duration-1000" />

            <div className="relative w-48 h-48 lg:w-64 lg:h-64 flex items-center justify-center scale-90 lg:scale-100">
                {/* Radar Rings */}
                {[1, 0.75, 0.5, 0.25].map((scale, i) => (
                    <motion.div
                        key={i}
                        className="absolute inset-0 rounded-full border border-white/[0.05]"
                        style={{ scale }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="w-2 h-2 rounded-full bg-white/20 absolute -top-1 left-1/2 -translate-x-1/2 shadow-[0_0_10px_#fff]" />
                    </motion.div>
                ))}

                {/* Radar Sweep */}
                <motion.div
                    className="absolute inset-0 rounded-full overflow-hidden"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                    <div className="w-1/2 h-full bg-gradient-to-r from-transparent to-[#00e5ff]/10 origin-right transform rotate-90" style={{ clipPath: 'polygon(100% 50%, 100% 0, 0 0)' }} />
                </motion.div>

                {/* Data Points */}
                <svg className="absolute inset-0 w-full h-full">
                    <motion.polygon
                        points="128,40 200,104 152,208 64,176 40,88"
                        fill="rgba(0, 229, 255, 0.05)"
                        stroke="#00e5ff"
                        strokeWidth="1.5"
                        animate={{
                            points: [
                                "128,40 200,104 152,208 64,176 40,88",
                                "112,32 208,120 136,224 48,160 32,104",
                                "128,40 200,104 152,208 64,176 40,88"
                            ]
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        style={{ transformOrigin: "128px 128px", transform: "scale(1.2)" }}
                    />

                    {/* Pulsing Dots */}
                    {[[128, 40], [200, 104], [152, 208], [64, 176], [40, 88]].map((pos, i) => (
                        <motion.circle
                            key={i} cx={pos[0]} cy={pos[1]} r="4" fill="#fff"
                            animate={{ scale: [1, 2, 1], opacity: [1, 0.5, 1], filter: ["blur(0px)", "blur(2px)", "blur(0px)"] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                            style={{ transformOrigin: "128px 128px", transform: "scale(1.2)" }}
                        />
                    ))}
                </svg>
            </div>
        </div>
    )
}

/* ─── 4. Branding e Identidad: Fluid Organic Orbs ─── */
function OrganicBlobs() {
    return (
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center group/blobs bg-[#020202]">
            {/* CSS Filter for Gooey Effect */}
            <svg className="absolute w-0 h-0">
                <filter id="goo">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -10" result="goo" />
                    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
            </svg>

            <div className="relative w-full h-full opacity-80 mix-blend-screen" style={{ filter: "url(#goo)" }}>
                {/* Floating Blobs */}
                <motion.div
                    className="absolute top-[20%] left-[20%] w-24 h-24 lg:w-32 lg:h-32 rounded-full origin-center"
                    style={{ background: "linear-gradient(135deg, #ff5500, #ffaa00)" }}
                    animate={{
                        scale: [1, 1.4, 1],
                        x: [0, 60, 0],
                        y: [0, -30, 0],
                        borderRadius: ["50%", "40% 60% 70% 30%", "50%"]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />

                <motion.div
                    className="absolute bottom-[20%] right-[20%] w-32 h-32 lg:w-40 lg:h-40 rounded-full origin-center"
                    style={{ background: "linear-gradient(135deg, #00e5ff, #0077ff)" }}
                    animate={{
                        scale: [1, 1.6, 1],
                        x: [0, -70, 0],
                        y: [0, 40, 0],
                        borderRadius: ["50%", "60% 40% 30% 70%", "50%"]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />

                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 lg:w-24 lg:h-24 rounded-full bg-white opacity-90 origin-center"
                    animate={{
                        scale: [1, 0.7, 1.3, 1],
                        rotate: [0, 180, 360]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* Branding Text Overlay */}
            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center opacity-0 group-hover/blobs:opacity-100 transition-opacity duration-700">
                <div className="border border-white/20 px-6 py-2 rounded-full backdrop-blur-md bg-white/5 shadow-2xl">
                    <span className="text-white text-[10px] font-mono tracking-[0.3em] uppercase">Identity System</span>
                </div>
            </div>
        </div>
    )
}

/* ─── Ultra-Premium Bento Card Wrapper ─── */
function PremiumBento({ title, subtitle, icon: Icon, delay, className = "", children }: { title: string, subtitle: string, icon: React.ElementType, delay: number, className?: string, children: React.ReactNode }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect()
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 50, filter: "blur(10px)", scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.01, zIndex: 30 }}
            className={`group relative bg-[#090b10]/40 backdrop-blur-3xl border border-white/[0.05] hover:border-white/[0.1] rounded-[2.5rem] p-6 lg:p-10 overflow-hidden flex flex-col transform-gpu ${className}`}
            style={{
                boxShadow: "0 30px 60px -15px rgba(0,0,0,0.5), inset 0 1px 0 0 rgba(255,255,255,0.05)"
            }}
        >
            <div
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-screen"
                style={{ background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,85,0,0.08), transparent 40%)` }}
            />

            <NoiseFilter />

            {/* Top Bar Navigation Area */}
            <div className="relative z-10 flex justify-between items-start mb-8 shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    <Icon className="w-6 h-6 text-white/90" />
                </div>

                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] group-hover:bg-[#ff5500] shrink-0 transition-colors duration-500 overflow-hidden relative">
                    <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-white transition-all transform group-hover:-rotate-45" />
                </div>
            </div>

            {/* Headings */}
            <div className="relative z-10 shrink-0 mb-8 max-w-[85%]">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-title text-white tracking-tight leading-[1.1] mb-4 group-hover:text-[#ff5500] transition-colors duration-500">
                    {title}
                </h3>
                <p className="text-sm md:text-base lg:text-lg text-white/40 font-light leading-relaxed">
                    {subtitle}
                </p>
            </div>

            {/* Graphic Component Container */}
            <div className="relative z-10 flex-1 w-full min-h-[200px] rounded-2xl overflow-hidden pointer-events-none group-hover:pointer-events-auto border border-white/5 bg-[#030407] shadow-inner">
                {children}
            </div>

            {/* Hover Bottom Ray Effect */}
            <div className="absolute bottom-0 left-[10%] w-[80%] h-[1px] bg-gradient-to-r from-transparent via-[#ff5500]/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-center" />
        </motion.div>
    )
}

/* ─── Main Section Wrapper: Soluciones Core Rediseñada ─── */
export function Showcase() {
    return (
        <section
            className="relative bg-transparent text-white pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden"
            id="soluciones-core"
        >
            <div className="container mx-auto px-6 max-w-[90rem] relative z-20">

                {/* Header Asymmetric Premium */}
                <div className="flex flex-col items-center text-center mb-20 lg:mb-28">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="inline-flex items-center gap-3 px-5 py-2 border border-white/10 bg-white/[0.03] backdrop-blur-md rounded-full shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] mb-8"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500] animate-pulse shadow-[0_0_10px_#ff5500]" />
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-white">Ingeniería & Diseño</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.1, duration: 1, ease: "easeOut" }}
                        className="text-[clamp(3.5rem,8vw,7rem)] font-title tracking-tighter leading-[0.9] mb-8 drop-shadow-2xl"
                    >
                        Ecosistema <br />
                        <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#ffaa00] to-white pb-2 block">Core.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="max-w-3xl mx-auto text-white/50 font-light text-xl lg:text-2xl leading-relaxed"
                    >
                        Desarrollamos armas digitales. Un arsenal asimétrico de código impecable, interfaces inmersivas y arquitecturas diseñadas para la dominancia absoluta en el mercado.
                    </motion.p>
                </div>

                {/* Asymmetric GRID Layout: 7/5 columns for Row1 and 5/7 columns for Row2 */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 w-full auto-rows-[550px] lg:auto-rows-[650px]">

                    {/* 1. Desarrollo (Ocupa 7/12) */}
                    <PremiumBento
                        delay={0.1}
                        className="md:col-span-12 lg:col-span-7"
                        title="Desarrollo Backend & Frontend"
                        subtitle="Arquitecturas ultra-escalables, performance cero-latencia y sistemas robustos a prueba de balas desarrollados a medida."
                        icon={Code2}
                    >
                        <DevNodes />
                    </PremiumBento>

                    {/* 2. UX/UI (Ocupa 5/12) */}
                    <PremiumBento
                        delay={0.2}
                        className="md:col-span-12 lg:col-span-5"
                        title="Diseño de Experiencia UI/UX"
                        subtitle="Interfaces de lujo y retentivas que hackean mediante la psicología neuronal la forma en la que el usuario percibe tu sitio."
                        icon={Layers}
                    >
                        <IsometricUI />
                    </PremiumBento>

                    {/* 3. Marketing (Ocupa 5/12) */}
                    <PremiumBento
                        delay={0.3}
                        className="md:col-span-12 lg:col-span-5"
                        title="Marketing de Datos"
                        subtitle="Estrategias de adquisición quirúrgicas propulsadas y calculadas por inteligencia y volumen."
                        icon={LineChart}
                    >
                        <RadarChart />
                    </PremiumBento>

                    {/* 4. Branding (Ocupa 7/12) */}
                    <PremiumBento
                        delay={0.4}
                        className="md:col-span-12 lg:col-span-7"
                        title="Identidad y Branding"
                        subtitle="Creamos ecosistemas de marca fluidos, memorables y con un estatus visual inalcanzable, asimétrico y dominante."
                        icon={Sparkles}
                    >
                        <OrganicBlobs />
                    </PremiumBento>

                </div>
            </div>
        </section>
    )
}
