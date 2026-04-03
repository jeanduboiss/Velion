'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { toast } from 'sonner'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { updateSiteConfig, type SiteConfigInput } from '@/lib/actions/config'

const hexColorRegex = /^#[0-9a-fA-F]{6}$/

const siteConfigSchema = z.object({
  site_name: z.string().min(1),
  primary_color: z.string().regex(hexColorRegex),
  secondary_color: z.string().regex(hexColorRegex),
  accent_color: z.string().regex(hexColorRegex),
  logo_url: z.string().url().or(z.literal('')).optional(),
  favicon_url: z.string().url().or(z.literal('')).optional(),
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  og_image_url: z.string().url().or(z.literal('')).optional(),
  social_github: z.string().url().or(z.literal('')).optional(),
  social_twitter: z.string().url().or(z.literal('')).optional(),
  social_linkedin: z.string().url().or(z.literal('')).optional(),
  social_instagram: z.string().url().or(z.literal('')).optional(),
  social_discord: z.string().url().or(z.literal('')).optional(),
  hero_title: z.string().optional(),
  hero_subtitle: z.string().optional(),
  hero_cta_primary_text: z.string().optional(),
  hero_cta_primary_url: z.string().url().or(z.literal('')).optional(),
  hero_cta_secondary_text: z.string().optional(),
  hero_cta_secondary_url: z.string().url().or(z.literal('')).optional(),
  hero_background_url: z.string().url().or(z.literal('')).optional(),
  clarity_project_id: z.string().optional(),
  contact_email: z.string().email().or(z.literal('')).optional(),
  contact_phone: z.string().optional(),
  contact_address: z.string().optional(),
  maintenance_mode: z.boolean(),
  show_testimonials: z.boolean(),
  show_tech_stack: z.boolean(),
  show_demos: z.boolean(),
  show_process: z.boolean(),
  show_projects: z.boolean(),
  show_problem: z.boolean(),
  show_what_we_do: z.boolean(),
})

interface SiteConfigFormProps {
  initialData: SiteConfigInput
}

