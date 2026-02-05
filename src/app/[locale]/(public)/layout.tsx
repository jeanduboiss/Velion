import { Navbar } from "@/components/layout/navbar"

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="relative min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <main className="flex-1 w-full flex flex-col">
                {children}
            </main>
            <footer className="py-8 text-center text-white/20 text-sm">
                © {new Date().getFullYear()} Velion Agency. All rights reserved.
            </footer>
        </div>
    )
}
