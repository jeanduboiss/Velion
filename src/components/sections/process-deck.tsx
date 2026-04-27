"use client"

import { useRef } from "react"
import { useTranslations } from "next-intl"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

type Step = { title: string; body: string }

// Cada card emerge al centro (0,0) y luego drifta a su FINAL.
// La última (idx 4, Lanzamiento) queda en (0,0) — frente del fan.
// Rotaciones y posiciones finales copiadas de ClicLab (viewport 1440×831).
const CARD_REST = [
    { x: 0, y: 0, rotation: -12 },
    { x: 0, y: 0, rotation:  10 },
    { x: 0, y: 0, rotation:  -5 },
    { x: 0, y: 0, rotation:   5 },
    { x: 0, y: 0, rotation:  -5 },
] as const

const CARD_FINAL = [
    { x: -432,   y: -249.3, rotation: -12 },
    { x: -367.2, y: -211.9, rotation:  10 },
    { x: -302.4, y: -174.5, rotation:  -5 },
    { x: -237.6, y: -137.1, rotation:   5 },
    { x: 0,      y: 0,      rotation:  -5 },
] as const

const CARD_BORDER_IMAGE = "linear-gradient(135deg, rgba(74,111,165,0.2) 0%, rgba(12,12,22,0.2) 40%, rgba(204,34,0,0.2) 65%, rgba(255,102,0,0.2) 100%) 1"

const VELION_LOGO_PATHS = [
    "M1917.14,966.2l47.87-83.78-268.4.62c-15.07-26.11-27.62-51.87-41.64-78.57l-41.12-78.31c9.7-10.45,15.98-20.66,22.95-32.69l28.76-49.62c3.33-5.75,11.21-20.21,6.68-24.05l-45.12-38.16c-10.48-8.86-25.72-25.81-38.31-27.84l-67.84.95c2.07,15.38,3.53,34.38,7.81,49.57l16.87,59.91-44.61-36.98c-9.08-7.53-26.87-21.72-29.18-33.47-6.85-34.84-7.24-65.34-7.51-100.54l138.07-.81c40.42-.24,68.81,47.12,110.52,68.85l39.86-63.55c1.23-1.96,1.82-9.23.18-10.49l-7.54-5.76-69.59-52.56-36.22-26.49-702.34-.18c-28.93-45.3-53.55-90.49-79.11-136.61l-26.11-47.12,886.26-.7,61.51,55.45,127.25,112.34-19.68-53.79-40.03-105.85,53.42,44.56c42.26,35.26,86.95,63.38,128.91,100.45.18,40.08-1.05,75.43-4.9,114.47l136.6,118.38c-6.18,17.01-13.69,27.2-25.68,41.57,41.45,38.96,84.23,73.2,127.02,108.62l72.3,59.83c4.11,3.4,7.3,11.01,5.9,16.7l-151.9.2c-3.79,0-12.53-3.12-16.62-4.18-8.4,6.22-17.49,14.23-23.94,21.77l100.15,90.83-11.24,24.78c-9.18,20.24-16.96,42.43-28.77,62.25l-161.54,74.1c-7.42,3.4-19.43,5.87-29.16,9.29l-67.04-50.01-59.69-42.83c9.06-18.87,16.67-34.35,25.94-50.56ZM2055.84,755.07c9.08,7.41,16.31,13.34,26.59,16.38l-48.72-71.96-46.87-72.65-168.58-.27c15.03,15.36,31.85,27.31,50.21,40.52l36.38,26.17,68.55.86c28.28,18.43,55.1,38.64,82.44,60.95Z",
    "M1278.36,1465.87l-69.65-121.81-84.04-145.14c-8.77-15.14-31.46-20.3-46.92-25.96l-179.92-65.88-76.24-27.74c-18.39-6.69-37.03-11.24-53.38-24.35l504.63.31,69.68,123.92,138.09,241.78c14.94-22.92,27.36-42.06,40.19-64.47l140.82-246.06c24.62-43.01,46.38-83.11,75.45-125.57l30.42,56.6,82.75,140.46-57.62,104.1-63.17,109.08-74.1,131.13-48.57,84.13-71.26,126.53-52.76,93.21-41.31-74.74-89.96-159.04-73.16-130.51Z",
    "M1594.21,1050.94l-43.38,76.4-65.86,118.64c-12.12-14.28-20.48-25.97-27.89-39.53l-35.51-65.02-54.32-95.53-175.17-316.4-26.07-45-79.72-19.92-197.74-50.38-217.47-56.65-241.87-62.36,81.85-2.9,864.51.44,1.42,152.79,82.18,66.45c26.65,20.26,52.85,38.06,77.5,61.39,8.99,8.51,14.14,26.64,20.5,37.76l45.48,79.44,41.27,70.23-49.69,90.14Z",
    "M1938.9,1516.5l-196.63,142.37c-35.68,25.83-66.65,52.14-107.52,76.46l35.53-65.15,105.83-184.95,67.64-120.1,49.9-87.57,113.03,51.12,34.82,14.89c-1.78,7.53-4.19,17.25-7.63,23.67l-52.66,98.14c-9.16,17.08-25.47,38.93-42.33,51.13Z",
    "M2144.45,1369.49l-2.08-73.79-83.52-36.55c-18.02-7.88-33.09-13.92-54.03-21.33l2.47-51.19,36.86-16.79,146.19-64.47,33.6-13.55c6.29-2.54,16.42,11.94,19.54,17.94l16.91,32.58c1.68,31.59,2.2,63.16,1.69,95.8-.28,18.06-16.79,30.83-27.98,42.01l-69.33,69.28-20.3,20.06Z",
    "M2296.77,1064.03c-27.56-28.42-32.4-45.31-18.53-82.05,10.77-28.54,25.83-68.96,55.18-80.66-7.18,80.09,2.84,87.73-36.65,162.71Z",
] as const

