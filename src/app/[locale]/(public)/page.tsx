import { Hero } from "@/components/sections/hero"
import { HeroCredoWrapper } from "@/components/sections/hero-credo-wrapper"
import { ProcessDeckClient } from "@/components/sections/process-deck-client"
import { ProjectsFanClient } from "@/components/sections/projects-fan-client"
import { WhatWeDo } from "@/components/sections/what-we-do"
import { Demos } from "@/components/sections/demos"
import { TechStack } from "@/components/sections/tech-stack"
import { Testimonials } from "@/components/sections/testimonials"
import { getSiteConfig } from "@/lib/actions/config"
import { getDemos } from "@/lib/actions/demos"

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
                    <WhatWeDo />
                )}

                {config.show_projects && <ProjectsFanClient />}

                {config.show_process && (
                    <ProcessDeckClient sectionId="process-section" />
                )}

                {config.show_tech_stack && <TechStack />}

                {config.show_testimonials && <Testimonials />}
            </HeroCredoWrapper>
        </main>
    )
}
