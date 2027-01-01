import Link from "next/link"
import { getLocale } from "next-intl/server"
import { PageIntro } from "@/components/site/page-intro"
import { getSite } from "@/lib/site/content"

export default async function NotFound() {
    const locale = await getLocale()
    const { notFound } = getSite(locale)
    return (
        <PageIntro title={notFound.title} intro={notFound.text} className="min-h-[70vh]">
            <div className="flex flex-wrap gap-3 pt-8">
                <Link href={`/${locale}`} className="btn btn-action">{notFound.home}</Link>
                <Link href={`/${locale}/proyectos`} className="btn btn-line">{notFound.projects}</Link>
            </div>
        </PageIntro>
    )
}