const VELION_LOGO_SYMBOL_ID = "velion-logo-symbol"

interface ProcessDeckProps {
    sectionId?: string
}

export function ProcessDeck({
    sectionId = "process-deck-section",
}: ProcessDeckProps = {}) {
    const t = useTranslations("servicios")
    const sectionRef = useRef<HTMLElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const steps = t.raw("why.items") as Step[]

    useGSAP(() => {
        if (!sectionRef.current || !pinRef.current) return

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const cards = gsap.utils.toArray<HTMLElement>(".spd-card", sectionRef.current)
        if (!cards.length) return

        if (reduceMotion) {
            cards.forEach((card, i) => {
                const final = CARD_FINAL[i] ?? CARD_FINAL[0]
                gsap.set(card, { xPercent: -50, yPercent: -50, x: final.x, y: final.y, rotation: final.rotation, opacity: 1, force3D: true })
            })
            gsap.set(".spd-header", { filter: "blur(10px)", opacity: 0.35 })
            return
        }

        const N = cards.length // 4

        // Pre-calcular posición de cada card j al final de cada fase k (j ≤ k).
        // stepPositions[j][j] = rest (0,0) — acaba de emerger.
        // stepPositions[j][N-1] = CARD_FINAL[j] — todas ya emergieron.
        // Puntos intermedios: lerp lineal (misma velocidad de drift que ClicLab).
        const stepPositions = CARD_REST.map((rest, j) => {
            const final = CARD_FINAL[j] ?? CARD_FINAL[0]
            return Array.from({ length: N }, (_, k) => {
                if (k < j) return null
                const totalSteps = N - 1 - j
                const progress = totalSteps === 0 ? 1 : (k - j) / totalSteps
                return {
                    x: rest.x + (final.x - rest.x) * progress,
                    y: rest.y + (final.y - rest.y) * progress,
                }
            })
        })

        // Estado inicial: todas abajo (fuera del viewport), con su rotación final.
        cards.forEach((card, i) => {
            const rest = CARD_REST[i] ?? CARD_REST[0]
            gsap.set(card, {
                xPercent: -50,
                yPercent: -50,
                x: rest.x,
                y: window.innerHeight,
                rotation: rest.rotation,
                force3D: true,
            })
        })

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: () => `+=${N * window.innerHeight * 0.5}`,
                pin: pinRef.current,
                scrub: 1,
                pinSpacing: true,
                invalidateOnRefresh: true,
            },
        })

        // Re-calcular posiciones después de que secciones dynamic (ssr:false) hidraten
        const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600)
        const onLoad = () => ScrollTrigger.refresh()
        window.addEventListener("load", onLoad, { once: true })

        // Header: nítido al inicio, se blurrea con la primera fase de entrada.
        tl.to(".spd-header", {
            filter: "blur(10px)",
            opacity: 0.35,
            ease: "none",
            duration: 1,
        }, 0)

        // N fases. En fase k:
        //   - card k emerge (y: +vh → 0, su rest)
        //   - cards j < k driftan a stepPositions[j][k]
        cards.forEach((_card, k) => {
            const rest = CARD_REST[k] ?? CARD_REST[0]

            tl.to(cards[k], {
                xPercent: -50,
                yPercent: -50,
                x: rest.x,
                y: rest.y,
                rotation: rest.rotation,
                ease: "power2.out",
                duration: 1,
                force3D: true,
            }, k)

            for (let j = 0; j < k; j++) {
                const pos = stepPositions[j][k]!
                const rot = CARD_REST[j]?.rotation ?? 0
                tl.to(cards[j], {
                    xPercent: -50,
                    yPercent: -50,
                    x: pos.x,
                    y: pos.y,
                    rotation: rot,
                    ease: "power2.out",
                    duration: 1,
                    force3D: true,
                }, k)
            }
        })

        return () => {
            window.clearTimeout(refreshTimer)
            window.removeEventListener("load", onLoad)
        }
    }, { scope: sectionRef })

    return (
        <section
            id={sectionId}
            ref={sectionRef}
            className="relative w-full"
        >
            <div ref={pinRef} className="relative w-full h-screen overflow-hidden">
                {/* Sprite: 1 definicion, usada por <use> en cada card */}
                <svg
                    aria-hidden
                    width="0"
                    height="0"
                    style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
                >
                    <symbol id={VELION_LOGO_SYMBOL_ID} viewBox="0 0 2770.5 2048">
                        {VELION_LOGO_PATHS.map((d, i) => (
                            <path key={i} d={d} />
                        ))}
                    </symbol>
                </svg>

                <div className="spd-header relative z-0 flex flex-col items-center justify-center h-full max-w-[1800px] mx-auto px-6 md:px-12 pointer-events-none">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-px bg-[#ff5500]" />
                        <span className="font-poppins text-[11px] tracking-[0.5em] uppercase text-[#ff5500] font-bold">
                            {t("processDeck.eyebrow")}
                        </span>
                    </div>

                    <h2 className="font-title font-medium text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.85] tracking-tighter text-white text-center max-w-4xl">
                        {t("processDeck.title")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff8800] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("processDeck.titleAccent")}
                        </span>
                    </h2>

                    <h3 className="font-sans text-white text-xl md:text-2xl leading-relaxed font-light text-center max-w-2xl mt-6">
                        {t("processDeck.subtitle")}
                    </h3>
                </div>

                {steps.map((step, i) => {
                    return (
                        <div
                            key={step.title}
                            className={[
                                "spd-card absolute overflow-hidden",
                                "top-1/2 left-1/2",
                                "will-change-transform",
                                "max-md:w-[80%] md:w-[45%] xl:w-[28%]",
                                "h-[60%] md:h-[62%] xl:h-[65%]",
                                "flex flex-col gap-2",
                            ].join(" ")}
                            style={{
                                zIndex: i + 1,
                                backgroundColor: "rgb(8,8,14)",
                                border: "7px solid",
                                borderImage: CARD_BORDER_IMAGE,
                            }}
                        >
                            {/* Logo centrado — referenciado desde <symbol> único */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <svg
                                    viewBox="0 0 2770.5 2048"
                                    className="w-[58%] opacity-10"
                                    fill="white"
                                    aria-hidden
                                >
                                    <use href={`#${VELION_LOGO_SYMBOL_ID}`} />
                                </svg>
                            </div>
                            <div className="relative z-10 p-6 md:p-8 mt-auto">
                                <p className="font-serif italic font-normal !text-[8vw] md:!text-[3.8vw] xl:!text-[2vw] leading-[1.25] tracking-[1px] bg-gradient-to-r from-[#ff5500] via-[#ff8800] to-[#ffaa33] bg-clip-text text-transparent">
                                    ({String(i + 1).padStart(2, "0")})
                                </p>
                                <h3 className="font-title text-white font-bold uppercase !text-[8vw] md:!text-[4vw] xl:!text-[1.7vw] leading-[1.15] tracking-[1px] mt-2">
                                    {step.title}
                                </h3>
                                <p className="font-sans text-white/70 !text-[3.5vw] md:!text-[1.4vw] xl:!text-[0.9vw] leading-[1.4] tracking-[0.3px] mt-4 max-w-md">
                                    {step.body}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
