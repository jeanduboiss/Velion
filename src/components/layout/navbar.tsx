"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { cn } from "@/lib/utils"
import { useScrollLock } from "@/hooks/use-scroll-lock"
import { useInertSiblings } from "@/hooks/use-inert-siblings"
import { BrandMark } from "@/components/site/brand-mark"
import { SiteControls, type ControlLabels } from "./site-controls"

const MENU_INERT_TARGETS = ["main", "footer", "[data-skip-link]"]

export interface NavbarProps {
    locale: string
    links: { label: string; href: string }[]
    controls: ControlLabels
    labels: Record<
        "menu" | "openMenu" | "closeMenu" | "join" | "pagesLabel" | "availableNow" | "ctaTitle" | "ctaAccent" | "ctaSubtitle" | "ctaButton",
        string
    >
}

const EASE = [0.16, 1, 0.3, 1] as const
const PILL_H = 56

function HamburgerIcon({ open }: { open: boolean }) {
    return (
        <div className="flex flex-col justify-center gap-[7px] w-6 h-5">
            <motion.span
                animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block h-[2px] w-full bg-ink rounded-full origin-center"
            />
            <motion.span
                animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block h-[2px] w-full bg-ink rounded-full origin-center"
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
                "group flex items-center justify-between py-4 transition-colors",
                showBorder && "border-b border-ink/[0.07]"
            )}
        >
            <span className="relative inline-block overflow-hidden text-[30px] sm:text-[36px] md:text-[42px] font-title font-medium tracking-[-0.03em] leading-[1.2]">
                <span className="block text-ink/75 group-hover:-translate-y-full transition-transform duration-500 ease-out">
                    {label}
                </span>
                <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out nav-accent">
                    {label}
                </span>
            </span>
            <ArrowUpRight size={20} className="text-ink/20 group-hover:text-accented transition-colors flex-shrink-0 ml-4" />
        </Link>
    )
}

declare global {
    interface Window {
        __navReady?: boolean
        __navTap?: boolean
    }
}

