"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { cn } from "@/lib/utils"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"

const mainLinkKeys = [
    { key: "about", href: "/nosotros" },
    { key: "services", href: "/servicios" },
    { key: "projects", href: "/proyectos" },
    { key: "process", href: "/proceso" },
] as const

const exploreLinkKeys = [
    { key: "portfolio", href: "/proyectos" },
    { key: "blog", href: "/blog" },
    { key: "contact", href: "/contacto" },
] as const

const socialLinks = [
    {
        label: "Facebook",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        label: "TikTok",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.78 1.52V6.79a4.85 4.85 0 0 1-1.01-.1z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
    },
]

const EASE = [0.16, 1, 0.3, 1] as const
const PILL_H = 56

function HamburgerIcon({ open }: { open: boolean }) {
    return (
        <div className="flex flex-col justify-center gap-[7px] w-6 h-5">
            <motion.span
                animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block h-[2px] w-full bg-white rounded-full origin-center"
            />
            <motion.span
                animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block h-[2px] w-full bg-white rounded-full origin-center"
            />
        </div>
    )
}

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [showContent, setShowContent] = useState(false)
    const panelRef = useRef<HTMLDivElement>(null)
    const busy = useRef(false)

    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const t = useTranslations("home.navbar")

    useEffect(() => {
        if (typeof window === "undefined") return
        if (isOpen) {
            document.body.style.overflow = "hidden"
            return () => {
                document.body.style.overflow = ""
            }
        }
    }, [isOpen])

    const openMenu = useCallback(() => {
        if (busy.current) return
        busy.current = true
        setIsOpen(true)

        const el = panelRef.current
        if (!el) { busy.current = false; return }

        const isMobile = window.innerWidth < 640
        const targetW = isMobile ? window.innerWidth - 32 : Math.min(window.innerWidth - 80, 1600)
        const targetH = isMobile ? window.innerHeight - 32 : Math.round(window.innerHeight * 0.72)

        // SECUENCIA DE APERTURA: 1. Width -> 2. Height
        const tl = gsap.timeline({
            onComplete: () => {
                setShowContent(true)
                busy.current = false
            }
        })

        tl.to(el, {
            width: targetW,
            borderRadius: isMobile ? 24 : 32,
            duration: 0.4,
            ease: "power4.out"
        })
        .to(el, {
            height: targetH,
            duration: 0.5,
            ease: "power4.out"
        }, "-=0.1") // Solapamiento ligero para fluidez
    }, [])

    const closeMenu = useCallback(() => {
        if (busy.current) return
        busy.current = true
        setShowContent(false)

        const el = panelRef.current
        if (!el) { busy.current = false; return }

        const isMobile = window.innerWidth < 640
        const initW = isMobile ? window.innerWidth * 0.92 : 600

        // SECUENCIA DE CIERRE: 1. Height -> 2. Width
        const tl = gsap.timeline({
            onComplete: () => {
                setIsOpen(false)
                busy.current = false
            }
        })

        tl.to(el, {
            height: PILL_H,
            borderRadius: 16,
            duration: 0.4,
            ease: "power4.inOut"
        })
        .to(el, {
            width: initW,
            duration: 0.4,
            ease: "power4.inOut"
        }, "-=0.1")
    }, [])

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-5 pointer-events-none">
                <div
                    ref={panelRef}
                    className={cn(
                        "relative flex flex-col overflow-hidden pointer-events-auto transition-colors duration-500",
                        isOpen ? "bg-white/[0.08] backdrop-blur-3xl shadow-[0_32px_64px_rgba(0,0,0,0.5)] border border-white/10" : "bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                    )}
                    style={{
                        width: "92%",
                        maxWidth: isOpen ? "none" : "600px",
                        height: PILL_H,
                    }}
                >
                    {/* Top Bar - Sincronizada con Logo en el Medio */}
                    <div className={cn(
                        "relative flex items-center h-[56px] flex-shrink-0 transition-all duration-700 ease-[0.16,1,0.3,1]",
                        isOpen ? "px-10" : "px-4 sm:px-8 md:px-10"
                    )}>
                        
                        {/* Lado Izquierdo: Hamburger + Menu Text */}
                        <div className="flex items-center gap-3 z-20">
                            <button
                                type="button"
                                aria-label={isOpen ? t("closeMenu") : t("openMenu")}
                                onClick={isOpen ? closeMenu : openMenu}
                                className="flex items-center gap-3 group"
                            >
                                <HamburgerIcon open={isOpen} />
                                <span className="text-[15px] font-medium tracking-[0.04em] text-white/80 group-hover:text-white transition-colors">
                                    {t("menu")}
                                </span>
                            </button>
                        </div>

                        {/* LOGO: SIEMPRE EN EL MEDIO ABSOLUTO */}
                        <Link href={`/${locale}`} aria-label="Velion" className="absolute left-1/2 -translate-x-1/2 z-10">
                            <div className="relative h-8 w-[110px] md:h-9 md:w-[130px] hover:opacity-70 transition-opacity">
                                <Image
                                    src="/assets/logos/Velion-03.svg"
                                    alt="Velion"
                                    fill
                                    className="object-contain brightness-0 invert"
                                    priority
                                    unoptimized
                                />
                            </div>
                        </Link>

                        {/* Lado Derecho: Join */}
                        <div className="flex items-center ml-auto z-20">
                            <Link href={`/${locale}/auth/register`}>
                                <motion.div
                                    initial="rest"
                                    whileHover="hover"
                                    whileTap="tap"
                                    variants={{
                                        rest: { scale: 1, boxShadow: "0 0 0px 0px rgba(255,85,0,0)" },
                                        hover: { scale: 1.07, boxShadow: "0 0 22px 4px rgba(255,85,0,0.45)" },
                                        tap:  { scale: 0.92, boxShadow: "0 0 0px 0px rgba(255,85,0,0)" },
                                    }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                    className="group relative h-9 px-5 rounded-xl flex items-center bg-[#ff5500] overflow-hidden cursor-pointer"
                                >
                                    <span className="text-[14px] font-medium text-white relative z-10">{t("join")}</span>
                                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-500 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none" />
                                </motion.div>
                            </Link>
                        </div>
                    </div>

                    {/* Contenido del Menú */}
                    <AnimatePresence>
                        {showContent && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.4 }}
                                className="flex-1 px-10 pb-10 overflow-y-auto"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-12">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30 mb-8">
                                            {t("pagesLabel")}
                                        </span>
                                        <nav className="flex flex-col">
                                            {mainLinkKeys.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={`/${locale}${link.href}`}
                                                    onClick={closeMenu}
                                                    className="group flex items-center justify-between py-5 border-b border-white/[0.07] last:border-0 hover:pl-2 transition-all duration-300"
                                                >
                                                    <span className="text-[2.8rem] font-title font-medium tracking-[-0.03em] text-white/70 group-hover:text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text transition-all leading-none">
                                                        {t(`mainLinks.${link.key}`)}
                                                    </span>
                                                    <ArrowUpRight size={24} className="text-white/20 group-hover:text-[#ff5500] transition-colors" />
                                                </Link>
                                            ))}
                                        </nav>
                                    </div>

                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30 mb-8">
                                            {t("exploreLabel")}
                                        </span>
                                        <nav className="flex flex-col">
                                            {exploreLinkKeys.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={`/${locale}${link.href}`}
                                                    onClick={closeMenu}
                                                    className="group flex items-center justify-between py-5 border-b border-white/[0.07] last:border-0 hover:pl-2 transition-all duration-300"
                                                >
                                                    <span className="text-[2.8rem] font-title font-medium tracking-[-0.03em] text-white/70 group-hover:text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text transition-all leading-none">
                                                        {t(`exploreLinks.${link.key}`)}
                                                    </span>
                                                    <ArrowUpRight size={24} className="text-white/20 group-hover:text-[#ff5500] transition-colors" />
                                                </Link>
                                            ))}
                                        </nav>
                                    </div>

                                    <div className="flex flex-col justify-between">
                                        <div className="rounded-3xl p-10 bg-white/[0.03] border border-white/[0.08] relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 w-40 h-40 bg-[#ff5500]/10 blur-[60px] group-hover:bg-[#ff5500]/20 transition-colors" />
                                            <h3 className="font-title text-3xl text-white mb-4 leading-tight">
                                                {t("ctaTitle")} <span className="italic text-white/40">{t("ctaAccent")}</span>
                                            </h3>
                                            <p className="text-white/30 text-sm mb-8 leading-relaxed">
                                                {t("ctaSubtitle")}
                                            </p>
                                            <Link href={`/${locale}/contacto`} onClick={closeMenu}>
                                                <motion.div
                                                    initial="rest"
                                                    whileHover="hover"
                                                    whileTap="tap"
                                                    variants={{
                                                        rest: { scale: 1, backgroundColor: "#ffffff", color: "#000000", boxShadow: "0 0 0px 0px rgba(255,85,0,0)" },
                                                        hover: { scale: 1.03, backgroundColor: "#ff5500", color: "#ffffff", boxShadow: "0 0 20px 4px rgba(255,85,0,0.4)" },
                                                        tap:  { scale: 0.96 },
                                                    }}
                                                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                                                    className="group relative h-12 w-full rounded-xl flex items-center justify-center font-bold overflow-hidden"
                                                >
                                                    <span className="relative z-10">{t("ctaButton")}</span>
                                                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-500 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none" />
                                                </motion.div>
                                            </Link>
                                        </div>

                                        <div className="flex items-center justify-between mt-12">
                                            <div className="flex gap-5">
                                                {socialLinks.map((s) => (
                                                    <a key={s.label} href={s.href} className="text-white/30 hover:text-[#ff5500] transition-colors">
                                                        {s.icon}
                                                    </a>
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <ThemeToggle />
                                                <LanguageSwitcher />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </header>

            {/* Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeMenu}
                    />
                )}
            </AnimatePresence>
        </>
    )
}
