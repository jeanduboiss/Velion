"use client"

import dynamic from "next/dynamic"

const Hero = dynamic(
    () => import("./hero").then((m) => ({ default: m.Hero })),
    { ssr: false, loading: () => <section className="min-h-[100dvh] w-full bg-background" aria-hidden /> }
)

export function HeroClient() {
    return <Hero />
}