export function Navbar({ locale, links, controls, labels }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [showContent, setShowContent] = useState(false)
    const panelRef = useRef<HTMLDivElement>(null)
    const timeline = useRef<gsap.core.Timeline | null>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)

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
        timeline.current?.kill()
        setIsOpen(true)

        const el = panelRef.current
        if (!el) return

        const isMobile = window.innerWidth < 640
        const targetW = isMobile ? window.innerWidth - 32 : Math.min(window.innerWidth - 80, 1600)
        const targetH = isMobile ? window.innerHeight - 32 : Math.round(window.innerHeight * 0.82)

        const tl = gsap.timeline({
            defaults: { overwrite: "auto" },
        })

        timeline.current = tl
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
        // Links answer while the panel is still growing, instead of after it stops.
        .call(() => setShowContent(true), undefined, 0.3)
    }, [])

    useEffect(() => {
        if (window.__navReady) return
        window.__navReady = true
        if (window.__navTap) openMenu()
    }, [openMenu])

    const closeMenu = useCallback(() => {
        timeline.current?.kill()
        setShowContent(false)

        const el = panelRef.current
        if (!el) return

        const isMobile = window.innerWidth < 640
        const initW = isMobile ? window.innerWidth * 0.92 : 600

        const tl = gsap.timeline({
            defaults: { overwrite: "auto" },
            onComplete: () => {
                setIsOpen(false)
            }
        })

        timeline.current = tl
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

    useEffect(() => {
        if (!isOpen) return
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return
            closeMenu()
            buttonRef.current?.focus()
        }
        // The open panel has fixed pixels from GSAP, so a resize or rotation closes it.
        const startWidth = window.innerWidth
        const onResize = () => { if (window.innerWidth !== startWidth) closeMenu() }
        window.addEventListener("keydown", onKey)
        window.addEventListener("resize", onResize)
        return () => {
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("resize", onResize)
        }
    }, [isOpen, closeMenu])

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
                            ? "nav-glass-open shadow-[0_32px_64px_rgba(0,0,0,0.5)] border border-ink/10"
                            : "nav-glass border border-ink/[0.1] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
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
                                ref={buttonRef}
                                type="button"
                                data-testid="site-menu-button"
                                aria-label={isOpen ? labels.closeMenu : labels.openMenu}
                                aria-expanded={isOpen}
                                aria-controls="site-navigation-menu"
                                aria-haspopup="dialog"
                                onClick={isOpen ? closeMenu : openMenu}
                                className="flex items-center gap-3 group"
                            >
                                <HamburgerIcon open={isOpen} />
                                <span className="text-[15px] font-medium tracking-[0.04em] text-ink/80 group-hover:text-ink transition-colors">
                                    {labels.menu}
                                </span>
                            </button>
                        </div>

                        {/* Center: Logo */}
                        <Link href={`/${locale}`} aria-label="Velion" className="absolute left-1/2 -translate-x-1/2 z-10">
                            <div className="relative h-8 w-8 md:h-9 md:w-9 hover:opacity-70 transition-opacity">
                                <BrandMark className="h-full w-full" />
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
                                        rest:  { scale: 1,    boxShadow: "0 0 0px 0px rgb(var(--action) / 0)" },
                                        hover: { scale: 1.03, boxShadow: "0 8px 28px 0px rgb(var(--action) / 0.45)" },
                                        tap:   { scale: 0.97 },
                                    }}
                                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                                    className="group/btn relative h-9 px-5 rounded-xl flex items-center gap-2 bg-action overflow-hidden cursor-pointer"
                                >
                                    <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                                    <span className="relative z-10 text-[15px] font-medium tracking-[0.04em] text-white">{labels.join}</span>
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
                                aria-label={labels.menu}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.25 }}
                                className="flex-1 flex flex-col px-6 sm:px-14 pb-8 overflow-y-auto min-h-0"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_0.4fr] gap-8 sm:gap-12 pt-10 flex-1">

                                    {/* Left Area: Links in 4-2 Distribution */}
                                    <div className="flex flex-col flex-1">
                                        <p className="text-[11px] font-medium tracking-[0.12em] text-soft uppercase mb-8 select-none">
                                            {labels.pagesLabel}
                                        </p>
                                        <div className="flex flex-col md:flex-row gap-x-20">
                                            {/* Col 1: 4 links */}
                                            <nav className="flex flex-col flex-1">
                                                {links.slice(0, 3).map((link) => (
                                                    <NavLinkRow
                                                        key={link.href}
                                                        href={link.href}
                                                        label={link.label}
                                                        onClose={closeMenu}
                                                        showBorder
                                                    />
                                                ))}
                                            </nav>
                                            
                                            {/* Col 2: 2 links */}
                                            <nav className="flex flex-col flex-1">
                                                {links.slice(3).map((link, index) => (
                                                    <NavLinkRow
                                                        key={link.href}
                                                        href={link.href}
                                                        label={link.label}
                                                        onClose={closeMenu}
                                                        showBorder={index !== 2}
                                                    />
                                                ))}
                                            </nav>
                                        </div>
                                    </div>

                                    {/* Right Col: CTA (The 'Anterior' Design) */}
                                    <div className="hidden sm:flex flex-col pl-10 border-l border-ink/[0.07]">
                                        <div className="flex items-center gap-2 mb-6">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-spark opacity-75" />
                                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-spark" />
                                            </span>
                                            <span className="text-[11px] font-medium tracking-[0.1em] text-soft uppercase">
                                                {labels.availableNow}
                                            </span>
                                        </div>

                                        <h3
                                            className="font-title text-ink tracking-[0.01em] leading-[0.9]"
                                            style={{ fontSize: "clamp(32px, 3.1vw, 44px)" }}
                                        >
                                            {labels.ctaTitle}
                                        </h3>
                                        <h3
                                            className="font-title text-accented tracking-[0.01em] leading-[0.9] mb-5"
                                            style={{ fontSize: "clamp(32px, 3.1vw, 44px)" }}
                                        >
                                            {labels.ctaAccent}
                                        </h3>

                                        <div className="w-8 h-px bg-ink/10 mb-5" />

                                        <p className="font-sans text-soft text-[13px] leading-relaxed mb-8 max-w-[22ch]">
                                            {labels.ctaSubtitle}
                                        </p>

                                        <Link href={`/${locale}/contacto`} onClick={closeMenu}>
                                            <motion.div
                                                initial="rest"
                                                whileHover="hover"
                                                whileTap="tap"
                                                variants={{
                                                    rest:  { scale: 1,    boxShadow: "0 0 0px 0px rgb(var(--action) / 0)" },
                                                    hover: { scale: 1.03, boxShadow: "0 8px 28px 0px rgb(var(--action) / 0.45)" },
                                                    tap:   { scale: 0.97 },
                                                }}
                                                transition={{ type: "spring", stiffness: 380, damping: 22 }}
                                                className="group/btn relative h-12 w-full rounded-xl flex items-center justify-center gap-2.5 bg-action overflow-hidden cursor-pointer"
                                            >
                                                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                                                <span className="relative z-10 font-title uppercase tracking-widest text-[11px] font-bold text-white">
                                                    {labels.ctaButton}
                                                </span>
                                                <ArrowUpRight className="relative z-10 w-4 h-4 text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                                            </motion.div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Bottom footer: lang + theme */}
                                <div className="flex items-center justify-end pt-6 mt-auto border-t border-ink/[0.06]">
                                    <div className="flex items-center gap-3">
                                        <SiteControls locale={locale} labels={controls} />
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
