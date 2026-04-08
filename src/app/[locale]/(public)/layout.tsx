import { NavbarClient } from "@/components/layout/navbar-client"
import { Footer } from "@/components/layout/footer"

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="relative min-h-screen bg-transparent text-foreground flex flex-col">
            <NavbarClient />
            <main className="flex-1 w-full flex flex-col">
                {children}
            </main>
            <Footer />
        </div>
    )
}
