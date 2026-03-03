import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { Compass } from 'lucide-react'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getUserFavorites } from '@/lib/actions/demos'
import { DemoCard } from '@/components/dashboard/demos/demo-card'

export default async function MyDemosPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const t = await getTranslations({ locale, namespace: 'dashboard.myDemos' })

  const favorites = await getUserFavorites()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t('title')}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t('subtitle')}
        </p>
      </div>

      {/* Content */}
      {favorites.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((fav) => (
            <DemoCard
              key={fav.id}
              demo={fav.demo}
              locale={locale}
              isFavorited={true}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04]">
            <Compass className="h-7 w-7 text-white/20" />
          </div>
          <p className="text-white/30 text-sm">{t('empty')}</p>
          <Link
            href={`/${locale}/dashboard/demos`}
            className="inline-flex items-center gap-2 text-sm font-medium accent-gradient-text hover:text-[#ffaa33]/80 transition-colors"
          >
            {t('browseDemos')}
          </Link>
        </div>
      )}
    </div>
  )
}
