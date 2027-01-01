import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function NextLink({ label, name, href }: { label: string; name: string; href: string }) {
    return (
        <nav aria-label={label} className="border-t border-ink/12">
            <Link href={href} className="wrap group flex items-center justify-between gap-6 py-12 lg:py-16">
                <span>
                    <span className="block pb-2 text-soft">{label}</span>
                    <span className="t-section block transition-colors duration-150 group-hover:text-accented">{name}</span>
                </span>
                <ArrowRight aria-hidden="true" className="h-8 w-8 flex-none transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:translate-x-2" />
            </Link>
        </nav>
    )
}
