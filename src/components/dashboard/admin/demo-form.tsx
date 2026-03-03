'use client'

import { useState, type KeyboardEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'sonner'
import { X } from 'lucide-react'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { createDemo, updateDemo, type DemoInput } from '@/lib/actions/demo-admin'

const demoFormSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  industry: z.string().min(1),
  type_label: z.string().min(1),
  title_es: z.string().min(1),
  title_en: z.string().min(1),
  description_es: z.string().min(1),
  description_en: z.string().min(1),
  features_text: z.string(),
  thumbnail_url: z.string().url().or(z.literal('')).optional(),
  preview_url: z.string().url().or(z.literal('')).optional(),
  is_published: z.boolean(),
  sort_order: z.number().int(),
})

type DemoFormValues = z.infer<typeof demoFormSchema>

interface DemoFormProps {
  initialData?: {
    id: string
    slug: string
    industry: string
    type_label: string
    title: { es?: string; en?: string } | unknown
    description: { es?: string; en?: string } | unknown
    features: string[]
    thumbnail_url: string | null
    preview_url: string | null
    is_published: boolean
    sort_order: number
    long_description: { es?: string; en?: string } | unknown
    screenshots: string[]
    tech_stack: string[]
    demo_type: string
    price_label: string | null
    is_featured: boolean
  }
}

function getJsonField(json: unknown, field: string): string {
  if (json && typeof json === 'object' && field in (json as Record<string, unknown>)) {
    return String((json as Record<string, string>)[field] ?? '')
  }
  return ''
}

const inputClass = 'bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]'
const tabTriggerClass = 'accent-gradient-state data-[state=active]:text-white text-white/50'

