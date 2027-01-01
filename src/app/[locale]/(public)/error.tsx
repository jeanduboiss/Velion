"use client"

import { useEffect } from "react"
import { useLocale } from "next-intl"
import { PageIntro } from "@/components/site/page-intro"

const TEXT = {
    es: { title: "Algo falló al cargar esta página", text: "Vuelve a intentarlo. Si sigue igual, escríbenos a hola@velion.dev.", retry: "Intentar de nuevo" },
    en: { title: "Something failed while loading this page", text: "Try again. If it keeps happening, write to hola@velion.dev.", retry: "Try again" },
}

/** Keeps its copy inline so it still renders when the content layer is what failed. */
export default function PublicError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    const copy = TEXT[useLocale() === "en" ? "en" : "es"]
    useEffect(() => { console.error(error) }, [error])
    return (
        <PageIntro title={copy.title} intro={copy.text} className="min-h-[70vh]">
            <button type="button" onClick={reset} className="btn btn-action mt-8">{copy.retry}</button>
        </PageIntro>
    )
}
