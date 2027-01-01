import type { Metadata } from "next";
import { Raleway, Unbounded } from "next/font/google";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { AppChrome } from "@/components/layout/app-chrome";
import { Toaster } from "@/components/ui/sonner";
import { getSiteConfig } from "@/lib/actions/config";
import { ClarityScript } from "@/components/clarity-script";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "../globals.css";
import "../site.css";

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
  const { locale } = await params;
  setRequestLocale(locale);
  const [allMessages, config] = await Promise.all([getMessages(), getSiteConfig()]);
  // The public site renders its copy on the server. Private layouts add the full dictionary.
  const messages = { errors: allMessages.errors, Auth: allMessages.Auth };

  const cssVars = `:root { --color-primary: ${config.primary_color}; --color-secondary: ${config.secondary_color}; --color-accent: ${config.accent_color}; }`;

  return (
    <html
      lang={locale}
      className={`${raleway.variable} ${unbounded.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: cssVars }} />
        {/* Remembers a tap on the menu made before the page is interactive; the navbar opens it on mount. */}
        <script dangerouslySetInnerHTML={{ __html: `addEventListener("click",function(e){if(!window.__navReady&&e.target.closest&&e.target.closest("[data-testid=site-menu-button]"))window.__navTap=!window.__navTap},true)` }} />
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
                <AppChrome />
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
