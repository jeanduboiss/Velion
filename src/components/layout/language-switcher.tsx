"use client"

import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function LanguageSwitcher() {
    const pathname = usePathname()
    const router = useRouter()

    const currentLocale = pathname.split('/')[1] || 'es'

    const switchLanguage = (locale: string) => {
        const segments = pathname.split('/')
        segments[1] = locale
        router.push(segments.join('/'))
    }

    return (
        <div className="flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => switchLanguage('es')}
                className={`h-7 px-3 text-xs rounded-full transition-all ${currentLocale === 'es'
                        ? 'bg-[#c2210f] text-white font-bold'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
            >
                ES
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => switchLanguage('en')}
                className={`h-7 px-3 text-xs rounded-full transition-all ${currentLocale === 'en'
                        ? 'bg-[#e87121] text-white font-bold'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
            >
                EN
            </Button>
        </div>
    )
}
