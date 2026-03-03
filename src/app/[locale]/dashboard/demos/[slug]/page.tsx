import { redirect, notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getDemo, getUserFavorites } from '@/lib/actions/demos'
import { DemoDetailClient } from './demo-detail-client'

export default async function DemoDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const t = await getTranslations({ locale, namespace: 'dashboard.demos' })

  const [demo, favorites] = await Promise.all([
    getDemo(slug),
    getUserFavorites(),
  ])

  if (!demo) {
    notFound()
  }

  const isFavorited = favorites.some((f) => f.demo_id === demo.id)
  const serializedDemo = JSON.parse(JSON.stringify(demo))

  return (
    <DemoDetailClient
      demo={serializedDemo}
      locale={locale}
      isFavorited={isFavorited}
    />
  )
}
