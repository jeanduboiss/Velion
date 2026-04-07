'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

// ── Main nav links (mirrors navbar) ──────────────────────────────
const mainLinks = [
  { key: 'about',    href: '/nosotros'  },
  { key: 'services', href: '/servicios' },
  { key: 'projects', href: '/proyectos' },
  { key: 'process',  href: '/proceso'   },
] as const

const exploreLinks = [
  { key: 'portfolio', href: '/proyectos' },
  { key: 'blog',      href: '/blog'      },
  { key: 'contact',   href: '/contacto'  },
] as const

const socialLinks = [
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'X / Twitter',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.734-8.835L2.25 2.25H8.08l4.254 5.622L18.244 2.25z" />
      </svg>
    ),
  },
] as const

// ── Tech stack carousel icons ─────────────────────────────────────
const techIcons = [
  { src: '/assets/icons/nextdotjs.svg',   alt: 'Next.js'      },
  { src: '/assets/icons/react.svg',       alt: 'React'        },
  { src: '/assets/icons/typescript.svg',  alt: 'TypeScript'   },
  { src: '/assets/icons/tailwind-css.svg',alt: 'Tailwind CSS' },
  { src: '/assets/icons/postgresql.svg',  alt: 'PostgreSQL'   },
  { src: '/assets/icons/vercel.svg',      alt: 'Vercel'       },
  { src: '/assets/icons/stripe.svg',      alt: 'Stripe'       },
  { src: '/assets/icons/figma.svg',       alt: 'Figma'        },
  { src: '/assets/icons/docker.svg',      alt: 'Docker'       },
  { src: '/assets/icons/github.svg',      alt: 'GitHub'       },
  { src: '/assets/icons/aws.svg',         alt: 'AWS'          },
  { src: '/assets/icons/notion.svg',      alt: 'Notion'       },
  { src: '/assets/icons/shopify.svg',     alt: 'Shopify'      },
  { src: '/assets/icons/openai.svg',      alt: 'OpenAI'       },
] as const

export function Footer() {
  const tf = useTranslations('home.footer')
  const tn = useTranslations('home.navbar')
  const locale = useLocale()

  function localePath(href: string) {
    return `/${locale}${href}`
  }

  return (
    <footer className="relative z-10 w-full bg-black">

      {/* ── Outer padding + inner beige card ─────────────────────── */}
      <div className="px-3 pt-4 md:px-5 md:pt-5">
        <div className="w-full bg-[#ff5500] rounded-2xl overflow-hidden">

          {/* ── Card top: brand + nav columns ────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-0 px-8 md:px-10 lg:px-12 pt-10 lg:pt-12 pb-10 border-b border-white/[0.15]">

            {/* Brand */}
            <div className="pb-8 md:pb-0 md:pr-10 flex flex-col justify-between gap-8">
              <div>
                <span className="block font-title text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-bold text-white leading-[0.88] tracking-[-0.03em]">
                  Velion<br />Agency
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-[260px]">
                {tf('description')}
              </p>
            </div>

            {/* Pages column */}
            <div className="py-0 md:border-l border-white/[0.15] md:pl-10 flex flex-col items-center">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-6">
                {tn('pagesLabel')}
              </h4>
              <ul className="space-y-4">
                {mainLinks.map(({ key, href }) => (
                  <li key={key}>
                    <Link
                      href={localePath(href)}
                      className="group relative inline-block overflow-hidden text-[15px] font-medium leading-snug"
                    >
                      <span className="block text-white/70 group-hover:-translate-y-full transition-transform duration-300 ease-out">
                        {tn(`mainLinks.${key}`)}
                      </span>
                      <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out text-white">
                        {tn(`mainLinks.${key}`)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore + Legal column */}
            <div className="md:border-l border-white/[0.15] md:pl-10 flex flex-col items-center">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-6">
                {tn('exploreLabel')}
              </h4>
              <ul className="space-y-4 mb-8">
                {exploreLinks.map(({ key, href }) => (
                  <li key={key}>
                    <Link
                      href={localePath(href)}
                      className="group relative inline-block overflow-hidden text-[15px] font-medium leading-snug"
                    >
                      <span className="block text-white/70 group-hover:-translate-y-full transition-transform duration-300 ease-out">
                        {tn(`exploreLinks.${key}`)}
                      </span>
                      <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out text-white">
                        {tn(`exploreLinks.${key}`)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-4">
                Legal
              </h4>
              <ul>
                <li>
                  <a
                    href="#"
                    className="group relative inline-block overflow-hidden text-[15px] font-medium leading-snug"
                  >
                    <span className="block text-white/70 group-hover:-translate-y-full transition-transform duration-300 ease-out">
                      Términos y Condiciones
                    </span>
                    <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out text-white">
                      Términos y Condiciones
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* ── Card bottom: contact + social ────────────────────── */}
          <div className="px-8 md:px-10 lg:px-12 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
              <span className="inline-block border border-white/40 rounded text-[9px] uppercase tracking-[0.22em] text-white/80 px-2.5 py-1">
                Contacto
              </span>
              <span className="text-white/50 text-sm">{tf('location')}</span>
              <a
                href={`mailto:${tf('email')}`}
                className="text-white text-sm font-medium hover:text-white transition-colors duration-200"
              >
                {tf('email')}
              </a>
            </div>

            <div className="flex items-center gap-4">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.15] text-white/80 hover:bg-white hover:text-white transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* ── Tech stack marquee ────────────────────────────────── */}
        <div className="mt-3 overflow-hidden rounded-xl py-3">
          {/* gap-3 (12px) entre items + pr-3 (12px) al final → total = 28×56 + 27×12 + 12 = 1904px
              -50% = 952px = exactamente el inicio de la segunda copia (14×56 + 14×12) */}
          <div
            className="flex gap-3 pr-3 will-change-transform"
            style={{ animation: 'marqueeForward 35s linear infinite', width: 'max-content' }}
          >
            {[...techIcons, ...techIcons].map((icon, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-14 h-14 bg-white/[0.12] hover:bg-white/[0.22] rounded-xl flex items-center justify-center p-3 transition-colors duration-200"
              >
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  width={32}
                  height={32}
                  className="w-full h-full object-contain brightness-0 invert opacity-80"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom copyright bar ──────────────────────────────────── */}
      <div className="px-5 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
        <p
          suppressHydrationWarning
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40"
        >
          &copy; {new Date().getFullYear()} Velion Agency
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          {tf('madeBy')}
        </p>
      </div>

    </footer>
  )
}
