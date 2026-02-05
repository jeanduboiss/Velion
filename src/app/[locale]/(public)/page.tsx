import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Empathy } from "@/components/sections/empathy"

export default function HomePage() {
    return (
        <main className="flex flex-col min-h-screen">
            <Hero />
            <Services />
            <Empathy />
            {/* Otras secciones vendrán aquí */}
        </main>
    )
}
