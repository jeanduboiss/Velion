'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

import { LanguageSwitcher } from '@/components/layout/language-switcher'
import { FooterNewsletter } from '@/components/layout/footer-newsletter'


function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-poppins text-[9px] tracking-[0.45em] uppercase text-white/30 mb-3">
      {children}
    </p>
  )
}

function NavCol({ links }: { links: { label: string; href: string }[] }) {
  return (
    <nav className="flex flex-col gap-2">
      {links.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          className="text-[14px] font-medium text-white/40 hover:text-white transition-colors duration-200 w-fit"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

export function Footer() {
  const tf = useTranslations('home.footer')
  const tn = useTranslations('home.navbar')
  const locale = useLocale()

  const companyLinks = [
    { label: tn('mainLinks.about'),    href: `/${locale}/nosotros`  },
    { label: tn('mainLinks.services'), href: `/${locale}/servicios` },
    { label: tn('mainLinks.projects'), href: `/${locale}/proyectos` },
    { label: tn('mainLinks.process'),  href: `/${locale}/proceso`   },
    { label: tn('mainLinks.blog'),     href: `/${locale}/blog`      },
  ]

  const resourcesLinks = [
    { label: tn('mainLinks.blog'),       href: `/${locale}/blog`     },
    { label: tn('exploreLinks.contact'), href: `/${locale}/contacto` },
  ]

  const legalLinks = [
    { label: tf('legal.privacy'), href: `/${locale}/privacidad` },
    { label: tf('legal.terms'),   href: `/${locale}/terminos`   },
    { label: tf('legal.cookies'), href: `/${locale}/cookies`    },
  ]

  return (
    <>
      <div className="pointer-events-none h-32 md:h-48 w-full bg-gradient-to-b from-transparent to-black/60 -mb-px relative z-10" />
      <footer className="relative z-10 w-full text-white border-t border-white/[0.07]">

      {/* ── 4-col main grid ──────────────────────────────────────── */}
      <div className="px-6 md:px-10 lg:px-14 py-12 md:py-16 grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10 md:gap-12 lg:gap-16 items-start">

        {/* Col 1 — Brand hub */}
        <div className="flex flex-col gap-5">
          <Image
            src="/assets/logos/Velion-02.svg"
            alt="Velion Studio"
            width={400}
            height={138}
            className="w-full h-auto opacity-90"
            unoptimized
          />
          <div className="h-px bg-white/[0.08]" />
          <div className="flex flex-col gap-2">
            <ColHeading>{tf('newsletter.title')}</ColHeading>
            <FooterNewsletter />
          </div>
          <div className="flex items-center gap-3 pt-1">
            <span className="text-[12px] text-white/30">{tf('location')}</span>
            <span className="text-white/15 select-none">·</span>
            <LanguageSwitcher />
          </div>
        </div>

        {/* Col 2 — Empresa */}
        <div className="flex flex-col gap-1">
          <ColHeading>{tf('columns.company')}</ColHeading>
          <NavCol links={companyLinks} />
        </div>

        {/* Col 3 — Recursos */}
        <div className="flex flex-col gap-1">
          <ColHeading>{tf('columns.resources')}</ColHeading>
          <NavCol links={resourcesLinks} />
        </div>

        {/* Col 4 — Legal + copyright */}
        <div className="self-stretch flex flex-col gap-1">
          <ColHeading>{tf('columns.legal')}</ColHeading>
          <NavCol links={legalLinks} />
          <p
            suppressHydrationWarning
            className="text-[11px] font-medium tracking-[0.04em] text-white/40 mt-auto pt-8 whitespace-nowrap -ml-16"
          >
            © {new Date().getFullYear()} Velion Studio, Todos los derechos reservados.
          </p>
        </div>
      </div>

    </footer>
    </>
  )
}
