"use client"

import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function LanguageSwitcher({ lightBg = false }: { lightBg?: boolean }) {
    const pathname = usePathname()
    const router = useRouter()

    const currentLocale = pathname.split('/')[1] || 'es'

    const switchLanguage = (locale: string) => {
        const segments = pathname.split('/')
        segments[1] = locale
        router.push(segments.join('/'))
    }

    const wrapperClass = lightBg
        ? "flex items-center gap-1 bg-zinc-100 rounded-full p-1 border border-zinc-200"
        : "flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10"
    const inactiveClass = lightBg
        ? "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/60"
        : "text-white/60 hover:text-white hover:bg-white/5"

    return (
        <div className={wrapperClass}>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => switchLanguage('es')}
                className={`h-7 px-3 text-xs rounded-full transition-all ${currentLocale === 'es' ? 'bg-primary text-white font-bold' : inactiveClass}`}
            >
                ES
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => switchLanguage('en')}
                className={`h-7 px-3 text-xs rounded-full transition-all ${currentLocale === 'en' ? 'bg-brand-accent text-white font-bold' : inactiveClass}`}
            >
                EN
            </Button>
        </div>
    )
}
