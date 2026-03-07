import { NavbarClient } from "@/components/layout/navbar-client"

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="relative min-h-screen bg-background text-foreground flex flex-col">
            <NavbarClient />
            <main className="flex-1 w-full flex flex-col">
                {children}
            </main>
            <footer className="w-full py-16 px-4 border-t border-zinc-200/10 bg-[#050505]">
                <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <div className="h-10 w-32 relative opacity-80">
                            <img
                                src="/assets/logos/Velion-03.svg"
                                alt="Velion Logo"
                                className="w-full h-full object-contain filter invert dark:invert-0"
                            />
                        </div>
                        <p className="text-zinc-500 text-base max-w-xs text-center md:text-left">
                            Building premium digital experiences for forward-thinking brands.
                        </p>
                    </div>

                    <div className="flex gap-8 text-zinc-400 text-base">
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    </div>

                    <div className="text-zinc-600 text-sm font-light">
                        © {new Date().getFullYear()} Velion Agency. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    )
}
