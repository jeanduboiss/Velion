"use client"

import dynamic from "next/dynamic"

const Navbar = dynamic(
    () => import("./navbar").then((m) => ({ default: m.Navbar })),
    { ssr: false, loading: () => null }
)

export function NavbarClient() {
    return <Navbar />
}
