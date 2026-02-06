"use client"

import dynamic from "next/dynamic"

const Services = dynamic(
    () => import("@/components/sections/services").then((m) => ({ default: m.Services })),
    { ssr: false, loading: () => <section className="min-h-[400px] bg-[#fafafa]" aria-hidden /> }
)

export function ServicesClient() {
    return <Services />
}
