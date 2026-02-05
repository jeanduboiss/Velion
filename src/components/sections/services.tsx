"use client"

import { memo } from "react"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

// --- Visual Assets matching the Reference Image ---

// 1. Screens Visual (UX/UI Design) -> Mapped to SaaS/Dashboards
// Three floating glass screens overlapping
const ScreensVisual = memo(() => (
    <div className="absolute inset-0 flex items-center justify-center pt-8">
        <div className="relative w-full max-w-[400px] h-[200px]">
            {/* Back Screen (Tablet) */}
            <div className="absolute top-0 right-[-10%] w-[70%] h-[140%] bg-[#0f1219] border border-white/10 rounded-lg shadow-xl skew-y-0 transform translate-y-[-20%] opacity-60 z-0 [backface-visibility:hidden]">
                <div className="w-full h-8 border-b border-white/5 bg-white/5 rounded-t-lg flex items-center gap-1.5 px-3">
                    <div className="w-2 h-2 rounded-full bg-white/20"></div>
                </div>
            </div>

            {/* Middle Screen (Desktop) */}
            <div className="absolute top-[10%] left-0 right-0 mx-auto w-[90%] h-[150%] bg-[#0B0E14] border border-white/10 rounded-lg shadow-xl z-10 overflow-hidden [backface-visibility:hidden]">
                <div className="w-full h-8 border-b border-white/5 bg-white/5 flex items-center gap-1.5 px-3">
                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                </div>
                {/* Abstract UI Content */}
                <div className="p-4 grid grid-cols-3 gap-2 opacity-50">
                    <div className="col-span-1 h-20 bg-brand-tech-deep/20 rounded"></div>
                    <div className="col-span-2 h-20 bg-brand-tech-light/10 rounded"></div>
                    <div className="col-span-3 h-20 bg-white/5 rounded"></div>
                </div>
                {/* Glow */}
                <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-brand-tech-deep/30 to-transparent"></div>
            </div>

            {/* Front Screen (Mobile) */}
            <div className="absolute bottom-[-10%] right-0 w-[25%] h-[120%] bg-[#1c171e] border border-white/10 rounded-lg shadow-xl z-20 flex flex-col items-center [backface-visibility:hidden]">
                <div className="w-8 h-1 bg-white/20 rounded-full mt-2"></div>
                <div className="mt-4 w-[80%] h-12 bg-brand-primary/20 rounded"></div>
            </div>
        </div>
    </div>
))
ScreensVisual.displayName = "ScreensVisual"

// 2. Identity Visual (Branding) -> Mapped to Specialized Platforms
// Logo Construction + Color Palette Dots
const IdentityVisual = memo(() => (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 pt-4">
        {/* Logo Construction Mark */}
        <div className="relative w-16 h-16 flex items-center justify-center">
            {/* Grid Lines */}
            <div className="absolute inset-0 border border-dashed border-brand-accent/30 opacity-50"></div>
            <div className="absolute inset-0 border-x border-dashed border-brand-accent/30 w-1/3 left-1/3 opacity-50"></div>
            <div className="absolute inset-0 border-y border-dashed border-brand-accent/30 h-1/3 top-1/3 opacity-50"></div>

            {/* The Mark */}
            <div className="w-8 h-8 bg-gradient-to-br from-brand-accent to-brand-primary rounded-sm shadow-[0_0_15px_rgba(232,113,33,0.5)]"></div>
        </div>

        {/* Color Palette Grid */}
        <div className="grid grid-cols-5 gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
            {/* Row 1 */}
            <div className="w-3 h-3 rounded-full bg-[#1c171e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#67a0c1]"></div>
            <div className="w-3 h-3 rounded-full bg-[#4968a9]"></div>
            <div className="w-3 h-3 rounded-full bg-[#c2210f]"></div>
            <div className="w-3 h-3 rounded-full bg-[#e87121]"></div>
            {/* Row 2 */}
            <div className="w-3 h-3 rounded-full bg-[#1c171e]/50"></div>
            <div className="w-3 h-3 rounded-full bg-[#67a0c1]/50"></div>
            <div className="w-3 h-3 rounded-full bg-[#4968a9]/50"></div>
            <div className="w-3 h-3 rounded-full bg-[#c2210f]/50"></div>
            <div className="w-3 h-3 rounded-full bg-[#e87121]/50"></div>
        </div>
    </div>
))
IdentityVisual.displayName = "IdentityVisual"