export function DemoForm({ initialData }: DemoFormProps) {
  const t = useTranslations('admin.manageDemos')
  const router = useRouter()
  const params = useParams()
  const locale = params.locale as string
  const [saving, setSaving] = useState(false)
  const isEdit = !!initialData

  // Marketplace state (not part of react-hook-form for simplicity)
  const [longDescEs, setLongDescEs] = useState(getJsonField(initialData?.long_description, 'es'))
  const [longDescEn, setLongDescEn] = useState(getJsonField(initialData?.long_description, 'en'))
  const [screenshots, setScreenshots] = useState<string[]>(initialData?.screenshots ?? [])
  const [screenshotInput, setScreenshotInput] = useState('')
  const [techStack, setTechStack] = useState<string[]>(initialData?.tech_stack ?? [])
  const [techInput, setTechInput] = useState('')
  const [demoType, setDemoType] = useState(initialData?.demo_type ?? 'template')
  const [priceLabel, setPriceLabel] = useState(initialData?.price_label ?? '')
  const [isFeatured, setIsFeatured] = useState(initialData?.is_featured ?? false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: {
      slug: initialData?.slug ?? '',
      industry: initialData?.industry ?? '',
      type_label: initialData?.type_label ?? '',
      title_es: getJsonField(initialData?.title, 'es'),
      title_en: getJsonField(initialData?.title, 'en'),
      description_es: getJsonField(initialData?.description, 'es'),
      description_en: getJsonField(initialData?.description, 'en'),
      features_text: initialData?.features?.join(', ') ?? '',
      thumbnail_url: initialData?.thumbnail_url ?? '',
      preview_url: initialData?.preview_url ?? '',
      is_published: initialData?.is_published ?? true,
      sort_order: initialData?.sort_order ?? 0,
    },
  })

  const handleTechKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && techInput.trim()) {
      e.preventDefault()
      const tag = techInput.trim().replace(/,$/,'')
      if (tag && !techStack.includes(tag)) setTechStack([...techStack, tag])
      setTechInput('')
    }
  }

  const addScreenshot = () => {
    if (screenshotInput.trim() && !screenshots.includes(screenshotInput.trim())) {
      setScreenshots([...screenshots, screenshotInput.trim()])
      setScreenshotInput('')
    }
  }

  const onSubmit = async (values: DemoFormValues) => {
    setSaving(true)
    try {
      const payload: DemoInput = {
        slug: values.slug,
        industry: values.industry,
        type_label: values.type_label,
        title: { es: values.title_es, en: values.title_en },
        description: { es: values.description_es, en: values.description_en },
        features: values.features_text.split(',').map((f) => f.trim()).filter(Boolean),
        thumbnail_url: values.thumbnail_url || '',
        preview_url: values.preview_url || '',
        is_published: values.is_published,
        sort_order: values.sort_order,
        long_description: (longDescEs || longDescEn) ? { es: longDescEs, en: longDescEn } : null,
        screenshots,
        tech_stack: techStack,
        demo_type: demoType,
        price_label: priceLabel || undefined,
        is_featured: isFeatured,
      }

      const result = isEdit
        ? await updateDemo(initialData.id, payload)
        : await createDemo(payload)

      if (result.success) {
        toast.success(t('form.saved'))
        router.push(`/${locale}/dashboard/admin/demos`)
        router.refresh()
      } else {
        toast.error(result.error || t('form.error'))
      }
    } catch {
      toast.error(t('form.error'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="bg-white/[0.04] border border-white/[0.06]">
          <TabsTrigger value="basic" className={tabTriggerClass}>General</TabsTrigger>
          <TabsTrigger value="content" className={tabTriggerClass}>Content</TabsTrigger>
          <TabsTrigger value="media" className={tabTriggerClass}>Media</TabsTrigger>
          <TabsTrigger value="marketplace" className={tabTriggerClass}>{t('form.tabMarketplace')}</TabsTrigger>
        </TabsList>

        {/* Tab: Basic */}
        <TabsContent value="basic" className="mt-6 space-y-6">
          <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="slug" className="text-white/70">{t('form.slug')}</Label>
              <Input id="slug" {...register('slug')} placeholder="my-demo-slug" className={inputClass} />
              <p className="text-xs text-white/30">{t('form.slugHint')}</p>
              {errors.slug && <p className="text-sm text-red-400">{errors.slug.message}</p>}
            </div>

            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="industry" className="text-white/70">{t('form.industry')}</Label>
                <Input id="industry" {...register('industry')} className={inputClass} />
                {errors.industry && <p className="text-sm text-red-400">{errors.industry.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="type_label" className="text-white/70">{t('form.typeLabel')}</Label>
                <Input id="type_label" {...register('type_label')} className={inputClass} />
                {errors.type_label && <p className="text-sm text-red-400">{errors.type_label.message}</p>}
              </div>
            </div>

            <Separator className="bg-white/[0.06]" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="sort_order" className="text-white/70">{t('form.sortOrder')}</Label>
                <Input id="sort_order" type="number" {...register('sort_order', { valueAsNumber: true })} className={inputClass} />
              </div>
              <div className="flex items-center justify-between gap-4 pt-6">
                <Label htmlFor="is_published" className="text-white/70">{t('form.isPublished')}</Label>
                <Switch id="is_published" checked={watch('is_published')} onCheckedChange={(val) => setValue('is_published', val)} className="accent-gradient-state" />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab: Content */}
        <TabsContent value="content" className="mt-6 space-y-6">
          <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title_es" className="text-white/70">{t('form.titleEs')}</Label>
              <Input id="title_es" {...register('title_es')} className={inputClass} />
              {errors.title_es && <p className="text-sm text-red-400">{errors.title_es.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="title_en" className="text-white/70">{t('form.titleEn')}</Label>
              <Input id="title_en" {...register('title_en')} className={inputClass} />
              {errors.title_en && <p className="text-sm text-red-400">{errors.title_en.message}</p>}
            </div>

            <Separator className="bg-white/[0.06]" />

            <div className="space-y-2">
              <Label htmlFor="description_es" className="text-white/70">{t('form.descriptionEs')}</Label>
              <Textarea id="description_es" {...register('description_es')} rows={4} className={`${inputClass} resize-none`} />
              {errors.description_es && <p className="text-sm text-red-400">{errors.description_es.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description_en" className="text-white/70">{t('form.descriptionEn')}</Label>
              <Textarea id="description_en" {...register('description_en')} rows={4} className={`${inputClass} resize-none`} />
              {errors.description_en && <p className="text-sm text-red-400">{errors.description_en.message}</p>}
            </div>

            <Separator className="bg-white/[0.06]" />

            <div className="space-y-2">
              <Label htmlFor="features_text" className="text-white/70">{t('form.features')}</Label>
              <Input id="features_text" {...register('features_text')} placeholder="Feature 1, Feature 2, Feature 3" className={inputClass} />
              <p className="text-xs text-white/30">{t('form.featuresHint')}</p>
            </div>
          </div>
        </TabsContent>

        {/* Tab: Media */}
        <TabsContent value="media" className="mt-6 space-y-6">
          <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="thumbnail_url" className="text-white/70">{t('form.thumbnailUrl')}</Label>
              <Input id="thumbnail_url" {...register('thumbnail_url')} placeholder="https://..." className={inputClass} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preview_url" className="text-white/70">{t('form.previewUrl')}</Label>
              <Input id="preview_url" {...register('preview_url')} placeholder="https://..." className={inputClass} />
            </div>
          </div>
        </TabsContent>

        {/* Tab: Marketplace */}
        <TabsContent value="marketplace" className="mt-6 space-y-6">
          <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-6 space-y-4">
            {/* Long Description */}
            <div className="space-y-2">
              <Label className="text-white/70">{t('form.longDescriptionEs')}</Label>
              <Textarea value={longDescEs} onChange={(e) => setLongDescEs(e.target.value)} rows={4} className={`${inputClass} resize-none`} />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70">{t('form.longDescriptionEn')}</Label>
              <Textarea value={longDescEn} onChange={(e) => setLongDescEn(e.target.value)} rows={4} className={`${inputClass} resize-none`} />
            </div>

            <Separator className="bg-white/[0.06]" />

            {/* Demo Type + Price */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-white/70">{t('form.demoType')}</Label>
                <Select value={demoType} onValueChange={setDemoType}>
                  <SelectTrigger className="bg-white/[0.04] border-white/[0.08] text-white focus:ring-[#ff7a2e]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1e2028] border-white/[0.08]">
                    {['template','landing','dashboard','ecommerce','saas','mobile'].map((dt) => (
                      <SelectItem key={dt} value={dt} className="text-white/80 focus:bg-white/[0.06] focus:text-white">{dt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white/70">{t('form.priceLabel')}</Label>
                <Input value={priceLabel} onChange={(e) => setPriceLabel(e.target.value)} placeholder={t('form.priceLabelHint')} className={inputClass} />
              </div>
            </div>

            <Separator className="bg-white/[0.06]" />

            {/* Tech Stack */}
            <div className="space-y-2">
              <Label className="text-white/70">{t('form.techStack')}</Label>
              <p className="text-xs text-white/30">{t('form.techStackHint')}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {techStack.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-white/[0.08] text-white/80 hover:bg-white/[0.12] gap-1">
                    {tag}
                    <button type="button" onClick={() => setTechStack(techStack.filter((t) => t !== tag))} className="hover:text-red-400">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <Input value={techInput} onChange={(e) => setTechInput(e.target.value)} onKeyDown={handleTechKeyDown} placeholder="React, Next.js, Tailwind..." className={inputClass} />
            </div>

            <Separator className="bg-white/[0.06]" />

            {/* Screenshots */}
            <div className="space-y-2">
              <Label className="text-white/70">{t('form.screenshots')}</Label>
              <p className="text-xs text-white/30">{t('form.screenshotsHint')}</p>
              {screenshots.map((url, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Input value={url} readOnly className={`${inputClass} flex-1`} />
                  <Button type="button" variant="ghost" size="sm" onClick={() => setScreenshots(screenshots.filter((_, i) => i !== idx))} className="h-8 w-8 p-0 text-white/40 hover:text-red-400">
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
              <div className="flex gap-2">
                <Input value={screenshotInput} onChange={(e) => setScreenshotInput(e.target.value)} placeholder="https://..." className={`${inputClass} flex-1`} />
                <Button type="button" variant="ghost" onClick={addScreenshot} className="text-white/40 hover:text-white">
                  {t('form.addScreenshot')}
                </Button>
              </div>
            </div>

            <Separator className="bg-white/[0.06]" />

            {/* Featured */}
            <div className="flex items-center justify-between gap-4">
              <Label className="text-white/70">{t('form.isFeatured')}</Label>
              <Switch checked={isFeatured} onCheckedChange={setIsFeatured} className="accent-gradient-state" />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button type="submit" disabled={saving} className="accent-gradient hover:brightness-110 text-white font-semibold px-8">
          {saving ? t('form.saving') : t('form.save')}
        </Button>
      </div>
    </form>
  )
}
