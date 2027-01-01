import type { Metadata } from "next"
import { LOCALES, toLocale } from "./content"

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://velion-agency.vercel.app"

interface PageMeta {
    locale: string
    path: string
    title: string
    description: string
    image?: string
}

export function pageMetadata({ locale, path, title, description, image }: PageMeta): Metadata {
    const current = toLocale(locale)
    const og = image ?? `/site/og/home-${current}.jpg`
    return {
        metadataBase: new URL(SITE_URL),
        title,
        description,
        alternates: {
            canonical: `/${current}${path}`,
            languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}${path}`])),
        },
        openGraph: {
            title,
            description,
            url: `/${current}${path}`,
            siteName: "Velion",
            locale: current === "es" ? "es_PE" : "en_US",
            type: "website",
            images: [{ url: og, width: 1200, height: 630 }],
        },
        twitter: { card: "summary_large_image", title, description, images: [og] },
    }
}
