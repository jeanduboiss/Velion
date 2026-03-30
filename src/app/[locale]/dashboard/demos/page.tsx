import { redirect } from 'next/navigation'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getDemos, getUserFavorites } from '@/lib/actions/demos'
import { ShowcaseHero } from '@/components/dashboard/demos/showcase-hero'
import { ShowcaseStats } from '@/components/dashboard/demos/showcase-stats'
import { ShowcaseContent } from '@/components/dashboard/demos/showcase-content'
import { ShowcaseCTA } from '@/components/dashboard/demos/showcase-cta'

export default async function DemosPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const [demos, favorites] = await Promise.all([
    getDemos(),
    getUserFavorites(),
  ])

  const favoritedIds = favorites.map((f) => f.demo_id)
  const heroDemo = demos.find((d) => d.is_featured) ?? demos[0]
  const industries = [...new Set(demos.map((d) => d.industry))]
  const types = [...new Set(demos.map((d) => d.demo_type).filter(Boolean))] as string[]
  const techStacks = [...new Set(demos.flatMap((d) => d.tech_stack))]

  return (
    <div className="min-h-full">
      {/* Page header with ambient glow */}
      <div className="relative mb-10">
        {/* Ambient gradient blob */}
        <div
          className="absolute -top-20 -left-20 w-80 h-80 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255,85,0,0.08), transparent 70%)',
          }}
        />
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-600 mb-3 font-medium">
            Portfolio de soluciones
          </p>
          <h1 className="font-title text-4xl md:text-5xl font-black tracking-tight text-white leading-none">
            Demos
          </h1>
        </div>
      </div>

      {/* Stats strip */}
      <ShowcaseStats
        totalDemos={demos.length}
        totalIndustries={industries.length}
        totalTechStacks={techStacks.length}
        totalFavorites={favoritedIds.length}
      />

      {/* Featured hero */}
      {heroDemo && (
        <ShowcaseHero
          demo={heroDemo}
          locale={locale}
          isFavorited={favoritedIds.includes(heroDemo.id)}
        />
      )}

      {/* Filter + Bento grid */}
      <ShowcaseContent
        demos={demos}
        locale={locale}
        favoritedIds={favoritedIds}
        industries={industries}
        types={types}
      />

      {/* Bottom CTA */}
      <ShowcaseCTA locale={locale} />
    </div>
  )
}
