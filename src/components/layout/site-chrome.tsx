import type { ReactNode } from "react"
import { getSite } from "@/lib/site/content"
import { LiveGradient } from "@/components/site/live/live-gradient"
import { SceneDepth } from "@/components/site/live/scene-depth"
import { Navbar } from "./navbar"
import { Footer } from "./footer"

/** Shared frame of every public page: skip link, floating navbar, main and footer. */
export function SiteChrome({ locale, children }: { locale: string; children: ReactNode }) {
    const copy = getSite(locale)
    const base = `/${locale}`

    return (
        <div className="site relative isolate flex min-h-screen flex-col text-ink">
            <div aria-hidden="true" className="site-ground"><div className="site-veil" /><LiveGradient /></div>
            <SceneDepth />
            <a
                href="#contenido"
                data-skip-link
                className="btn btn-action fixed left-4 top-4 z-[120] -translate-y-24 focus:translate-y-0"
            >
                {copy.ui.skip}
            </a>
            <Navbar
                locale={locale}
                labels={{ ...copy.navbar, menu: copy.ui.menu, openMenu: copy.ui.openMenu, closeMenu: copy.ui.closeMenu }}
                controls={copy.ui}
                links={[
                    { label: copy.nav.home, href: base },
                    { label: copy.nav.about, href: `${base}/nosotros` },
                    { label: copy.nav.services, href: `${base}/servicios` },
                    { label: copy.nav.projects, href: `${base}/proyectos` },
                    { label: copy.nav.demos, href: `${base}/demos` },
                    { label: copy.nav.blog, href: `${base}/blog` },
                ]}
            />
            <main id="contenido" tabIndex={-1} className="flex w-full flex-1 flex-col outline-none">
                {children}
            </main>
            <Footer locale={locale} />
        </div>
    )
}
