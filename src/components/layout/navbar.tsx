"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import { LanguageSwitcher } from "./language-switcher"

const navLinks = [
    { key: "services", href: "/servicios" },
    { key: "works", href: "/proyectos" },
    { key: "reviews", href: "/nosotros" },
]

const APPEAR_START = 600
const APPEAR_END = 850

export function Navbar() {
    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isOverLightSection, setIsOverLightSection] = useState(false)
    const [mounted, setMounted] = useState(false)

    // Lógica para ocultar Navbar al hacer scroll hacia abajo
    useEffect(() => {
        return scrollY.onChange((latest) => {
            const previous = scrollY.getPrevious() ?? 0
            if (latest > previous && latest > APPEAR_END) {
                setHidden(true)
            } else {
                setHidden(false)
            }
        })
    }, [scrollY])

    // Configuración para el efecto fluido/lento
    const springConfig = { damping: 30, stiffness: 90, mass: 1 }

    // Control declarativo con Spring para efecto "Liquid"
    const rawOpacity = useTransform(scrollY, [APPEAR_START, APPEAR_END], [0, 1])
    // Combinamos el scroll inicial con el estado 'hidden'
    const rawY = useTransform(scrollY, [APPEAR_START, APPEAR_END], [-100, 0])

    const opacity = useSpring(rawOpacity, springConfig)
    const ySpring = useSpring(rawY, springConfig)

    // Creamos un resorte dedicado para el desplazamiento de ocultamiento
    const hiddenOffset = useSpring(0, springConfig)

    useEffect(() => {
        hiddenOffset.set(hidden ? -120 : 0)
    }, [hidden, hiddenOffset])

    // El Y final es la suma del scroll inicial + el offset de ocultamiento
    const y = useTransform([ySpring, hiddenOffset], ([latestY, latestOffset]) =>
        (latestY as number) + (latestOffset as number)
    )

    // El pointerEvents debe seguir la opacidad para no bloquear el Hero
    const [pointerEvents, setPointerEvents] = useState<"none" | "auto">("none")

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setPointerEvents(latest > APPEAR_START + 100 && !hidden ? "auto" : "none")
        })
    }, [scrollY, hidden])

    const t = useTranslations("Navbar")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        let observer: IntersectionObserver | null = null
        const setup = () => {
            const el = document.getElementById("services-section")
            if (!el) return false
            observer = new IntersectionObserver(
                ([entry]) => setIsOverLightSection(entry.isIntersecting),
                { rootMargin: `120px 0px 0px 0px`, threshold: 0 }
            )
            observer.observe(el)
            return true
        }
        if (!setup()) {
            const id = setInterval(() => {
                if (setup()) clearInterval(id)
            }, 300)
            return () => {
                clearInterval(id)
                observer?.disconnect()
            }
        }
        return () => observer?.disconnect()
    }, [])

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 pointer-events-none">
            <motion.div
                style={{
                    y,
                    opacity,
                    pointerEvents,
                }}
                className={cn(
                    "pointer-events-auto mx-auto w-[95%] max-w-[1440px]",
                    "transition-[padding,border-radius,background,box-shadow,border-color,backdrop-filter,margin-top] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "bg-white/[0.01] backdrop-blur-3xl border border-white/[0.08] rounded-full py-2 px-6 md:px-10 mt-0 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]",
                    isOverLightSection && "bg-white/70 backdrop-blur-[40px] border-zinc-200/50 shadow-zinc-200/20"
                )}
            >
                <div className="flex items-center justify-between h-14 w-full">
                    {/* Izquierda: Logo */}
                    <Link href={`/${locale}`} aria-label="Velion — Home" className="relative z-50 flex items-center shrink-0">
                        <div className="relative h-10 w-32 md:h-12 md:w-40 transition-transform duration-500 hover:scale-105">
                            <Image
                                src="/assets/logos/Velion-03.svg"
                                alt="Velion Logo"
                                fill
                                className={cn(
                                    "object-contain object-left transition-[filter] duration-300",
                                    isOverLightSection ? "brightness-0" : "brightness-0 invert"
                                )}
                                priority
                                unoptimized
                            />
                        </div>
                    </Link>

                    {/* Grupo Derecha: Navegación + Idioma + Botón */}
                    <div className="flex items-center gap-12">
                        {/* Enlaces de Navegación */}
                        <nav className="hidden md:flex items-center gap-9">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.key}
                                    href={`/${locale}${link.href}`}
                                    className="group relative overflow-hidden flex flex-col h-6 justify-center"
                                >
                                    <motion.div
                                        className="flex flex-col transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full"
                                    >
                                        <span className={cn(
                                            "text-[11px] font-bold tracking-[0.1em] uppercase py-1 transition-colors",
                                            isOverLightSection ? "text-black" : "text-white"
                                        )}>
                                            {t(link.key)}
                                        </span>
                                        <span className="text-[#ff5500] text-[11px] font-bold tracking-[0.1em] uppercase absolute top-full left-0 py-1">
                                            {t(link.key)}
                                        </span>
                                    </motion.div>
                                    <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#ff5500] translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                                </Link>
                            ))}
                        </nav>

                        {/* Herramientas: Idioma + Botón */}
                        <div className="flex items-center gap-8">
                            <div className="hidden lg:flex items-center h-6">
                                {mounted && <LanguageSwitcher />}
                            </div>

                            <div className="hidden lg:flex items-center pl-2">
                                <Link href={`/${locale}/auth/login`}>
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={cn(
                                            "relative h-11 px-7 rounded-full border backdrop-blur-md overflow-hidden group transition-all duration-300",
                                            isOverLightSection
                                                ? "bg-black/5 border-black/10 hover:border-black/20 hover:bg-black/10"
                                                : "bg-white/5 border-white/10 hover:border-white/40 hover:bg-white/10"
                                        )}
                                    >
                                        <motion.div
                                            animate={{ x: ["-100%", "100%"] }}
                                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                            className={cn(
                                                "absolute inset-0 -translate-x-full pointer-events-none",
                                                isOverLightSection
                                                    ? "bg-gradient-to-r from-transparent via-black/[0.03] to-transparent"
                                                    : "bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"
                                            )}
                                        />
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--x,_50%)_var(--y,_50%),rgba(255,85,0,0.15)_0%,transparent_50%)]"
                                            onMouseMove={(e) => {
                                                const rect = e.currentTarget.getBoundingClientRect();
                                                const x = e.clientX - rect.left;
                                                const y = e.clientY - rect.top;
                                                e.currentTarget.style.setProperty("--x", `${x}px`);
                                                e.currentTarget.style.setProperty("--y", `${y}px`);
                                            }}
                                        />
                                        <div className="relative z-10 flex items-center gap-3">
                                            <span className={cn(
                                                "text-[11px] font-bold tracking-[0.1em] uppercase transition-colors",
                                                isOverLightSection ? "text-black" : "text-white/90 group-hover:text-white"
                                            )}>
                                                Acceso Cliente
                                            </span>
                                            <div className="h-1.5 w-1.5 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
                                        </div>
                                    </motion.button>
                                </Link>
                            </div>

                            <button
                                type="button"
                                aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
                                aria-expanded={mobileMenuOpen}
                                className={cn("md:hidden relative z-50 p-1 transition-colors", isOverLightSection ? "text-zinc-900" : "text-foreground")}
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden pointer-events-auto"
                    >
                        <nav aria-label="Mobile navigation" className="flex flex-col items-center gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.key}
                                    href={`/${locale}${link.href}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-2xl font-title text-foreground hover:text-brand-primary transition-colors"
                                >
                                    {t(link.key)}
                                </Link>
                            ))}
                            <div className="flex items-center gap-4 mt-4">
                                <LanguageSwitcher />
                            </div>
                            <div className="flex flex-col items-center gap-4 mt-4">
                                <Link href={`/${locale}/auth/login`} className="w-full">
                                    <Button
                                        variant="outline"
                                        className="w-full bg-transparent border-foreground/20 text-foreground hover:bg-foreground/10 rounded-full px-6 py-4 text-base"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Login
                                    </Button>
                                </Link>
                                <Link href={`/${locale}/auth/register`} className="w-full">
                                    <Button
                                        className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 py-4 text-base"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Register
                                    </Button>
                                </Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
