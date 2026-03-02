"use client"

import { useEffect } from "react"
import { useTranslations } from "next-intl"

interface ErrorProps {
    error: Error & { digest?: string }
    reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
    const t = useTranslations("errors")

    useEffect(() => {
        console.error("Route error:", error)
    }, [error])

    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
            <h2 className="font-title text-xl font-medium text-foreground">{t("somethingWrong")}</h2>
            <p className="max-w-md text-sm text-foreground/60">{error.message}</p>
            <button
                type="button"
                onClick={reset}
                className="rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background hover:bg-foreground/90 transition-colors"
            >
                {t("retry")}
            </button>
        </div>
    )
}
