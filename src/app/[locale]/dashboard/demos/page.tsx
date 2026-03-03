import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getDemos, getUserFavorites, getDemoIndustries, getDemoTypes, getDemoTechStacks } from '@/lib/actions/demos'
import { DemoMarketplace } from '@/components/dashboard/demos/demo-marketplace'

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

  const t = await getTranslations({ locale, namespace: 'dashboard.demos' })

  const [demos, favorites, industries, types, techStacks] = await Promise.all([
    getDemos(),
    getUserFavorites(),
    getDemoIndustries(),
    getDemoTypes(),
    getDemoTechStacks(),
  ])

  const favoritedIds = favorites.map((f) => f.demo_id)
  const featuredDemos = demos.filter((d) => d.is_featured)

  return (
    <div className="space-y-8">
      {/* Hero Stats Banner */}
      <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t('title')}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm max-w-2xl">
          {t('subtitle')}
        </p>
        <div className="flex gap-6 mt-5">
          <div>
            <p className="text-2xl font-bold text-white">{demos.length}</p>
            <p className="text-xs text-white/30">Demos</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{industries.length}</p>
            <p className="text-xs text-white/30">{t('marketplace.totalCategories', { count: industries.length }).split(' ').slice(1).join(' ')}</p>
          </div>
          <div>
            <p className="text-2xl font-bold accent-gradient-text">{favoritedIds.length}</p>
            <p className="text-xs text-white/30">{t('favoriteCount', { count: favoritedIds.length }).split(' ').slice(1).join(' ')}</p>
          </div>
        </div>
      </div>

      {/* Marketplace Grid */}
      <DemoMarketplace
        demos={JSON.parse(JSON.stringify(demos))}
        locale={locale}
        favoritedIds={favoritedIds}
        industries={industries}
        types={types}
        techStacks={techStacks}
        featuredDemos={JSON.parse(JSON.stringify(featuredDemos))}
      />
    </div>
  )
}
