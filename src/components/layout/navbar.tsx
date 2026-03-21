"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, animate, AnimatePresence } from "framer-motion"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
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
        label: "WhatsApp",
        href: "#",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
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

    // Lock scroll when mobile overlay is open (robust iOS Safari fix)
    useEffect(() => {
        if (typeof window === "undefined") return
        if (isOpen && window.innerWidth < 640) {
            const scrollY = window.scrollY
            document.body.style.position = "fixed"
            document.body.style.top = `-${scrollY}px`
            document.body.style.left = "0"
            document.body.style.right = "0"
            document.body.style.overflow = "hidden"
            return () => {
                document.body.style.position = ""
                document.body.style.top = ""
                document.body.style.left = ""
                document.body.style.right = ""
                document.body.style.overflow = ""
                window.scrollTo(0, scrollY)
            }
        }
    }, [isOpen])

    const waitFrames = () =>
        new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        )

    const openMenu = useCallback(async () => {
        // Mobile: just open the overlay, no pill animation
        if (typeof window !== "undefined" && window.innerWidth < 640) {
            setIsOpen(true)
            return
        }
        // Desktop: pill expansion animation
        if (busy.current) return
        busy.current = true
        setIsOpen(true)

        await waitFrames()
        const el = panelRef.current
        if (!el) { busy.current = false; return }

        const targetW = Math.min(window.innerWidth - 80, 1600)
        const targetH = Math.round(window.innerHeight * 0.72)

        try {
            await animate(el, { width: targetW, borderRadius: 14 }, { duration: 0.3, ease: EASE })
            await animate(el, { height: targetH, borderRadius: 18 }, { duration: 0.35, ease: EASE })
            setShowContent(true)
        } finally {
            busy.current = false
        }
    }, [])

    const closeMenu = useCallback(async () => {
        // Mobile: just close overlay
        if (typeof window !== "undefined" && window.innerWidth < 640) {
            setIsOpen(false)
            return
        }
        // Desktop: reverse pill animation
        if (busy.current) return
        busy.current = true

        setShowContent(false)
        await new Promise<void>((r) => setTimeout(r, 150))

        const el = panelRef.current
        if (!el) { busy.current = false; return }

        const initW = Math.min(window.innerWidth * 0.55, 600)

        try {
            await animate(el, { height: PILL_H, borderRadius: 16 }, { duration: 0.25, ease: EASE })
            await animate(el, { width: initW, borderRadius: 16 }, { duration: 0.2, ease: EASE })
            setIsOpen(false)
        } finally {
            busy.current = false
        }
    }, [])

    return (
        <>
            {/* ── Header pill — always on top ── */}
            <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 pointer-events-none">
                <div className="relative flex items-center justify-between h-[56px] pl-4 sm:pl-8 md:pl-10 pr-2 sm:pr-3 w-[92%] sm:w-[55%] max-w-[600px] pointer-events-auto">

                    {/* Pill background — hidden when open */}
                    {!isOpen && (
                        <div className="absolute inset-0 bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]" />
                    )}

                    {/* Hamburger */}
                    <button
                        type="button"
                        aria-label={isOpen ? t("closeMenu") : t("openMenu")}
                        onClick={isOpen ? closeMenu : openMenu}
                        className="relative z-10 flex items-center gap-3 group"
                    >
                        <HamburgerIcon open={isOpen} />
                        <span className="text-[15px] font-medium tracking-[0.04em] text-white/80 group-hover:text-white transition-colors duration-200">
                            {t("menu")}
                        </span>
                    </button>

                    {/* Logo */}
                    <Link href={`/${locale}`} aria-label="Velion" className="absolute left-1/2 -translate-x-1/2 z-10">
                        <div className="relative h-8 w-[120px] md:h-9 md:w-[140px] hover:opacity-70 transition-opacity duration-200">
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

                    {/* Login + Join */}
                    <div className="relative z-10 flex items-center gap-2">
                        {/* Login — solo en desktop */}
                        <Link href={`/${locale}/auth/login`} className="hidden sm:block">
                            <motion.div
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                className={`h-9 px-5 rounded-xl flex items-center cursor-pointer transition-all duration-300 ${
                                    isOpen
                                        ? "bg-[rgba(50,10,2,0.6)] border border-white/[0.1] hover:bg-[rgba(70,15,3,0.75)]"
                                        : "bg-white/10 border border-white/[0.08] hover:bg-white/15 hover:border-white/15"
                                }`}
                            >
                                <span className="text-[15px] font-medium text-white/90">{t("login")}</span>
                            </motion.div>
                        </Link>
                        {/* Join — siempre visible */}
                        <Link href={`/${locale}/auth/register`}>
                            <motion.div
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                className="h-9 px-4 sm:px-5 rounded-xl flex items-center cursor-pointer bg-[#ff5500] hover:bg-[#e04800] transition-colors duration-300"
                            >
                                <span className="text-[14px] sm:text-[15px] font-medium text-white">{t("join")}</span>
                            </motion.div>
                        </Link>
                    </div>
                </div>
            </header>

            {/* ── Mobile backdrop ── */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-[59] bg-black/50 sm:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.25 } }}
                        transition={{ duration: 0.3 }}
                        onClick={closeMenu}
                    />
                )}
            </AnimatePresence>

            {/* ── Mobile panel — pill expansion ── */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed z-[60] sm:hidden flex flex-col overflow-hidden backdrop-blur-2xl bg-white/[0.06] border border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                        style={{
                            top: "max(20px, env(safe-area-inset-top, 20px))",
                            left: "4%",
                            right: "4%",
                        }}
                        initial={{ height: PILL_H, borderRadius: 16, opacity: 0.6 }}
                        animate={{ height: "auto", borderRadius: 24, opacity: 1 }}
                        exit={{ height: PILL_H, borderRadius: 16, opacity: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.6, 1] } }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* Top bar */}
                        <div className="relative flex items-center justify-between px-5 h-[56px] flex-shrink-0 mx-2 mt-2 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/[0.08]">
                            <button
                                onClick={closeMenu}
                                aria-label={t("closeMenu")}
                                className="flex items-center gap-3"
                            >
                                <HamburgerIcon open={true} />
                                <span className="text-[15px] font-medium text-white/70">
                                    {t("menu")}
                                </span>
                            </button>

                            <Link href={`/${locale}`} onClick={closeMenu} className="absolute left-1/2 -translate-x-1/2">
                                <div className="relative h-8 w-[110px]">
                                    <Image
                                        src="/assets/logos/Velion-03.svg"
                                        alt="Velion"
                                        fill
                                        className="object-contain brightness-0 invert"
                                        unoptimized
                                    />
                                </div>
                            </Link>

                            <Link href={`/${locale}/auth/register`} onClick={closeMenu}>
                                <div className="h-9 px-4 rounded-xl bg-[#ff5500] flex items-center">
                                    <span className="text-[14px] font-medium text-white">{t("join")}</span>
                                </div>
                            </Link>
                        </div>

                        {/* Content */}
                        <motion.div
                            className="px-5 pb-2 flex flex-col gap-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.1 } }}
                            transition={{ delay: 0.2, duration: 0.3 }}
                        >
                            {/* Páginas — card */}
                            <div
                                className="rounded-2xl overflow-hidden"
                                style={{
                                    background: "rgba(255,255,255,0.04)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                }}
                            >
                                <div className="px-5 pt-3 pb-2">
                                    <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30">
                                        {t("pagesLabel")}
                                    </span>
                                </div>
                                {mainLinkKeys.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={`/${locale}${link.href}`}
                                        onClick={closeMenu}
                                        className="flex items-center justify-between px-5 py-[8px] border-t border-white/[0.06] group active:bg-white/[0.03]"
                                    >
                                        <span className="text-[1.15rem] font-title font-medium tracking-[-0.02em] text-white/80 group-hover:text-white transition-colors duration-200 leading-tight">
                                            {t(`mainLinks.${link.key}`)}
                                        </span>
                                        <ArrowUpRight
                                            size={18}
                                            className="text-white/20 group-hover:text-white/60 transition-colors duration-200 flex-shrink-0"
                                        />
                                    </Link>
                                ))}
                            </div>

                            {/* Explorar */}
                            <div className="flex flex-col border-t border-white/[0.06]">
                                {exploreLinkKeys.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={`/${locale}${link.href}`}
                                        onClick={closeMenu}
                                        className="flex items-center justify-between py-[8px] border-b border-white/[0.06] group active:opacity-70"
                                    >
                                        <span className="text-[1.15rem] font-title font-medium tracking-[-0.02em] text-white/38 group-hover:text-white/65 transition-colors duration-200 leading-tight">
                                            {t(`exploreLinks.${link.key}`)}
                                        </span>
                                        <ArrowUpRight
                                            size={16}
                                            className="text-white/15 group-hover:text-white/40 transition-colors duration-200 flex-shrink-0"
                                        />
                                    </Link>
                                ))}
                            </div>

                            {/* Social + Language + Theme */}
                            <div className="flex items-center justify-between">
                                <div className="flex gap-4">
                                    {socialLinks.map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            aria-label={s.label}
                                            className="text-white/30 hover:text-white/70 transition-colors duration-200"
                                        >
                                            {s.icon}
                                        </a>
                                    ))}
                                </div>
                                <div className="flex items-center gap-3">
                                    <ThemeToggle />
                                    <LanguageSwitcher />
                                </div>
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-col gap-2 pt-1 pb-2" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                                <Link href={`/${locale}/auth/login`} onClick={closeMenu} className="block">
                                    <div
                                        className="w-full h-11 rounded-xl flex items-center justify-center text-white text-[14px] font-medium transition-colors duration-200 active:opacity-80"
                                        style={{
                                            background: "rgba(255,255,255,0.07)",
                                            border: "1px solid rgba(255,255,255,0.10)",
                                        }}
                                    >
                                        {t("login")}
                                    </div>
                                </Link>
                                <Link href={`/${locale}/auth/register`} onClick={closeMenu} className="block">
                                    <div className="w-full h-11 rounded-xl bg-[#ff5500] hover:bg-[#e04800] active:bg-[#cc4300] transition-colors duration-200 flex items-center justify-center text-white text-[14px] font-medium">
                                        {t("join")}
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Desktop panel — hidden on mobile via CSS ── */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: showContent ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[44] bg-black/50 hidden sm:block"
                        onClick={closeMenu}
                    />

                    {/* Expanding pill panel */}
                    <div
                        ref={panelRef}
                        className="fixed z-[45] inset-x-0 mx-auto overflow-hidden hidden sm:block backdrop-blur-2xl bg-white/[0.06] border border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                        style={{
                            top: 20,
                            width: Math.min(
                                typeof window !== "undefined"
                                    ? window.innerWidth * 0.55
                                    : 600,
                                600
                            ),
                            height: PILL_H,
                            borderRadius: 16,
                        }}
                    >
                        {/* Content — shown after animation completes */}
                        <AnimatePresence>
                            {showContent && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                                    transition={{ duration: 0.2 }}
                                    className="h-full px-10 pb-8 grid grid-cols-3 gap-4 overflow-y-auto"
                                    style={{ paddingTop: PILL_H + 24 }}
                                >
                                    {/* Col 1: Páginas */}
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30 mb-5">
                                            {t("pagesLabel")}
                                        </span>
                                        <nav className="flex flex-col">
                                            {mainLinkKeys.map((link, i) => (
                                                <motion.div
                                                    key={link.href}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.055, duration: 0.45, ease: EASE }}
                                                >
                                                    <Link
                                                        href={`/${locale}${link.href}`}
                                                        onClick={closeMenu}
                                                        className="group flex items-center justify-between py-4 border-b border-white/[0.07] last:border-0 hover:pl-1.5 transition-all duration-200"
                                                    >
                                                        <span className="text-[2.2rem] font-title font-medium tracking-[-0.03em] text-white/70 group-hover:text-white transition-colors duration-200 leading-tight">
                                                            {t(`mainLinks.${link.key}`)}
                                                        </span>
                                                        <ArrowUpRight size={18} className="text-white/20 group-hover:text-white/60 transition-colors duration-200 flex-shrink-0" />
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </nav>
                                    </div>

                                    {/* Col 2: Explorar + Social + Language */}
                                    <div className="flex flex-col justify-between">
                                        <div>
                                            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30 mb-5 block">
                                                {t("exploreLabel")}
                                            </span>
                                            <nav className="flex flex-col">
                                                {exploreLinkKeys.map((link, i) => (
                                                    <motion.div
                                                        key={link.href}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.08 + i * 0.055, duration: 0.45, ease: EASE }}
                                                    >
                                                        <Link
                                                            href={`/${locale}${link.href}`}
                                                            onClick={closeMenu}
                                                            className="group flex items-center justify-between py-4 border-b border-white/[0.07] last:border-0 hover:pl-1.5 transition-all duration-200"
                                                        >
                                                            <span className="text-[2.2rem] font-title font-medium tracking-[-0.03em] text-white/70 group-hover:text-white transition-colors duration-200 leading-tight">
                                                                {t(`exploreLinks.${link.key}`)}
                                                            </span>
                                                            <ArrowUpRight size={18} className="text-white/20 group-hover:text-white/60 transition-colors duration-200 flex-shrink-0" />
                                                        </Link>
                                                    </motion.div>
                                                ))}
                                            </nav>
                                        </div>

                                        {/* Social + Language + Theme */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.28, duration: 0.3 }}
                                            className="flex flex-col gap-5"
                                        >
                                            <div className="flex gap-4">
                                                {socialLinks.map((s) => (
                                                    <a
                                                        key={s.label}
                                                        href={s.href}
                                                        aria-label={s.label}
                                                        className="text-white/40 hover:text-white transition-colors duration-200"
                                                    >
                                                        {s.icon}
                                                    </a>
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <ThemeToggle />
                                                <LanguageSwitcher />
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Col 3: Featured card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.12, duration: 0.5, ease: EASE }}
                                        className="rounded-2xl p-9 flex flex-col justify-between overflow-hidden relative"
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                        }}
                                    >
                                        <div
                                            className="absolute top-0 right-0 w-52 h-52 pointer-events-none"
                                            style={{
                                                background: "radial-gradient(circle at top right, rgba(255,85,0,0.12) 0%, transparent 65%)",
                                            }}
                                        />
                                        <div>
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 mb-5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
                                                    {t("availableNow")}
                                                </span>
                                            </div>
                                            <h3 className="font-title font-medium text-[2.4rem] leading-[1.05] tracking-[-0.04em] text-white mb-3">
                                                {t("ctaTitle")}{" "}
                                                <span className="font-serif italic font-normal text-white/60">
                                                    {t("ctaAccent")}
                                                </span>
                                            </h3>
                                            <p className="text-white/30 text-sm leading-relaxed max-w-[220px]">
                                                {t("ctaSubtitle")}
                                            </p>
                                        </div>
                                        <Link href={`/${locale}/contacto`} onClick={closeMenu}>
                                            <motion.div
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="h-12 rounded-xl bg-white flex items-center justify-center text-black text-[14px] font-medium hover:bg-zinc-100 transition-colors duration-200 cursor-pointer"
                                            >
                                                {t("ctaButton")}
                                            </motion.div>
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </>
            )}
        </>
    )
}
