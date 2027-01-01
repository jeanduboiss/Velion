import type { ReactNode } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface PageIntroProps {
    title: string
    intro?: string
    parent?: { label: string; href: string; navLabel: string }
    children?: ReactNode
    className?: string
}

/** Opening of every inner page. Clears the floating navbar. */
export function PageIntro({ title, intro, parent, children, className }: PageIntroProps) {
    return (
        <header className={cn("wrap pb-14 pt-36 lg:pb-20 lg:pt-44", className)}>
            {parent && (
                <nav aria-label={parent.navLabel} className="pb-4">
                    <Link href={parent.href} className="inline-flex min-h-11 items-center font-bold text-soft transition-colors duration-150 hover:text-ink">{parent.label}</Link>
                </nav>
            )}
            <h1 className="t-display max-w-[20ch]">{title}</h1>
            {intro && <p className="t-lead max-w-[58ch] pt-6">{intro}</p>}
            {children}
        </header>
    )
}
