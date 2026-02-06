"use client"

import dynamic from "next/dynamic"

const Navbar = dynamic(
    () => import("./navbar").then((m) => ({ default: m.Navbar })),
    { ssr: false, loading: () => <div className="h-16 w-full shrink-0" aria-hidden /> }
)

export function NavbarClient() {
    return <Navbar />
}
