"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowUpRight } from "lucide-react"

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    return (
        <section
            className="relative bg-[#050505] overflow-hidden flex flex-col justify-end"
            style={{ minHeight: "85vh" }}
        >
            {/* Glow sutil — centro-derecha */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 55% 45% at 72% 65%, rgba(255,85,0,0.06) 0%, transparent 70%)",
                }}
            />

            {/* Contenido anclado al fondo */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 px-8 md:px-12 lg:px-16 pb-16 lg:pb-20">

                {/* Izquierda: eyebrow badge + heading */}
                <div className="flex flex-col gap-6">
                    {/* Eyebrow badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="self-start flex items-center gap-2 border border-white/10 rounded-full px-3 py-1.5 bg-white/[0.03]"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                        <span className="text-[11px] tracking-[0.18em] uppercase text-white/55">
                            digital product studio
                        </span>
                    </motion.div>

                    {/* Headline — resultado, no servicio */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
                        className="font-title font-black leading-[0.92] tracking-[-0.04em] text-white"
                        style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
                    >
                        software que genera
                        <br />
                        crecimiento real
                    </motion.h1>
                </div>

                {/* Derecha: subheadline + CTAs — alineado a la derecha */}
                <div className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-white/40 text-[15px] leading-relaxed max-w-[340px] lg:text-right"
                    >
                        No somos una agencia tradicional. Construimos plataformas SaaS,
                        apps y sistemas escalables que entregan métricas y resultados
                        medibles desde el primer sprint.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="flex flex-wrap items-center gap-3"
                    >
                        {/* CTA principal: Ver demos → sección de proyectos */}
                        <a href="#projects-section">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="h-11 px-5 rounded-lg bg-[#ff5500] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors hover:bg-[#e04800]"
                            >
                                ver demos
                                <ArrowUpRight size={14} />
                            </motion.button>
                        </a>

                        {/* CTA secundario: Agendar consultoría */}
                        <Link href={`/${locale}/contacto`}>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="h-11 px-5 rounded-lg bg-white/[0.05] border border-white/[0.12] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors hover:bg-white/[0.08] hover:border-white/20"
                            >
                                agendar consultoría
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
