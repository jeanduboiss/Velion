import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getSettingsData } from '@/lib/actions/settings'
import { SettingsPage } from './settings-page'

export default async function DashboardSettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const t = await getTranslations({ locale, namespace: 'dashboard.settings' })
  const showClientTabs = profile.is_client || profile.role === 'admin'

  const { billing, notifications } = showClientTabs
    ? await getSettingsData(profile.id)
    : { billing: null, notifications: null }

  return (
    <div>
      <div className="shrink-0 mb-6 md:mb-8">
        <h1 className="text-lg md:text-xl font-semibold text-white tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-white/35 mt-1">
          {t('subtitle')}
        </p>
      </div>

      <SettingsPage
        profile={JSON.parse(JSON.stringify(profile))}
        billing={billing}
        notifications={notifications}
        showClientTabs={showClientTabs}
        locale={locale}
      />
    </div>
  )
}
