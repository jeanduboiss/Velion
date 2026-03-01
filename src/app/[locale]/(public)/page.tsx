import { HeroCredoWrapper } from "@/components/sections/hero-credo-wrapper"
import { Demos } from "@/components/sections/demos"
import { Process } from "@/components/sections/process"
import { OurEdge } from "@/components/sections/our-edge"
import { Projects } from "@/components/sections/projects"
import { TechStack } from "@/components/sections/tech-stack"
import { Testimonials } from "@/components/sections/testimonials"

export default function HomePage() {
    return (
        <main className="flex flex-col min-h-screen">
            <HeroCredoWrapper />
            <Demos />
            <Process />
            <OurEdge />
            <Projects />
            <TechStack />
            <Testimonials />
        </main>
    )
}
