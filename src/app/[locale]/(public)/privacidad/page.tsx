import { setRequestLocale } from "next-intl/server"
import { LegalPage } from "@/components/site/legal-page"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    const { legal } = getSite(locale)
    return { ...pageMetadata({ locale, path: "/privacidad", title: `${legal.privacy} | Velion`, description: legal.privacy }), robots: { index: false } }
}

export default async function Page({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    return <LegalPage copy={copy} title={copy.legal.privacy} />
}
