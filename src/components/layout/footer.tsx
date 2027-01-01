import Link from "next/link"
import { getSite } from "@/lib/site/content"
import { BrandMark } from "@/components/site/brand-mark"
import { SiteControls } from "./site-controls"

export function Footer({ locale }: { locale: string }) {
    const copy = getSite(locale)
    const base = `/${locale}`

    const columns = [
        {
            title: copy.footer.services,
            href: `${base}/servicios`,
            links: copy.services.items.map((item) => ({ label: item.name, href: `${base}/servicios/${item.slug}` })),
        },
        {
            title: copy.footer.explore,
            links: [
                { label: copy.nav.projects, href: `${base}/proyectos` },
                { label: copy.nav.demos, href: `${base}/demos` },
                { label: copy.nav.about, href: `${base}/nosotros` },
                { label: copy.nav.process, href: `${base}/proceso` },
                { label: copy.nav.blog, href: `${base}/blog` },
            ],
        },
        {
            title: copy.footer.legal,
            links: [
                { label: copy.footer.privacy, href: `${base}/privacidad` },
                { label: copy.footer.terms, href: `${base}/terminos` },
                { label: copy.footer.cookies, href: `${base}/cookies` },
            ],
        },
    ]

    return (
        <footer className="overflow-hidden border-t border-ink/12">
            <div className="wrap grid gap-12 pb-12 pt-16 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
                <div className="flex flex-col items-start gap-6">
                    <div className="flex items-center gap-4">
                        <BrandMark className="h-12 w-14" />
                        <p className="max-w-[18ch] text-lg font-bold leading-snug">{copy.footer.line}</p>
                    </div>
                    <div>
                        <a href={`mailto:${copy.contact.email}`} className="link">{copy.contact.email}</a>
                        <p className="text-soft">{copy.contact.place}</p>
                    </div>
                    <SiteControls locale={locale} labels={copy.ui} />
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
                    {columns.map((column) => (
                        <nav key={column.title} aria-label={column.title}>
                            {column.href
                                ? <Link href={column.href} className="mb-2 inline-block font-bold underline-offset-4 hover:underline">{column.title}</Link>
                                : <p className="pb-2 font-bold">{column.title}</p>}
                            <ul>
                                {column.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="inline-flex min-h-11 items-center text-soft transition-colors duration-150 hover:text-ink">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
            </div>
            <p className="wrap pb-6 text-sm text-soft">© {new Date().getFullYear()} {copy.footer.rights}</p>
        </footer>
    )
}
