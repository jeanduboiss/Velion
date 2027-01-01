import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function ArrowLink({ href, children, className }: { href: string; children: string; className?: string }) {
    return (
        <Link href={href} className={cn("link", className)}>
            {children}<ArrowRight size={16} aria-hidden="true" />
        </Link>
    )
}
