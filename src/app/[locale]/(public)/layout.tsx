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
            <footer className="w-full pt-16 pb-10 px-6 md:px-12 border-t border-zinc-800/40 bg-[#050505]">
                <div className="container mx-auto max-w-7xl">
                    {/* Main footer grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/30">
                        {/* Logo + description */}
                        <div className="lg:col-span-1">
                            <div className="h-9 w-28 relative opacity-75 mb-4">
                                <img
                                    src="/assets/logos/Velion-03.svg"
                                    alt="Velion"
                                    className="w-full h-full object-contain filter invert"
                                />
                            </div>
                            <p className="text-zinc-500 text-sm leading-relaxed max-w-[200px]">
                                Creamos experiencias digitales que distinguen marcas.
                            </p>
                        </div>

                        {/* Explorar */}
                        <div>
                            <h4 className="text-white/25 text-[10px] uppercase tracking-[0.25em] font-bold mb-5">
                                Explorar
                            </h4>
                            <ul className="space-y-3">
                                {["Nosotros", "Servicios", "Proyectos", "Proceso"].map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Conectar */}
                        <div>
                            <h4 className="text-white/25 text-[10px] uppercase tracking-[0.25em] font-bold mb-5">
                                Conectar
                            </h4>
                            <ul className="space-y-3">
                                {["Instagram", "LinkedIn", "Twitter", "TikTok"].map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal + CTA */}
                        <div>
                            <h4 className="text-white/25 text-[10px] uppercase tracking-[0.25em] font-bold mb-5">
                                Legal
                            </h4>
                            <ul className="space-y-3 mb-10">
                                {["Privacidad", "Términos"].map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <div>
                                <p className="font-title font-black text-white text-2xl leading-tight tracking-[-0.04em]">
                                    ¿Trabajamos{" "}
                                    <span className="font-serif italic font-normal text-[#ff5500]">
                                        Juntos?
                                    </span>
                                </p>
                                <a
                                    href="#contact-section"
                                    className="inline-flex items-center gap-1.5 mt-3 text-[#ff5500] text-sm hover:underline transition-all duration-200"
                                >
                                    Iniciar proyecto →
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                        <p className="text-zinc-600 text-xs">
                            © {new Date().getFullYear()} Velion Agency. Todos los derechos reservados.
                        </p>
                        <p className="text-zinc-700 text-xs">
                            Diseñado y desarrollado en Chile.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
