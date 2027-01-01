import { setRequestLocale } from "next-intl/server"
import { ContactForm } from "@/components/sections/contact-form"
import { PageIntro } from "@/components/site/page-intro"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/contacto", ...getSite(locale).meta.contact })
}

export default async function ContactPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const copy = getSite(locale)
    const { contact } = copy
    return (
        <>
            <div><PageIntro title={contact.pageTitle} intro={contact.pageIntro} className="[&_.t-lead]:font-semibold [&_.t-lead]:text-ink" /></div>
            <div className="wrap grid gap-16 py-16 lg:grid-cols-[1.5fr_0.8fr] lg:gap-24 lg:py-24">
                <ContactForm copy={contact.form} topics={copy.services.items.map((item) => item.name)} />
                <aside className="flex flex-col gap-12">
                    <section>
                        <h2 className="t-item pb-3">{contact.directTitle}</h2>
                        <a href={`mailto:${contact.email}`} className="link text-lg">{contact.email}</a>
                        <p className="text-soft">{contact.place}</p>
                    </section>
                    <section>
                        <h2 className="t-item pb-3">{contact.nextTitle}</h2>
                        <ol className="list-decimal pl-5 marker:font-bold">{contact.next.map((line) => <li key={line} className="py-2 pl-2 text-soft">{line}</li>)}</ol>
                    </section>
                </aside>
            </div>
        </>
    )
}
