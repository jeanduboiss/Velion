import { HeroCredoWrapper } from "@/components/sections/hero-credo-wrapper"
import { ServicesClient } from "@/components/sections/services-client"
import { Empathy } from "@/components/sections/empathy"
import { TechStack } from "@/components/sections/tech-stack"
import { Contact } from "@/components/sections/contact"
import { Projects } from "@/components/sections/projects"

export default function HomePage() {
    return (
        <main className="flex flex-col min-h-screen">
            <HeroCredoWrapper />
            <ServicesClient />
            <Empathy />
            <TechStack />
            <Projects />
            <Contact />
        </main>
    )
}
