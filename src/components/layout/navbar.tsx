"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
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

const SCROLL_THRESHOLD_SHRINK = 50
const SCROLL_THRESHOLD_EXPAND = 25
const NAVBAR_LIGHT_THRESHOLD = 120

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isOverLightSection, setIsOverLightSection] = useState(false)
    const [mounted, setMounted] = useState(false)
    const t = useTranslations("Navbar")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        let ticking = false
        const handleScroll = () => {
            if (ticking) return
            ticking = true
            requestAnimationFrame(() => {
                const y = window.scrollY
                setScrolled((prev) => (y > SCROLL_THRESHOLD_SHRINK ? true : y < SCROLL_THRESHOLD_EXPAND ? false : prev))
                ticking = false
            })
        }
        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        let observer: IntersectionObserver | null = null
        const setup = () => {
            const el = document.getElementById("services-section")
            if (!el) return false
            observer = new IntersectionObserver(
                ([entry]) => setIsOverLightSection(entry.isIntersecting),
                { rootMargin: `${NAVBAR_LIGHT_THRESHOLD}px 0px 0px 0px`, threshold: 0 }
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
                layout
                transition={{
                    layout: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                    padding: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                    borderRadius: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                    marginTop: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                }}
                className={cn(
                    "pointer-events-auto mx-auto",
                    "transition-[padding,border-radius,background,box-shadow,border-color,backdrop-filter,margin-top] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    scrolled
                        ? isOverLightSection
                            ? "bg-white/90 backdrop-blur-xl border border-zinc-200/80 rounded-full py-2.5 px-6 mt-4 shadow-lg shadow-zinc-200/30 w-fit"
                            : "bg-white/5 backdrop-blur-xl border border-white/10 rounded-full py-2.5 px-6 mt-4 shadow-lg w-fit"
                        : "bg-transparent border border-transparent rounded-2xl w-full container px-6 md:px-12 py-4 mt-0"
                )}
            >
                <div
                    className={cn(
                        "flex items-center justify-between",
                        "transition-[gap] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                        scrolled ? "gap-4 md:gap-8" : "gap-4 md:gap-12"
                    )}
                >
                    <Link href={`/${locale}`} aria-label="Velion — Home" className="relative z-50 flex items-center shrink-0">
                        <div className={cn("relative transition-[width,height] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]", scrolled ? "h-7 w-20 md:h-8 md:w-24" : "h-8 w-24 md:h-10 md:w-32")}>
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

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.key}
                                href={`/${locale}${link.href}`}
                                className={cn(
                                    "text-sm font-medium transition-colors tracking-wide",
                                    isOverLightSection ? "text-zinc-900 hover:text-zinc-700" : "text-foreground/70 hover:text-foreground"
                                )}
                            >
                                {t(link.key)}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2">
                            {mounted && <LanguageSwitcher lightBg={isOverLightSection} />}
                        </div>
                        <div className="hidden md:flex items-center gap-2">
                            <Link href={`/${locale}/auth/login`}>
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        "rounded-full font-medium transition-[height,padding,font-size] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                                        isOverLightSection ? "text-zinc-900 hover:bg-zinc-100" : "text-foreground hover:bg-white/10",
                                        scrolled ? "h-9 px-5 text-xs" : "h-11 px-7 text-sm"
                                    )}
                                >
                                    Login
                                </Button>
                            </Link>
                            <Link href={`/${locale}/auth/register`}>
                                <Button
                                    className={cn(
                                        "rounded-full font-medium transition-[height,padding,font-size] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                                        isOverLightSection ? "bg-zinc-900 text-white hover:bg-zinc-800" : "bg-foreground text-background hover:bg-foreground/90",
                                        scrolled ? "h-9 px-5 text-xs" : "h-11 px-7 text-sm"
                                    )}
                                >
                                    Register
                                </Button>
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
                                    className="text-3xl font-title text-foreground hover:text-brand-primary transition-colors"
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
                                        className="w-full bg-transparent border-foreground/20 text-foreground hover:bg-foreground/10 rounded-full px-8 py-6 text-lg"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Login
                                    </Button>
                                </Link>
                                <Link href={`/${locale}/auth/register`} className="w-full">
                                    <Button
                                        className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 py-6 text-lg"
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
