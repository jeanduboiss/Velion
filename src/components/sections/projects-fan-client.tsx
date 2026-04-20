"use client"

import dynamic from "next/dynamic"

export const ProjectsFanClient = dynamic(
    () => import("@/components/sections/projects-fan").then((m) => ({ default: m.ProjectsFan })),
    { ssr: false }
)
