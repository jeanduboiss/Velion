"use client"

import { usePathname } from "next/navigation"
import { GlobalBackground } from "./global-background"
import { LoadingScreen } from "@/components/loading-screen"

const APP_ROUTES = /^\/(es|en)\/(auth|dashboard|admin|profile)(\/|$)/

/** Intro and fixed background of the private area. The public site paints its own and needs no loading screen. */
export function AppChrome() {
    const pathname = usePathname()
    if (!APP_ROUTES.test(pathname ?? "")) return null
    return (
        <>
            <LoadingScreen />
            <GlobalBackground />
        </>
    )
}
