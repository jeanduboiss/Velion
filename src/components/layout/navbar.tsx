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
import { useScrollLock } from "@/hooks/use-scroll-lock"
import { useInertSiblings } from "@/hooks/use-inert-siblings"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"

const MENU_INERT_TARGETS = ["main", "footer"]

const mainLinks = [
    { key: "home",     href: "/"          },
    { key: "about",    href: "/nosotros"  },
    { key: "services", href: "/servicios" },
    { key: "projects", href: "/proyectos" },
    { key: "demos",    href: "/demos"     },
    { key: "blog",     href: "/blog"      },
] as const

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

function NavLinkRow({ href, label, onClose, showBorder = true }: { href: string; label: string; onClose: () => void; showBorder?: boolean }) {
    return (
        <Link
            href={href}
            onClick={onClose}
            className={cn(
                "group flex items-center justify-between py-5 transition-colors",
                showBorder && "border-b border-white/[0.07]"
            )}
        >
            <span className="relative inline-block overflow-hidden text-[2.8rem] md:text-[3.2rem] font-title font-medium tracking-[-0.03em] leading-[1.2]">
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

    useScrollLock(isOpen)
    useInertSiblings(isOpen, MENU_INERT_TARGETS)

    useEffect(() => {
        if (!isOpen) return
        window.dispatchEvent(new CustomEvent("navmenu:open"))
        return () => {
            window.dispatchEvent(new CustomEvent("navmenu:close"))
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
        const targetH = isMobile ? window.innerHeight - 32 : Math.round(window.innerHeight * 0.82)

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
            <header
                data-testid="site-header"
                className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-5 pointer-events-none"
            >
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
                                data-testid="site-menu-button"
                                aria-label={isOpen ? t("closeMenu") : t("openMenu")}
                                aria-expanded={isOpen}
                                aria-controls="site-navigation-menu"
                                aria-haspopup="dialog"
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
                            <div className="relative h-8 w-8 md:h-9 md:w-9 hover:opacity-70 transition-opacity">
                                <Image
                                    src="/favicon.svg"
                                    alt="Velion"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </Link>

                        {/* Right: Join (orange) */}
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
                                id="site-navigation-menu"
                                role="dialog"
                                aria-modal="true"
                                aria-label={t("menu")}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.4 }}
                                className="flex-1 flex flex-col px-14 pb-8 overflow-y-auto min-h-0"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_0.4fr] gap-8 sm:gap-12 pt-10 flex-1">

                                    {/* Left Area: Links in 4-2 Distribution */}
                                    <div className="flex flex-col flex-1">
                                        <p className="text-[11px] font-medium tracking-[0.12em] text-white/30 uppercase mb-8 select-none">
                                            {t("pagesLabel")}
                                        </p>
                                        <div className="flex flex-col md:flex-row gap-x-20">
                                            {/* Col 1: 4 links */}
                                            <nav className="flex flex-col flex-1">
                                                {mainLinks.slice(0, 3).map((link, index) => (
                                                    <NavLinkRow
                                                        key={link.href}
                                                        href={`/${locale}${link.href}`}
                                                        label={t(`mainLinks.${link.key}`)}
                                                        onClose={closeMenu}
                                                        showBorder={index !== 3}
                                                    />
                                                ))}
                                            </nav>
                                            
                                            {/* Col 2: 2 links */}
                                            <nav className="flex flex-col flex-1">
                                                {mainLinks.slice(3).map((link, index) => (
                                                    <NavLinkRow
                                                        key={link.href}
                                                        href={`/${locale}${link.href}`}
                                                        label={t(`mainLinks.${link.key}`)}
                                                        onClose={closeMenu}
                                                        showBorder={index !== 1}
                                                    />
                                                ))}
                                            </nav>
                                        </div>
                                    </div>

                                    {/* Right Col: CTA (The 'Anterior' Design) */}
                                    <div className="hidden sm:flex flex-col pl-10 border-l border-white/[0.07]">
                                        <div className="flex items-center gap-2 mb-6">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5500] opacity-75" />
                                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                                            </span>
                                            <span className="text-[11px] font-medium tracking-[0.1em] text-white/30 uppercase">
                                                {t("availableNow")}
                                            </span>
                                        </div>

                                        <h3
                                            className="font-bebas text-white tracking-[0.01em] leading-[0.9]"
                                            style={{ fontSize: "clamp(3.2rem, 4.5vw, 4.4rem)" }}
                                        >
                                            {t("ctaTitle")}
                                        </h3>
                                        <h3
                                            className="font-bebas text-[#ff5500] tracking-[0.01em] leading-[0.9] mb-5"
                                            style={{ fontSize: "clamp(3.2rem, 4.5vw, 4.4rem)" }}
                                        >
                                            {t("ctaAccent")}
                                        </h3>

                                        <div className="w-8 h-px bg-white/10 mb-5" />

                                        <p className="font-neue-haas text-white/30 text-[13px] leading-relaxed mb-8 max-w-[22ch]">
                                            {t("ctaSubtitle")}
                                        </p>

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

                                {/* Bottom footer: lang + theme */}
                                <div className="flex items-center justify-end pt-6 mt-auto border-t border-white/[0.06]">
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
