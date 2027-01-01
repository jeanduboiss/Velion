import type { ReactNode } from "react"
import { setRequestLocale } from "next-intl/server"
import { SiteChrome } from "@/components/layout/site-chrome"
import { LOCALES } from "@/lib/site/content"

export function generateStaticParams() {
    return LOCALES.map((locale) => ({ locale }))
}

export default async function PublicLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
    const { locale } = await params
    setRequestLocale(locale)
    return <SiteChrome locale={locale}>{children}</SiteChrome>
}
