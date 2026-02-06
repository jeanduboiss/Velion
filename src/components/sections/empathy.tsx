"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { Gauge, Code2, TrendingUp, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import { memo } from "react"

const ACCENT_COLOR = "rgba(103, 160, 193, 0.18)"

const CARD_KEYS = ["performance", "techDebt", "scalability", "security"] as const
const ICONS = {
    performance: Gauge,
    techDebt: Code2,
    scalability: TrendingUp,
    security: Shield,
} as const

// Memoizar iconos para evitar re-renders
const MemoizedIcon = memo(({ IconComponent, className, strokeWidth }: {
    IconComponent: typeof Gauge
    className: string
    strokeWidth: number
}) => (
    <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden />
))
MemoizedIcon.displayName = "MemoizedIcon"

export function Empathy() {
    const t = useTranslations("home.empathy")

    return (
        <section
            className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32"
            style={{
                background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.98) 8%, rgba(250,248,252,0.95) 18%, transparent 42%, rgba(28,23,30,0.4) 70%, rgba(18,16,20,0.9) 82%, rgba(8,7,10,0.95) 92%, #000000 100%)",
            }}
            aria-labelledby="empathy-heading"
        >
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/images/Fondo.png"
                    alt=""
                    fill
                    className="object-cover object-center opacity-70"
                    sizes="100vw"
                    quality={75}
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#1c171e]/50 to-transparent" />
            </div>
            <div
                className="absolute left-0 right-0 top-0 z-[1] h-[38vh] min-h-[200px] sm:min-h-[220px] pointer-events-none"
                style={{
                    background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.97) 25%, rgba(255,255,255,0) 100%)",
                }}
                aria-hidden
            />

            <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
                <h2
                    id="empathy-heading"
                    className="font-sans text-2xl font-normal tracking-tight text-zinc-900 sm:text-3xl md:text-4xl lg:text-5xl"
                    style={{ letterSpacing: "-0.04em" }}
                >
                    {t("sectionTitle")}
                </h2>

                <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-12">
                    {CARD_KEYS.map((key) => {
                        const Icon = ICONS[key]
                        return (
                            <div key={key} className="empathy-card-neon-wrapper">
                                <svg
                                    className="empathy-worm-svg"
                                    viewBox="0 0 100 115"
                                    preserveAspectRatio="none"
                                    aria-hidden
                                >
                                    <defs>
                                        {/* De menos a más: desvanecimiento en los extremos del gusano */}
                                        <linearGradient
                                            id={`empathy-worm-gradient-${key}`}
                                            x1="0"
                                            y1="0"
                                            x2="1"
                                            y2="1"
                                            gradientUnits="objectBoundingBox"
                                        >
                                            <stop offset="0%" stopColor="rgba(232, 113, 33, 0)" />
                                            <stop offset="35%" stopColor="rgba(232, 113, 33, 0.5)" />
                                            <stop offset="50%" stopColor="rgba(232, 113, 33, 1)" />
                                            <stop offset="65%" stopColor="rgba(194, 33, 15, 0.95)" />
                                            <stop offset="100%" stopColor="rgba(194, 33, 15, 0)" />
                                        </linearGradient>
                                    </defs>
                                    {/* Mismo contorno que la tarjeta: rx/ry ≈ 22px en escala 100:115 */}
                                    <rect
                                        x="0"
                                        y="0"
                                        width="100"
                                        height="115"
                                        rx="5.5"
                                        ry="5.5"
                                        fill="none"
                                        stroke={`url(#empathy-worm-gradient-${key})`}
                                    />
                                </svg>
                                <div
                                    className={cn(
                                        "empathy-card-glass relative flex min-h-[380px] flex-col overflow-hidden rounded-[22px] p-6 transition-all duration-500 sm:min-h-[400px] sm:p-8 md:min-h-[460px]"
                                    )}
                                >
                                    <div className="h-5 shrink-0 flex items-center">
                                        <span
                                            className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] md:text-[11px]"
                                            style={{ color: "rgba(255,255,255,0.5)" }}
                                        >
                                            [ {t(`labels.${key}`)} ]
                                        </span>
                                    </div>

                                    {/* Zona fija de altura para simetría: todos los iconos a la misma altura */}
                                    <div
                                        className="flex h-24 shrink-0 items-center justify-center sm:h-28 md:h-32"
                                        style={{ color: ACCENT_COLOR }}
                                    >
                                        <MemoizedIcon
                                            IconComponent={Icon}
                                            className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20"
                                            strokeWidth={1.2}
                                        />
                                    </div>

                                    {/* Zona de texto con altura fija para el título: simetría entre tarjetas */}
                                    <div className="flex min-h-0 flex-1 flex-col pt-2">
                                        <h3
                                            className="font-title min-h-[2.75rem] text-lg font-normal leading-tight tracking-tight text-foreground md:min-h-[3rem] md:text-xl"
                                            style={{ letterSpacing: "-0.04em" }}
                                        >
                                            {t(`points.${key}.title`)}
                                        </h3>
                                        <p className="mt-2 font-sans text-sm font-extralight leading-relaxed text-foreground/70 md:text-[15px]">
                                            {t(`points.${key}.description`)}
                                        </p>
                                    </div>

                                    <div
                                        className="absolute left-0 top-0 h-px w-full"
                                        style={{
                                            background:
                                                "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                                        }}
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
