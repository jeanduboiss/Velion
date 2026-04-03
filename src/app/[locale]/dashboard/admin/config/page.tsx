import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { requireAdmin } from '@/lib/auth/permissions'
import { getSiteConfig } from '@/lib/actions/config'
import { SiteConfigForm } from '@/components/dashboard/admin/site-config-form'
import type { SiteConfigInput } from '@/lib/actions/config'

export default async function AdminConfigPage({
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

  const t = await getTranslations({ locale, namespace: 'admin.config' })
  const config = await getSiteConfig()

  const initialData: SiteConfigInput = {
    site_name: config.site_name,
    primary_color: config.primary_color,
    secondary_color: config.secondary_color,
    accent_color: config.accent_color,
    logo_url: config.logo_url ?? '',
    favicon_url: config.favicon_url ?? '',
    meta_title: config.meta_title ?? '',
    meta_description: config.meta_description ?? '',
    og_image_url: config.og_image_url ?? '',
    social_github: config.social_github ?? '',
    social_twitter: config.social_twitter ?? '',
    social_linkedin: config.social_linkedin ?? '',
    social_instagram: config.social_instagram ?? '',
    social_discord: config.social_discord ?? '',
    hero_title: config.hero_title ?? '',
    hero_subtitle: config.hero_subtitle ?? '',
    hero_cta_primary_text: config.hero_cta_primary_text ?? '',
    hero_cta_primary_url: config.hero_cta_primary_url ?? '',
    hero_cta_secondary_text: config.hero_cta_secondary_text ?? '',
    hero_cta_secondary_url: config.hero_cta_secondary_url ?? '',
    hero_background_url: config.hero_background_url ?? '',
    clarity_project_id: config.clarity_project_id ?? '',
    contact_email: config.contact_email ?? '',
    contact_phone: config.contact_phone ?? '',
    contact_address: config.contact_address ?? '',
    maintenance_mode: config.maintenance_mode,
    show_testimonials: config.show_testimonials,
    show_tech_stack: config.show_tech_stack,
    show_demos: config.show_demos,
    show_process: config.show_process,
    show_projects: config.show_projects,
    show_problem: config.show_problem,
    show_what_we_do: config.show_what_we_do,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl lg:text-3xl font-title font-black tracking-tight text-white">
          {t('title')}
        </h1>
        <p className="text-white/40 mt-2 leading-relaxed text-sm">
          {t('description')}
        </p>
      </div>

      {/* Form */}
      <SiteConfigForm initialData={initialData} />
    </div>
  )
}
