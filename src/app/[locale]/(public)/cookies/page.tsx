import { setRequestLocale } from "next-intl/server"
import { LegalPage } from "@/components/site/legal-page"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    const { legal } = getSite(locale)
    return { ...pageMetadata({ locale, path: "/cookies", title: `${legal.cookies} | Velion`, description: legal.cookies }), robots: { index: false } }
}

export default async function Page({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    return <LegalPage copy={copy} title={copy.legal.cookies} />
}
