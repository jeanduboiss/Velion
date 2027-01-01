"use client"

import { useEffect, useState, type MouseEvent } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ControlLabels {
    themeToLight: string
    themeToDark: string
    light: string
    dark: string
    language: string
}

/** Language and theme selectors, shared by the menu panel and the footer. */
export function SiteControls({ locale, labels }: { locale: string; labels: ControlLabels }) {
    const pathname = usePathname()
    const router = useRouter()
    const { resolvedTheme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    const switchTo = (next: string) => {
        if (next === locale) return
        const segments = pathname.split("/")
        segments[1] = next
        router.push(segments.join("/") + window.location.search + window.location.hash)
    }

    /** The new theme opens from the button that asked for it. */
    const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
        const next = isDark ? "light" : "dark"
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!("startViewTransition" in document) || still) { setTheme(next); return }
        const box = event.currentTarget.getBoundingClientRect()
        const x = box.left + box.width / 2
        const y = box.top + box.height / 2
        const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
        const root = document.documentElement
        root.classList.add("theme-wipe")
        const transition = document.startViewTransition(async () => {
            setTheme(next)
            await new Promise((resolve) => setTimeout(resolve, 60))
        })
        transition.ready
            .then(() => root.animate(
                { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
                { duration: 700, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" }
            ))
            .catch(() => {})
        transition.finished.finally(() => root.classList.remove("theme-wipe"))
    }

    return (
        <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label={labels.language} className="flex rounded-full border border-ink/20 p-1">
                {(["es", "en"] as const).map((lang) => (
                    <button
                        key={lang}
                        type="button"
                        lang={lang}
                        data-testid={`language-switch-${lang}`}
                        aria-label={lang === "es" ? "Español" : "English"}
                        aria-pressed={locale === lang}
                        onClick={() => switchTo(lang)}
                        className={cn(
                            "h-9 min-w-11 rounded-full px-3 text-sm font-bold transition-colors duration-150",
                            locale === lang ? "bg-ink text-paper" : "text-soft hover:text-ink"
                        )}
                    >
                        {lang.toUpperCase()}
                    </button>
                ))}
            </div>
            <button
                type="button"
                data-testid="theme-toggle"
                aria-label={isDark ? labels.themeToLight : labels.themeToDark}
                onClick={toggleTheme}
                className="flex h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-bold text-ink transition-colors duration-150 hover:border-ink"
            >
                {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                {isDark ? labels.light : labels.dark}
            </button>
        </div>
    )
}
