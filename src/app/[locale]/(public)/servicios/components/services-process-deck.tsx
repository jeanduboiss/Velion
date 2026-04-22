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

export function ServicesProcessDeck() {
    const t = useTranslations("servicios")
    const sectionRef = useRef<HTMLElement>(null)
    const steps = t.raw("why.items") as Step[]

    useGSAP(() => {
        if (!sectionRef.current) return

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
                end: `+=${N * window.innerHeight * 0.5}`, // 0.5 vh por card, igual que ClicLab
                pin: true,
                scrub: 1,
                pinSpacing: true,
            },
        })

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
            tl.scrollTrigger?.kill()
            tl.kill()
        }
    }, { scope: sectionRef })

    return (
        <section
            id="services-process-deck-section"
            ref={sectionRef}
            className="relative w-full h-screen overflow-hidden"
        >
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
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </h3>
            </div>

            {steps.map((step, i) => {
                const parts = step.title.split(" ")
                const lastWord = parts.pop() ?? step.title
                const firstPart = parts.join(" ")
                return (
                    <div
                        key={step.title}
                        className={[
                            "spd-card absolute overflow-hidden rounded-3xl",
                            "top-1/2 left-1/2",
                            "will-change-transform",
                            "max-md:w-[80%] md:w-[45%] xl:w-[28%]",
                            "h-[60%] md:h-[62%] xl:h-[65%]",
                            "flex flex-col gap-2",
                            "border border-white/10",
                        ].join(" ")}
                        style={{
                            zIndex: i + 1,
                            backgroundColor: "rgba(255,255,255,0.04)",
                            backdropFilter: "blur(16px)",
                            WebkitBackdropFilter: "blur(16px)",
                        }}
                    >
                        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(255,85,0,0.28),transparent_55%)] pointer-events-none" />
                        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(255,136,0,0.12),transparent_50%)] pointer-events-none" />
                        <div className="relative z-10 p-6 md:p-8 mt-auto">
                            <p className="font-serif italic font-normal !text-[8vw] md:!text-[3.8vw] xl:!text-[2vw] leading-[1.25] tracking-[1px] bg-gradient-to-r from-[#ff5500] via-[#ff8800] to-[#ffaa33] bg-clip-text text-transparent">
                                ({String(i + 1).padStart(2, "0")})
                            </p>
                            <h3 className="font-title text-white font-bold !text-[8vw] md:!text-[4vw] xl:!text-[1.7vw] leading-[1.15] tracking-[1px] mt-2">
                                {step.title}
                            </h3>
                            <p className="font-sans text-white/70 !text-[3.5vw] md:!text-[1.4vw] xl:!text-[0.9vw] leading-[1.4] tracking-[0.3px] mt-4 max-w-md">
                                {step.body}
                            </p>
                        </div>
                    </div>
                )
            })}
        </section>
    )
}
