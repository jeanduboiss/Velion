import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'

import { requireAdmin } from '@/lib/auth/permissions'
import { DemoForm } from '@/components/dashboard/admin/demo-form'

export default async function AdminNewDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'admin.manageDemos' })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t('create')}
        </h1>
      </div>

      {/* Form */}
      <DemoForm />
    </div>
  )
}