export function SiteConfigForm({ initialData }: SiteConfigFormProps) {
  const t = useTranslations('admin.config')
  const params = useParams()
  const locale = params.locale as string
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SiteConfigInput>({
    resolver: zodResolver(siteConfigSchema),
    defaultValues: initialData,
  })

  const onSubmit = async (data: SiteConfigInput) => {
    setSaving(true)
    try {
      const result = await updateSiteConfig(data)
      if (result.success) {
        toast.success(t('saved'))
      } else {
        toast.error(result.error || t('error'))
      }
    } catch {
      toast.error(t('error'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-white/[0.04] border border-white/[0.05]">
          <TabsTrigger
            value="general"
            className="accent-gradient-state data-[state=active]:text-white text-white/50"
          >
            {t('tabs.general')}
          </TabsTrigger>
          <TabsTrigger
            value="hero"
            className="accent-gradient-state data-[state=active]:text-white text-white/50"
          >
            {t('tabs.hero')}
          </TabsTrigger>
          <TabsTrigger
            value="sections"
            className="accent-gradient-state data-[state=active]:text-white text-white/50"
          >
            {t('tabs.sections')}
          </TabsTrigger>
          <TabsTrigger
            value="contact"
            className="accent-gradient-state data-[state=active]:text-white text-white/50"
          >
            {t('tabs.contact')}
          </TabsTrigger>
          <TabsTrigger
            value="toggles"
            className="accent-gradient-state data-[state=active]:text-white text-white/50"
          >
            {t('tabs.toggles')}
          </TabsTrigger>
          <TabsTrigger
            value="preview"
            className="accent-gradient-state data-[state=active]:text-white text-white/50"
          >
            {t('tabs.preview')}
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: General */}
        <TabsContent value="general" className="mt-6 space-y-8">
          {/* Site Name */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <div className="space-y-2">
              <Label htmlFor="site_name" className="text-white/70">
                {t('general.siteName')}
              </Label>
              <Input
                id="site_name"
                {...register('site_name')}
                className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
              />
              {errors.site_name && (
                <p className="text-sm text-red-400">{errors.site_name.message}</p>
              )}
            </div>
          </div>

          {/* Colors */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('general.colors')}
            </h3>
            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-6 sm:grid-cols-3">
              <ColorField
                id="primary_color"
                label={t('general.primaryColor')}
                value={watch('primary_color')}
                onChange={(val) => setValue('primary_color', val, { shouldValidate: true })}
                error={errors.primary_color?.message}
              />
              <ColorField
                id="secondary_color"
                label={t('general.secondaryColor')}
                value={watch('secondary_color')}
                onChange={(val) => setValue('secondary_color', val, { shouldValidate: true })}
                error={errors.secondary_color?.message}
              />
              <ColorField
                id="accent_color"
                label={t('general.accentColor')}
                value={watch('accent_color')}
                onChange={(val) => setValue('accent_color', val, { shouldValidate: true })}
                error={errors.accent_color?.message}
              />
            </div>
          </div>

          {/* Branding */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('general.branding')}
            </h3>
            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="logo_url" className="text-white/70">
                  {t('general.logoUrl')}
                </Label>
                <Input
                  id="logo_url"
                  {...register('logo_url')}
                  placeholder="https://..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="favicon_url" className="text-white/70">
                  {t('general.faviconUrl')}
                </Label>
                <Input
                  id="favicon_url"
                  {...register('favicon_url')}
                  placeholder="https://..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('general.seo')}
            </h3>
            <Separator className="bg-white/[0.06]" />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="meta_title" className="text-white/70">
                  {t('general.metaTitle')}
                </Label>
                <Input
                  id="meta_title"
                  {...register('meta_title')}
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meta_description" className="text-white/70">
                  {t('general.metaDescription')}
                </Label>
                <Input
                  id="meta_description"
                  {...register('meta_description')}
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="og_image_url" className="text-white/70">
                  {t('general.ogImageUrl')}
                </Label>
                <Input
                  id="og_image_url"
                  {...register('og_image_url')}
                  placeholder="https://..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('general.socialLinks')}
            </h3>
            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="social_github" className="text-white/70">
                  GitHub
                </Label>
                <Input
                  id="social_github"
                  {...register('social_github')}
                  placeholder="https://github.com/..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_twitter" className="text-white/70">
                  Twitter / X
                </Label>
                <Input
                  id="social_twitter"
                  {...register('social_twitter')}
                  placeholder="https://x.com/..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_linkedin" className="text-white/70">
                  LinkedIn
                </Label>
                <Input
                  id="social_linkedin"
                  {...register('social_linkedin')}
                  placeholder="https://linkedin.com/..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_instagram" className="text-white/70">
                  Instagram
                </Label>
                <Input
                  id="social_instagram"
                  {...register('social_instagram')}
                  placeholder="https://instagram.com/..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_discord" className="text-white/70">
                  Discord
                </Label>
                <Input
                  id="social_discord"
                  {...register('social_discord')}
                  placeholder="https://discord.gg/..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
            </div>
          </div>

          {/* Analytics */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider">{t('analytics')}</h3>
            <div className="space-y-2">
              <Label htmlFor="clarity_project_id" className="text-white/70">
                {t('clarityId')}
              </Label>
              <Input
                id="clarity_project_id"
                {...register('clarity_project_id')}
                placeholder="abc123xyz"
                className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
              />
              <p className="text-[10px] text-white/30">{t('clarityHint')}</p>
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: Hero */}
        <TabsContent value="hero" className="mt-6 space-y-8">
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hero_title" className="text-white/70">
                  {t('hero.title')}
                </Label>
                <Input
                  id="hero_title"
                  {...register('hero_title')}
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero_subtitle" className="text-white/70">
                  {t('hero.subtitle')}
                </Label>
                <Input
                  id="hero_subtitle"
                  {...register('hero_subtitle')}
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
            </div>
          </div>

          {/* CTA Primary */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('hero.ctaPrimary')}
            </h3>
            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hero_cta_primary_text" className="text-white/70">
                  {t('hero.text')}
                </Label>
                <Input
                  id="hero_cta_primary_text"
                  {...register('hero_cta_primary_text')}
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero_cta_primary_url" className="text-white/70">
                  {t('hero.url')}
                </Label>
                <Input
                  id="hero_cta_primary_url"
                  {...register('hero_cta_primary_url')}
                  placeholder="https://..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
            </div>
          </div>

          {/* CTA Secondary */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('hero.ctaSecondary')}
            </h3>
            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hero_cta_secondary_text" className="text-white/70">
                  {t('hero.text')}
                </Label>
                <Input
                  id="hero_cta_secondary_text"
                  {...register('hero_cta_secondary_text')}
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero_cta_secondary_url" className="text-white/70">
                  {t('hero.url')}
                </Label>
                <Input
                  id="hero_cta_secondary_url"
                  {...register('hero_cta_secondary_url')}
                  placeholder="https://..."
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
            </div>
          </div>

          {/* Background Image */}
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <div className="space-y-2">
              <Label htmlFor="hero_background_url" className="text-white/70">
                {t('hero.backgroundUrl')}
              </Label>
              <Input
                id="hero_background_url"
                {...register('hero_background_url')}
                placeholder="https://..."
                className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
              />
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Toggles */}
        <TabsContent value="toggles" className="mt-6 space-y-8">
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-6"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <ToggleField
              id="maintenance_mode"
              label={t('toggles.maintenanceMode')}
              description={t('toggles.maintenanceDesc')}
              checked={watch('maintenance_mode')}
              onCheckedChange={(val) => setValue('maintenance_mode', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_testimonials"
              label={t('toggles.showTestimonials')}
              description={t('toggles.showTestimonialsDesc')}
              checked={watch('show_testimonials')}
              onCheckedChange={(val) => setValue('show_testimonials', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_tech_stack"
              label={t('toggles.showTechStack')}
              description={t('toggles.showTechStackDesc')}
              checked={watch('show_tech_stack')}
              onCheckedChange={(val) => setValue('show_tech_stack', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_demos"
              label={t('toggles.showDemos')}
              description={t('toggles.showDemosDesc')}
              checked={watch('show_demos')}
              onCheckedChange={(val) => setValue('show_demos', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_process"
              label={t('toggles.showProcess')}
              description={t('toggles.showProcessDesc')}
              checked={watch('show_process')}
              onCheckedChange={(val) => setValue('show_process', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_projects"
              label={t('toggles.showProjects')}
              description={t('toggles.showProjectsDesc')}
              checked={watch('show_projects')}
              onCheckedChange={(val) => setValue('show_projects', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_problem"
              label={t('toggles.showProblem')}
              description={t('toggles.showProblemDesc')}
              checked={watch('show_problem')}
              onCheckedChange={(val) => setValue('show_problem', val)}
            />

            <Separator className="bg-white/[0.06]" />

            <ToggleField
              id="show_what_we_do"
              label={t('toggles.showWhatWeDo')}
              description={t('toggles.showWhatWeDoDesc')}
              checked={watch('show_what_we_do')}
              onCheckedChange={(val) => setValue('show_what_we_do', val)}
            />
          </div>
        </TabsContent>

        {/* Tab: Sections -- visual section order info */}
        <TabsContent value="sections" className="mt-6 space-y-8">
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('sections.title')}
            </h3>
            <p className="text-xs text-white/30 leading-relaxed">
              {t('sections.description')}
            </p>
            <Separator className="bg-white/[0.06]" />
            <div className="space-y-3">
              {[
                { name: 'Hero', toggle: null, always: true },
                { name: 'Problem', toggle: 'show_problem' as const },
                { name: 'What We Do', toggle: 'show_what_we_do' as const },
                { name: 'Projects', toggle: 'show_projects' as const },
                { name: 'Process', toggle: 'show_process' as const },
                { name: 'Tech Stack', toggle: 'show_tech_stack' as const },
                { name: 'Testimonials', toggle: 'show_testimonials' as const },
              ].map((section, i) => (
                <div
                  key={section.name}
                  className="flex items-center justify-between rounded-lg bg-white/[0.02] border border-white/[0.04] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-white/20 w-5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-white font-medium">
                      {section.name}
                    </span>
                  </div>
                  {section.toggle ? (
                    <Switch
                      checked={watch(section.toggle)}
                      onCheckedChange={(val) => setValue(section.toggle!, val)}
                      className="accent-gradient-state"
                    />
                  ) : (
                    <span className="text-[10px] text-white/20 uppercase tracking-wider">
                      {t('sections.alwaysVisible')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Tab: Contact */}
        <TabsContent value="contact" className="mt-6 space-y-8">
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              {t('contact.title')}
            </h3>
            <Separator className="bg-white/[0.06]" />
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact_email" className="text-white/70">
                  {t('contact.email')}
                </Label>
                <Input
                  id="contact_email"
                  type="email"
                  {...register('contact_email')}
                  placeholder="hello@velion.studio"
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_phone" className="text-white/70">
                  {t('contact.phone')}
                </Label>
                <Input
                  id="contact_phone"
                  {...register('contact_phone')}
                  placeholder="+1 (555) 000-0000"
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_address" className="text-white/70">
                  {t('contact.address')}
                </Label>
                <Textarea
                  id="contact_address"
                  {...register('contact_address')}
                  placeholder="123 Main St, City, Country"
                  className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50 min-h-[80px]"
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab: Preview */}
        <TabsContent value="preview" className="mt-6 space-y-4">
          <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
            <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
            <p className="text-xs text-white/40 mb-3">{t('preview.hint')}</p>
            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-white/[0.05] bg-[#0a0a0a]">
              <iframe
                src={`/${locale}`}
                className="w-full h-full border-0"
                title="Site preview"
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button
          type="submit"
          disabled={saving}
          className="accent-gradient hover:brightness-110 text-white font-semibold px-8"
        >
          {saving ? t('saving') : t('save')}
        </Button>
      </div>
    </form>
  )
}

/* ─── Color Field ─── */

function ColorField({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string
  label: string
  value: string
  onChange: (val: string) => void
  error?: string
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-white/70">
        {label}
      </Label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          id={`${id}_picker`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-12 cursor-pointer rounded-md border border-white/[0.08] bg-transparent p-0.5"
        />
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={7}
          className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50 font-mono"
        />
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}

/* ─── Toggle Field ─── */

function ToggleField({
  id,
  label,
  description,
  checked,
  onCheckedChange,
}: {
  id: string
  label: string
  description: string
  checked: boolean
  onCheckedChange: (val: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="space-y-1">
        <Label htmlFor={id} className="text-white font-medium">
          {label}
        </Label>
        <p className="text-xs text-white/30 leading-relaxed">{description}</p>
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="accent-gradient-state"
      />
    </div>
  )
}
