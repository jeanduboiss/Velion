"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useRef } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import { TextAnimate } from "@/components/ui/text-animate"

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollY } = useScroll()
    const t = useTranslations("Hero")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    // useTransform ya está optimizado internamente por Framer Motion
    const textY = useTransform(scrollY, [0, 500], [0, 120])
    const opacity = useTransform(scrollY, [0, 500], [0.5, 0.18])

    return (
        <section
            ref={containerRef}
            className="relative w-full flex min-h-[100dvh] items-center overflow-hidden bg-background sm:min-h-[700px] lg:min-h-[900px] lg:h-screen"
        >
            {/* 1. Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/images/Fondo.png"
                    alt=""
                    role="presentation"
                    fill
                    className="object-cover object-center opacity-80 dark:opacity-80 opacity-20 scale-x-[-1]"
                    priority
                    quality={85}
                    sizes="100vw"
                />
                {/* Overlay suave sin bandas: muchos pasos para transición imperceptible */}
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        background: "linear-gradient(to top, rgba(28,23,30,0.72) 0%, rgba(28,23,30,0.58) 8%, rgba(28,23,30,0.42) 18%, rgba(28,23,30,0.28) 30%, rgba(28,23,30,0.16) 45%, rgba(28,23,30,0.08) 60%, rgba(28,23,30,0.03) 78%, transparent 100%)",
                    }}
                    aria-hidden="true"
                />
                {/* Transición imperceptible: degradado ultra suave que termina en #fafafa */}
                <div
                    className="absolute bottom-0 left-0 right-0 z-[1] h-[28vh] min-h-[180px] max-h-[240px] pointer-events-none"
                    style={{
                        background: [
                            "linear-gradient(to top",
                            "#fafafa 0%",
                            "rgba(250,250,250,0.98) 3%",
                            "rgba(249,249,249,0.94) 7%",
                            "rgba(248,248,248,0.88) 12%",
                            "rgba(246,246,246,0.8) 18%",
                            "rgba(244,244,244,0.7) 25%",
                            "rgba(241,241,241,0.58) 33%",
                            "rgba(237,237,237,0.45) 42%",
                            "rgba(233,233,233,0.32) 52%",
                            "rgba(228,228,228,0.22) 62%",
                            "rgba(222,222,222,0.14) 72%",
                            "rgba(215,215,215,0.08) 82%",
                            "rgba(208,208,208,0.04) 91%",
                            "transparent 100%)",
                        ].join(", "),
                    }}
                    aria-hidden="true"
                />
            </div>

            {/* VELION marca de agua: pegado al borde inferior, como en el último commit */}
            <div
                className="absolute bottom-0 left-0 right-0 z-[25] flex min-h-[28vh] w-full items-end justify-center pb-0 pointer-events-none select-none sm:bottom-[-1%] md:bottom-[-2%] lg:bottom-[-4%]"
                aria-hidden="true"
            >
                <motion.div style={{ y: textY, opacity }} className="relative w-full flex justify-center" initial={{ opacity: 0.5 }}>
                    <span
                        className="font-title text-[22vw] font-bold leading-none tracking-tighter sm:text-[24vw]"
                        style={{
                            letterSpacing: "-0.04em",
                            color: "transparent",
                            background: "linear-gradient(180deg, rgba(161,161,170,0.85) 0%, rgba(212,212,216,0.9) 25%, rgba(228,228,231,0.92) 50%, rgba(244,244,245,0.95) 75%, rgba(255,255,255,0.98) 100%)",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                        }}
                    >
                        VELION
                    </span>
                </motion.div>
            </div>

            {/* 3. Main Content: mismo layout premium en móvil (espaciado y jerarquía) */}
            <div className="relative z-20 container mx-auto w-full flex-1 px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:pb-32 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-56">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">

                    {/* Columna Izquierda: Título Principal — misma jerarquía en móvil y desktop */}
                    <div className="lg:col-span-7 flex flex-col">
                        <TextAnimate
                            as="h1"
                            animation="blurInUp"
                            by="word"
                            delay={0}
                            duration={1.2}
                            className="text-4xl font-medium leading-[1.12] tracking-tight text-zinc-100 font-title sm:text-5xl md:text-6xl lg:text-7xl"
                            style={{ letterSpacing: "-0.04em" }}
                        >
                            {t('title')}
                        </TextAnimate>
                    </div>

                    {/* Columna Derecha: Descripción + CTAs — espaciado premium en móvil */}
                    <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 pb-2">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="max-w-md text-base font-light leading-relaxed text-zinc-300 font-sans sm:text-lg md:text-xl"
                        >
                            {t('subtext')}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="flex flex-wrap items-center gap-4 sm:gap-6"
                        >
                            <Button
                                className="bg-foreground text-background hover:bg-foreground/90 h-12 rounded-full px-6 text-base font-medium transition-transform hover:scale-105 sm:px-8"
                            >
                                {t('startProject')}
                            </Button>
                            <Link
                                href={`/${locale}/proyectos`}
                                className="text-zinc-200 text-base font-medium hover:text-zinc-100 transition-colors"
                            >
                                {t('explorePortfolio')}
                            </Link>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}