// 3. Code Visual (Web Dev) -> Mapped to ERP/Systems
// Code Editor Window
const CodeVisual = memo(() => (
    <div className="absolute inset-0 flex items-center justify-center px-8 pt-8">
        <div className="w-full max-w-[450px] bg-[#0d0f14] rounded-lg border border-white/10 shadow-xl overflow-hidden font-mono text-xs leading-relaxed [backface-visibility:hidden]">
            {/* Window Controls */}
            <div className="flex items-center gap-1.5 p-3 border-b border-white/5 bg-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
            </div>

            {/* Code Content */}
            <div className="p-4 text-white/70">
                <div className="flex">
                    <span className="text-blue-400 mr-2">1</span>
                    <span className="text-purple-400">import</span> <span className="text-white">{"{"}</span> <span className="text-yellow-300">Orbit</span> <span className="text-white">{"}"}</span> <span className="text-purple-400">from</span> <span className="text-green-300">'@velion/core'</span>
                </div>
                <div className="flex">
                    <span className="text-blue-400 mr-2">2</span>
                </div>
                <div className="flex">
                    <span className="text-blue-400 mr-2">3</span>
                    <span className="text-purple-400">export const</span> <span className="text-blue-300">System</span> <span className="text-white">=</span> <span className="text-purple-400">()</span> <span className="text-purple-400">{"=>"}</span> <span className="text-white">{"{"}</span>
                </div>
                <div className="flex pl-4">
                    <span className="text-blue-400 mr-2">4</span>
                    <span className="text-purple-400">return</span> <span className="text-white">(</span>
                </div>
                <div className="flex pl-8">
                    <span className="text-blue-400 mr-2">5</span>
                    <span className="text-white">{"<"}</span><span className="text-red-400">Orbit</span>
                </div>
                <div className="flex pl-12">
                    <span className="text-blue-400 mr-2">6</span>
                    <span className="text-orange-300">performance</span><span className="text-white">=</span><span className="text-green-300">"native"</span>
                </div>
                <div className="flex pl-12">
                    <span className="text-blue-400 mr-2">7</span>
                    <span className="text-orange-300">scale</span><span className="text-white">=</span><span className="text-blue-300">{"{100}"}</span>
                </div>
                <div className="flex pl-8">
                    <span className="text-blue-400 mr-2">8</span>
                    <span className="text-white">{"/>"}</span>
                </div>
                <div className="flex pl-4">
                    <span className="text-blue-400 mr-2">9</span>
                    <span className="text-white">)</span>
                </div>
                <div className="flex">
                    <span className="text-blue-400 mr-2">10</span>
                    <span className="text-white">{"}"}</span>
                </div>
            </div>
            {/* Glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>
        </div>
    </div>
))
CodeVisual.displayName = "CodeVisual"

// 4. Marketing/Growth Visual (Stats) -> Mapped to Mobile/E-commerce
// Graph with gradient
const GraphVisual = memo(() => (
    <div className="absolute inset-0 flex items-center justify-center p-6 pt-12">
        <div className="w-full h-full relative">
            {/* The Graph Line (SVG) */}
            <svg viewBox="0 0 300 150" className="w-full h-full overflow-visible">
                <defs>
                    <linearGradient id="graphGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e87121" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#e87121" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {/* Area Fill */}
                <path d="M0,150 L0,100 C50,120 100,60 150,80 C200,100 250,20 300,40 L300,150 Z" fill="url(#graphGradient)" />
                {/* Line */}
                <path d="M0,100 C50,120 100,60 150,80 C200,100 250,20 300,40" fill="none" stroke="#e87121" strokeWidth="3" strokeLinecap="round" />

                {/* Points */}
                <circle cx="150" cy="80" r="4" fill="#1c171e" stroke="#fff" strokeWidth="2" />
                <circle cx="300" cy="40" r="6" fill="#fff" />
            </svg>

            {/* Floating Tags */}
            <div className="absolute top-[10%] right-0 bg-white/10 rounded-full px-3 py-1 flex items-center gap-1 border border-white/20 shadow-lg">
                <span className="text-[10px] font-bold text-white">$</span>
                <span className="text-[10px] font-medium text-white">Revenue</span>
            </div>
            <div className="absolute bottom-[30%] left-[20%] bg-zinc-900/80 rounded-full p-2 border border-white/10">
                <div className="w-4 h-4 text-white flex items-center justify-center text-[10px]">$</div>
            </div>
        </div>
    </div>
))
GraphVisual.displayName = "GraphVisual"


