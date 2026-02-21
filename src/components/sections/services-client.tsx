"use client"

import dynamic from "next/dynamic"

const Showcase = dynamic(
    () => import("./bent-grid").then((m) => ({ default: m.Showcase })),
    { ssr: false, loading: () => <section className="min-h-[160vh] bg-[#1a1510]" aria-hidden /> }
)

export function ServicesClient() {
    return <Showcase />
}
