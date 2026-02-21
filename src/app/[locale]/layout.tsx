import type { Metadata } from "next"
import { LenisProvider } from "@/components/providers/lenis-provider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"
import "../globals.css"

export const metadata: Metadata = {
    title: "Velion | Digital Agency",
    description: "Velion is a digital agency that specializes in creating premium digital experiences.",
    icons: {
        icon: '/icon.svg',
    },
}

import { GlobalBackground } from "@/components/layout/global-background"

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
        <html lang={locale} suppressHydrationWarning>
            <body className="antialiased bg-background text-foreground" suppressHydrationWarning>
                <NextIntlClientProvider messages={messages}>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="dark"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <LenisProvider>
                            <GlobalBackground />
                            {children}
                        </LenisProvider>
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
