import type { Metadata } from "next";
import { Raleway, Unbounded } from "next/font/google";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { GlobalBackground } from "@/components/layout/global-background";
import { Toaster } from "@/components/ui/sonner";
import { getSiteConfig } from "@/lib/actions/config";
import { ClarityScript } from "@/components/clarity-script";
import { LoadingScreen } from "@/components/loading-screen";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "../globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-raleway",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    icons: {
      icon: "/favicon.svg",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const [{ locale }, messages, config] = await Promise.all([
    params,
    getMessages().then((m) => m ?? {}),
    getSiteConfig(),
  ]);

  const cssVars = `:root { --color-primary: ${config.primary_color}; --color-secondary: ${config.secondary_color}; --color-accent: ${config.accent_color}; }`;

  return (
    <html
      lang={locale}
      className={`${raleway.variable} ${unbounded.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      </head>
      <body
        className="antialiased bg-background text-foreground overflow-x-clip"
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <LenisProvider>
              <NuqsAdapter>
                <LoadingScreen />
                <GlobalBackground />
                {children}
              </NuqsAdapter>
            </LenisProvider>
            <Toaster />
            {config.clarity_project_id && (
              <ClarityScript projectId={config.clarity_project_id} />
            )}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
