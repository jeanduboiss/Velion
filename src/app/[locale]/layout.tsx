import type { Metadata } from "next"
import { Outfit, Inter } from "next/font/google"
import { LenisProvider } from "@/components/providers/lenis-provider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations } from "next-intl/server"
import "../globals.css"

const outfit = Outfit({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-cygrotesk",
    display: "swap",
})

const inter = Inter({
    subsets: ["latin"],
    weight: ["200", "300", "400", "500"],
    variable: "--font-neue-haas",
    display: "swap",
})

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: "metadata" })

    return {
        title: t("title"),
        description: t("description"),
        icons: {
            icon: "/favicon.svg",
        },
    }
}

import { GlobalBackground } from "@/components/layout/global-background"
import { SmoothCursorWrapper } from "@/components/ui/smooth-cursor-wrapper"

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}) {
    const [{ locale }, messages] = await Promise.all([
        params,
        getMessages().then((m) => m ?? {}),
    ])

    return (
        <html lang={locale} className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
            <body className="antialiased bg-background text-foreground overflow-x-clip" suppressHydrationWarning>
                <NextIntlClientProvider messages={messages}>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="dark"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <LenisProvider>
                            <GlobalBackground />
                            <SmoothCursorWrapper />
                            {children}
                        </LenisProvider>
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
