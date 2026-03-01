"use client"

import dynamic from "next/dynamic"

const Hero = dynamic(
    () => import("./hero").then((m) => ({ default: m.Hero })),
    { ssr: false, loading: () => <div className="min-h-[100dvh] w-full" aria-hidden /> }
)

export function HeroCredoWrapper() {
    return (
        <section className="relative w-full overflow-hidden bg-transparent">
            <div className="relative z-10">
                <Hero />
            </div>
        </section>
    )
}
