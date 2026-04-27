"use client"

import { usePathname, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import * as React from "react"

export function LanguageSwitcher() {
    const pathname = usePathname()
    const router = useRouter()
    const currentLocale = pathname.split('/')[1] || 'es'

    const switchLanguage = (locale: string) => {
        if (locale === currentLocale) return
        const segments = pathname.split('/')
        segments[1] = locale
        const search = typeof window !== "undefined" ? window.location.search : ""
        const hash = typeof window !== "undefined" ? window.location.hash : ""
        router.push(segments.join('/') + search + hash)
    }

    return (
        <div className="flex items-center bg-white/[0.03] border border-white/10 rounded-full relative h-[38px] w-[116px] p-1.5 backdrop-blur-sm">
            {/* Indicador flotante minimalista */}
            <motion.div
                initial={false}
                animate={{
                    x: currentLocale === 'es' ? 0 : 52,
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                }}
                className="absolute left-1.5 top-1.5 bottom-1.5 w-[48px] bg-white rounded-full z-0 shadow-[0_0_15px_rgba(255,255,255,0.1)] flex items-center justify-center"
            >
                {/* Micro-borde naranja solo visible en el activo */}
                <div className="absolute inset-0 rounded-full border border-[#ff5500]/20" />
            </motion.div>

            {['es', 'en'].map((lang) => (
                <button
                    key={lang}
                    type="button"
                    data-testid={`language-switch-${lang}`}
                    aria-label={`Switch language to ${lang.toUpperCase()}`}
                    aria-pressed={currentLocale === lang}
                    onClick={() => switchLanguage(lang)}
                    className="relative flex-1 h-full flex items-center justify-center text-[11px] font-medium tracking-[0.1em] uppercase z-10 rounded-full"
                >
                    <motion.span
                        animate={{
                            color: currentLocale === lang ? "#000000" : "rgba(255,255,255,0.4)"
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        {lang}
                    </motion.span>
                </button>
            ))}
        </div>
    )
}
