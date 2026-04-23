"use client"

import dynamic from "next/dynamic"

export const ProcessDeckClient = dynamic(
    () => import("@/components/sections/process-deck").then((m) => ({ default: m.ProcessDeck })),
    { ssr: false }
)
