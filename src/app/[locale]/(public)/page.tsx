import { HeroClient } from "@/components/sections/hero-client"
import { ServicesClient } from "@/components/sections/services-client"
import { Empathy } from "@/components/sections/empathy"
import { TechStack } from "@/components/sections/tech-stack"
import { Projects } from "@/components/sections/projects"
import { Process } from "@/components/sections/process"

export default function HomePage() {
    return (
        <main className="flex flex-col min-h-screen">
            <HeroClient />
            <ServicesClient />
            <Empathy />
            <TechStack />
            <Projects />
            <Process />
        </main>
    )
}
