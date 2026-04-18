import { NavbarClient } from "@/components/layout/navbar-client"

export default function ContactoLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="relative h-screen overflow-hidden bg-transparent text-foreground flex flex-col">
            <NavbarClient />
            <main className="flex-1 w-full flex flex-col min-h-0 overflow-y-auto">
                {children}
            </main>
        </div>
    )
}
