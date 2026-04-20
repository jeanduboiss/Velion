import dynamic from "next/dynamic"
import { Hero } from "@/components/sections/hero"
import { HeroCredoWrapper } from "@/components/sections/hero-credo-wrapper"
import { Process } from "@/components/sections/process"
import { ProjectsFanClient } from "@/components/sections/projects-fan-client"
import { SectionReveal } from "@/components/motion/section-reveal"
import { WhatWeDo } from "@/components/sections/what-we-do"
import { getSiteConfig } from "@/lib/actions/config"
import { getDemos } from "@/lib/actions/demos"

// Lazy-load heavy below-fold sections
const Demos = dynamic(
    () => import("@/components/sections/demos").then((m) => ({ default: m.Demos }))
)
const TechStack = dynamic(
    () => import("@/components/sections/tech-stack").then((m) => ({ default: m.TechStack }))
)
const Testimonials = dynamic(
    () => import("@/components/sections/testimonials").then((m) => ({ default: m.Testimonials }))
)

export default async function HomePage() {
    const [config, rawDemos] = await Promise.all([getSiteConfig(), getDemos()])

    const demos = rawDemos.map((d) => ({
        slug: d.slug,
        industry: d.industry,
        title: d.title as Record<string, string>,
        description: d.description as Record<string, string>,
        features: d.features,
        thumbnail_url: d.thumbnail_url,
        preview_url: d.preview_url,
    }))

    return (
        <main className="flex flex-col min-h-screen bg-transparent">
            <HeroCredoWrapper>
                <Hero />
                
                <Demos demos={demos} />

                {config.show_what_we_do && (
                    <SectionReveal>
                        <WhatWeDo />
                    </SectionReveal>
                )}

                {config.show_projects && (
                    <SectionReveal>
                        <ProjectsFanClient />
                    </SectionReveal>
                )}

                {config.show_process && (
                    <SectionReveal>
                        <div className="content-auto">
                            <Process />
                        </div>
                    </SectionReveal>
                )}

                {config.show_tech_stack && (
                    <SectionReveal>
                        <TechStack />
                    </SectionReveal>
                )}

                {config.show_testimonials && (
                    <SectionReveal>
                        <Testimonials />
                    </SectionReveal>
                )}
            </HeroCredoWrapper>
        </main>
    )
}
