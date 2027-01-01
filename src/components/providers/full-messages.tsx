import type { ReactNode } from "react"
import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"

/** Gives client components of the private area every translation namespace. */
export async function FullMessages({ children }: { children: ReactNode }) {
    return <NextIntlClientProvider messages={await getMessages()}>{children}</NextIntlClientProvider>
}
