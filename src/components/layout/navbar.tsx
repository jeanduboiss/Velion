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

const allNavLinks = [
    { ns: "mainLinks", key: "about", href: "/nosotros" },
    { ns: "mainLinks", key: "services", href: "/servicios" },
    { ns: "mainLinks", key: "projects", href: "/proyectos" },
    { ns: "mainLinks", key: "process", href: "/proceso" },
    { ns: "exploreLinks", key: "blog", href: "/blog" },
    { ns: "exploreLinks", key: "contact", href: "/contacto" },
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
        if (isOpen) {
            const scrollY = window.scrollY
            document.body.style.position = "fixed"
            document.body.style.top = `-${scrollY}px`
            document.body.style.overflow = "hidden"
            return () => {
                document.body.style.position = ""
                document.body.style.top = ""
                document.body.style.overflow = ""
                window.scrollTo(0, scrollY)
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
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-12">
                                    <nav className="flex flex-col">
                                        {allNavLinks.map((link) => {
                                            const label = t(`${link.ns}.${link.key}`)
                                            return (
                                                <Link
                                                    key={link.href}
                                                    href={`/${locale}${link.href}`}
                                                    onClick={closeMenu}
                                                    className="group flex items-center justify-between py-5 border-b border-white/[0.07] last:border-0"
                                                >
                                                    <span className="relative inline-block overflow-hidden text-[2.8rem] font-title font-medium tracking-[-0.03em] leading-[1.25]">
                                                        <span className="block text-white/70 group-hover:-translate-y-full transition-transform duration-500 ease-out">
                                                            {label}
                                                        </span>
                                                        <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                                                            {label}
                                                        </span>
                                                    </span>
                                                    <ArrowUpRight size={24} className="text-white/20 group-hover:text-[#ff5500] transition-colors" />
                                                </Link>
                                            )
                                        })}
                                    </nav>

                                    <div className="flex flex-col justify-between">
                                        {/* CTA Card */}
                                        <div className="rounded-2xl relative overflow-hidden group"
                                            style={{
                                                background: "linear-gradient(145deg, rgba(194,33,15,0.10) 0%, rgba(255,255,255,0.02) 60%, rgba(194,33,15,0.04) 100%)",
                                                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.07), 0 24px 48px rgba(0,0,0,0.3)",
                                            }}
                                        >
                                            {/* Corner glow top-right */}
                                            <div className="absolute -top-8 -right-8 w-40 h-40 bg-primary/25 rounded-full blur-[55px] pointer-events-none transition-all duration-700 group-hover:scale-125 group-hover:bg-primary/35" />
                                            {/* Subtle bottom glow */}
                                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-primary/10 blur-[30px] pointer-events-none" />

                                            {/* Top accent line */}
                                            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

                                            <div className="relative z-10 p-8">
                                                {/* Heading */}
                                                <div className="mb-5">
                                                    <h3 className="font-cygrotesk font-black text-white leading-none tracking-tighter"
                                                        style={{ fontSize: "clamp(1.6rem, 2.2vw, 2rem)" }}
                                                    >
                                                        {t("ctaTitle")}
                                                    </h3>
                                                    <h3 className="font-cygrotesk font-black text-primary leading-none tracking-tighter"
                                                        style={{ fontSize: "clamp(1.6rem, 2.2vw, 2rem)" }}
                                                    >
                                                        {t("ctaAccent")}
                                                    </h3>
                                                </div>

                                                {/* Divider */}
                                                <div className="w-10 h-px bg-white/10 mb-5" />

                                                <p className="font-neue-haas text-zinc-500 text-[13px] leading-relaxed mb-8">
                                                    {t("ctaSubtitle")}
                                                </p>

                                                {/* CTA Button */}
                                                <Link href={`/${locale}/contacto`} onClick={closeMenu}>
                                                    <motion.div
                                                        initial="rest"
                                                        whileHover="hover"
                                                        whileTap="tap"
                                                        variants={{
                                                            rest:  { scale: 1,    boxShadow: "0 0 0px 0px rgba(194,33,15,0)" },
                                                            hover: { scale: 1.03, boxShadow: "0 8px 28px 0px rgba(194,33,15,0.45)" },
                                                            tap:   { scale: 0.97 },
                                                        }}
                                                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                                                        className="group/btn relative h-12 w-full rounded-xl flex items-center justify-center gap-2.5 bg-primary overflow-hidden cursor-pointer"
                                                    >
                                                        {/* Shimmer */}
                                                        <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                                                        <span className="relative z-10 font-cygrotesk uppercase tracking-widest text-[11px] font-bold text-white">
                                                            {t("ctaButton")}
                                                        </span>
                                                        <ArrowUpRight className="relative z-10 w-4 h-4 text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                                                    </motion.div>
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Theme + Language — debajo del card */}
                                        <div className="flex items-center gap-3 mt-5">
                                            <ThemeToggle />
                                            <LanguageSwitcher />
                                        </div>

                                        <div className="flex items-center mt-8">
                                            <div className="flex gap-5">
                                                {socialLinks.map((s) => (
                                                    <a key={s.label} href={s.href} className="text-white/30 hover:text-[#ff5500] transition-colors">
                                                        {s.icon}
                                                    </a>
                                                ))}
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