const servicesData = [
    {
        key: "development",
        colSpan: "lg:col-span-8", // BIG (Left - Was UX/UI)
        visual: CodeVisual, // Swapped Visual
        gradient: "from-brand-accent/20 via-brand-primary/5 to-transparent shadow-[inset_0_40px_100px_-20px_rgba(232,113,33,0.15)]"
    },
    {
        key: "branding",
        colSpan: "lg:col-span-4", // SMALL (Right)
        visual: IdentityVisual,
        gradient: "from-brand-accent/20 via-brand-primary/5 to-transparent shadow-[inset_0_40px_100px_-20px_rgba(232,113,33,0.15)]"
    },
    {
        key: "uxui",
        colSpan: "lg:col-span-4", // SMALL (Left - Was Development)
        visual: ScreensVisual, // Swapped Visual
        gradient: "from-brand-accent/20 via-brand-primary/5 to-transparent shadow-[inset_0_40px_100px_-20px_rgba(232,113,33,0.15)]"
    },
    {
        key: "marketing",
        colSpan: "lg:col-span-8", // BIG (Right)
        visual: GraphVisual,
        gradient: "from-brand-accent/20 via-brand-primary/5 to-transparent shadow-[inset_0_40px_100px_-20px_rgba(232,113,33,0.15)]"
    },
]

export function Services() {
    const t = useTranslations("Services")

    return (
        <section className="relative overflow-hidden bg-background px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 content-auto">
            <div className="container mx-auto max-w-5xl">
                <div className="mb-10 sm:mb-12 md:mb-16">
                    <motion.h2
                        layout={false}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px 40px 0px" }}
                        transition={{ duration: 0.6 }}
                        className="font-title mb-3 text-2xl font-normal tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-6xl lg:mb-4"
                        style={{ letterSpacing: "-0.04em" }}
                    >
                        {t("title")}
                    </motion.h2>
                    <motion.p
                        layout={false}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px 40px 0px" }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="max-w-xl font-sans text-base font-light leading-relaxed text-foreground/60 sm:text-lg md:text-xl"
                    >
                        {t("subtitle")}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.key}
                            layout={false}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "80px 0px", amount: 0.2 }}
                            transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                            className={cn(
                                "services-card-glass group relative cursor-pointer overflow-hidden rounded-2xl",
                                "flex flex-col transition-colors duration-300 [transform:translateZ(0)]",
                                "h-[300px] sm:h-[320px] md:h-[380px]",
                                service.colSpan
                            )}
                        >
                            {/* 1. Blur/Glow en una sola capa composited para menos repaint */}
                            <div className="absolute inset-0 pointer-events-none overflow-hidden [contain:paint] [transform:translateZ(0)]">
                                <div className="absolute -bottom-[20%] -right-[10%] w-[80%] h-[80%] bg-brand-accent/10 blur-[32px] rounded-full group-hover:bg-brand-accent/15 transition-colors duration-500" />
                                <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-brand-primary/5 blur-[32px] rounded-full" />
                            </div>

                            {/* 2. Zona gráfica fija (~45%) — el texto nunca la tapa */}
                            <div className="relative flex-[0_0_45%] min-h-[110px] overflow-hidden shrink-0">
                                <div className="absolute inset-0">
                                    <service.visual />
                                </div>
                                {/* Desvanecimiento en el borde inferior de la zona gráfica */}
                                <div
                                    className="absolute bottom-0 left-0 right-0 h-14 sm:h-16 pointer-events-none"
                                    style={{
                                        background: "linear-gradient(to top, var(--background), transparent)",
                                    }}
                                />
                            </div>

                            {/* 3. Zona de texto (~55%), fondo sólido — título + descripción siempre visibles */}
                            <div className="relative flex-1 min-h-[140px] flex flex-col justify-end bg-background p-5 sm:p-6 md:p-8">
                                <h3 className="font-title mb-2 text-lg font-normal tracking-tight text-foreground sm:text-xl md:text-2xl md:mb-3 shrink-0" style={{ letterSpacing: "-0.04em" }}>
                                    {t(`items.${service.key}.title`)}
                                </h3>
                                <p className="max-w-[95%] font-sans text-sm font-light leading-relaxed text-foreground/60 sm:text-base line-clamp-3">
                                    {t(`items.${service.key}.description`)}
                                </p>
                            </div>

                            {/* 4. Glass Shine on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
