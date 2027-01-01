import type { SiteCopy } from "@/lib/site/content"
import { PageIntro } from "./page-intro"

export function LegalPage({ copy, title }: { copy: SiteCopy; title: string }) {
    return (
        <PageIntro title={title} className="min-h-[70vh]">
            <p className="t-lead max-w-[58ch] pt-6">{copy.legal.pending} <a href={`mailto:${copy.contact.email}`} className="font-bold text-ink underline underline-offset-4">{copy.contact.email}</a>.</p>
        </PageIntro>
    )
}
