import dynamic from "next/dynamic"
import { HeroCredoWrapper } from "@/components/sections/hero-credo-wrapper"
import { Problem } from "@/components/sections/problem"
import { WhatWeDo } from "@/components/sections/what-we-do"
import { Process } from "@/components/sections/process"
import { ProjectStack } from "@/components/sections/project-stack"

// Lazy-load heavy below-fold sections (code-splitting without ssr:false for Server Components)
const TechStack = dynamic(
    () => import("@/components/sections/tech-stack").then((m) => ({ default: m.TechStack }))
)
const Testimonials = dynamic(
    () => import("@/components/sections/testimonials").then((m) => ({ default: m.Testimonials }))
)

export default function HomePage() {
    return (
        <main className="flex flex-col min-h-screen bg-[#050505]">
            <HeroCredoWrapper />
            <div className="content-auto">
                <Problem />
            </div>
            <div className="content-auto">
                <WhatWeDo />
            </div>
            <div className="content-auto">
                <ProjectStack />
            </div>
            <div className="content-auto">
                <Process />
            </div>
            <TechStack />
            <Testimonials />
        </main>
    )
}
