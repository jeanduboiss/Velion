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

const mainLinks = [
    { key: "about",    href: "/nosotros"  },
    { key: "services", href: "/servicios" },
    { key: "projects", href: "/proyectos" },
    { key: "process",  href: "/proceso"   },
] as const

const exploreLinks = [
    { key: "portfolio", href: "/portafolio" },
    { key: "blog",      href: "/blog"       },
    { key: "contact",   href: "/contacto"   },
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
        label: "WhatsApp",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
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

function NavLinkRow({ href, label, onClose }: { href: string; label: string; onClose: () => void }) {
    return (
        <Link
            href={href}
            onClick={onClose}
            className="group flex items-center justify-between py-5 border-b border-white/[0.07] last:border-0"
        >
            <span className="relative inline-block overflow-hidden text-[3.2rem] font-title font-medium tracking-[-0.03em] leading-[1.2]">
                <span className="block text-white/70 group-hover:-translate-y-full transition-transform duration-500 ease-out">
                    {label}
                </span>
                <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                    {label}
                </span>
            </span>
            <ArrowUpRight size={20} className="text-white/20 group-hover:text-[#ff5500] transition-colors flex-shrink-0 ml-4" />
        </Link>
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
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
            document.body.style.position = "fixed"
            document.body.style.top = `-${scrollY}px`
            document.body.style.width = "100%"
            document.body.style.overflow = "hidden"
            document.body.style.paddingRight = `${scrollbarWidth}px`
            return () => {
                document.body.style.position = ""
                document.body.style.top = ""
                document.body.style.width = ""
                document.body.style.overflow = ""
                document.body.style.paddingRight = ""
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
        const targetH = isMobile ? window.innerHeight - 32 : Math.round(window.innerHeight * 0.78)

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
        }, "-=0.1")
    }, [])

    const closeMenu = useCallback(() => {
        if (busy.current) return
        busy.current = true
        setShowContent(false)

        const el = panelRef.current
        if (!el) { busy.current = false; return }

        const isMobile = window.innerWidth < 640
        const initW = isMobile ? window.innerWidth * 0.92 : 600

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
                        isOpen
                            ? "bg-white/[0.08] backdrop-blur-3xl shadow-[0_32px_64px_rgba(0,0,0,0.5)] border border-white/10"
                            : "bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                    )}
                    style={{
                        width: "92%",
                        maxWidth: isOpen ? "none" : "600px",
                        height: PILL_H,
                    }}
                >
                    {/* Top Bar */}
                    <div className={cn(
                        "relative flex items-center h-[56px] flex-shrink-0 transition-all duration-700 ease-[0.16,1,0.3,1]",
                        isOpen ? "px-10" : "px-4 sm:px-8 md:px-10"
                    )}>

                        {/* Left: Hamburger + Menu */}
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

                        {/* Center: Logo */}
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

                        {/* Right: Login (ghost) + Join (orange) */}
                        <div className="flex items-center gap-1 ml-auto z-20">
                            <Link href={`/${locale}/auth/register`}>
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
                                    className="group/btn relative h-9 px-5 rounded-xl flex items-center gap-2 bg-primary overflow-hidden cursor-pointer"
                                >
                                    <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                                    <span className="relative z-10 text-[15px] font-medium tracking-[0.04em] text-white">{t("join")}</span>
                                </motion.div>
                            </Link>
                        </div>
                    </div>

                    {/* Menu Content */}
                    <AnimatePresence>
                        {showContent && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.4 }}
                                className="flex-1 flex flex-col px-14 pb-8 overflow-y-auto min-h-0"
                            >
                                {/* 3-column grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_0.7fr] gap-8 sm:gap-12 pt-10 flex-1">

                                    {/* Col 1: PÁGINAS */}
                                    <nav aria-label={t("pagesLabel")}>
                                        <p className="text-[11px] font-medium tracking-[0.12em] text-white/30 uppercase mb-5 select-none">
                                            {t("pagesLabel")}
                                        </p>
                                        {mainLinks.map((link) => (
                                            <NavLinkRow
                                                key={link.href}
                                                href={`/${locale}${link.href}`}
                                                label={t(`mainLinks.${link.key}`)}
                                                onClose={closeMenu}
                                            />
                                        ))}
                                    </nav>

                                    {/* Col 2: EXPLORAR */}
                                    <nav aria-label={t("exploreLabel")}>
                                        <p className="text-[11px] font-medium tracking-[0.12em] text-white/30 uppercase mb-5 select-none">
                                            {t("exploreLabel")}
                                        </p>
                                        {exploreLinks.map((link) => (
                                            <NavLinkRow
                                                key={link.href}
                                                href={`/${locale}${link.href}`}
                                                label={t(`exploreLinks.${link.key}`)}
                                                onClose={closeMenu}
                                            />
                                        ))}
                                    </nav>

                                    {/* Col 3: CTA */}
                                    <div className="hidden sm:flex flex-col pl-10 border-l border-white/[0.07]">

                                        {/* Available badge */}
                                        <div className="flex items-center gap-2 mb-6">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5500] opacity-75" />
                                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                                            </span>
                                            <span className="text-[11px] font-medium tracking-[0.1em] text-white/30 uppercase">
                                                {t("availableNow")}
                                            </span>
                                        </div>

                                        {/* Headline */}
                                        <h3
                                            className="font-cygrotesk font-black text-white tracking-[-0.04em] leading-[0.9]"
                                            style={{ fontSize: "clamp(2.8rem, 4vw, 3.8rem)" }}
                                        >
                                            {t("ctaTitle")}
                                        </h3>
                                        <h3
                                            className="font-cygrotesk font-black text-[#ff5500] tracking-[-0.04em] leading-[0.9] mb-5"
                                            style={{ fontSize: "clamp(2.8rem, 4vw, 3.8rem)" }}
                                        >
                                            {t("ctaAccent")}
                                        </h3>

                                        <div className="w-8 h-px bg-white/10 mb-5" />

                                        <p className="font-neue-haas text-white/30 text-[13px] leading-relaxed mb-8 max-w-[22ch]">
                                            {t("ctaSubtitle")}
                                        </p>

                                        {/* CTA Button — original style */}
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
                                                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                                                <span className="relative z-10 font-cygrotesk uppercase tracking-widest text-[11px] font-bold text-white">
                                                    {t("ctaButton")}
                                                </span>
                                                <ArrowUpRight className="relative z-10 w-4 h-4 text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                                            </motion.div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Bottom footer: socials left — lang + theme right */}
                                <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/[0.06]">
                                    <div className="flex items-center gap-5">
                                        {socialLinks.map((s) => (
                                            <a
                                                key={s.label}
                                                href={s.href}
                                                aria-label={s.label}
                                                className="text-white/30 hover:text-[#ff5500] transition-colors duration-200"
                                            >
                                                {s.icon}
                                            </a>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <LanguageSwitcher />
                                        <ThemeToggle />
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
