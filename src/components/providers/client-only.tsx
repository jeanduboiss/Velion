"use client"

import { useState, useEffect } from "react"

/**
 * Renderiza los hijos solo después del montaje en el cliente.
 * Evita errores "useContext of null" durante la hidratación con next-intl / next-themes.
 */
export function ClientOnly({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <div className="min-h-screen bg-background antialiased" aria-hidden>
                <div className="h-14 w-full shrink-0 bg-background" />
                <div className="flex flex-1 flex-col items-center justify-center py-24">
                    <div className="h-8 w-48 animate-pulse rounded bg-white/10" />
                </div>
            </div>
        )
    }

    return <>{children}</>
}
