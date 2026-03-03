import { redirect, notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'

import { requireAdmin } from '@/lib/auth/permissions'
import { getAdminDemo } from '@/lib/actions/demo-admin'
import { DemoForm } from '@/components/dashboard/admin/demo-form'

export default async function AdminEditDemoPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'admin.manageDemos' })
  const demo = await getAdminDemo(id)

  if (!demo) {
    notFound()
  }

  const initialData = {
    id: demo.id,
    slug: demo.slug,
    industry: demo.industry,
    type_label: demo.type_label,
    title: demo.title as { es?: string; en?: string },
    description: demo.description as { es?: string; en?: string },
    features: demo.features,
    thumbnail_url: demo.thumbnail_url,
    preview_url: demo.preview_url,
    is_published: demo.is_published,
    sort_order: demo.sort_order,
    long_description: demo.long_description as { es?: string; en?: string } | null,
    screenshots: demo.screenshots,
    tech_stack: demo.tech_stack,
    demo_type: demo.demo_type,
    price_label: demo.price_label,
    is_featured: demo.is_featured,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
          {t('edit')}
        </h1>
      </div>

      {/* Form */}
      <DemoForm initialData={initialData} />
    </div>
  )
}
