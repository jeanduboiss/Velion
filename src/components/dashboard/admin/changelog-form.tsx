'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  createChangelogEntry,
  updateChangelogEntry,
  type ChangelogInput,
} from '@/lib/actions/project-admin'

const changelogFormSchema = z.object({
  version: z.string().optional(),
  title: z.string().min(1),
  content: z.string().min(1),
  type: z.enum(['feature', 'fix', 'improvement', 'update']),
  is_published: z.boolean(),
})

type ChangelogFormValues = z.infer<typeof changelogFormSchema>

interface ChangelogFormProps {
  projectId: string
  initialData?: {
    id: string
    version: string | null
    title: string
    content: string
    type: string
    is_published: boolean
  }
  onSuccess?: () => void
}

export function ChangelogForm({ projectId, initialData, onSuccess }: ChangelogFormProps) {
  const t = useTranslations('admin.manageProjects.changelog')
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const isEdit = !!initialData

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ChangelogFormValues>({
    resolver: zodResolver(changelogFormSchema),
    defaultValues: {
      version: initialData?.version ?? '',
      title: initialData?.title ?? '',
      content: initialData?.content ?? '',
      type: (initialData?.type as ChangelogFormValues['type']) ?? 'update',
      is_published: initialData?.is_published ?? true,
    },
  })

  const onSubmit = async (values: ChangelogFormValues) => {
    setSaving(true)
    try {
      const payload: ChangelogInput = {
        project_id: projectId,
        version: values.version || '',
        title: values.title,
        content: values.content,
        type: values.type,
        is_published: values.is_published,
      }

      const result = isEdit
        ? await updateChangelogEntry(initialData.id, payload)
        : await createChangelogEntry(payload)

      if (result.success) {
        toast.success(t('form.saved'))
        if (!isEdit) {
          reset()
        }
        router.refresh()
        onSuccess?.()
      } else {
        toast.error(result.error || t('form.error'))
      }
    } catch {
      toast.error(t('form.error'))
    } finally {
      setSaving(false)
    }
  }

  const typeOptions = [
    { value: 'feature', label: 'Feature' },
    { value: 'fix', label: 'Fix' },
    { value: 'improvement', label: 'Improvement' },
    { value: 'update', label: 'Update' },
  ] as const

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        {/* Version + Type */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="version" className="text-white/70">
              {t('form.version')}
            </Label>
            <Input
              id="version"
              {...register('version')}
              placeholder="v1.0.0"
              className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/70">{t('form.type')}</Label>
            <Select
              value={watch('type')}
              onValueChange={(val) =>
                setValue('type', val as ChangelogFormValues['type'], {
                  shouldValidate: true,
                })
              }
            >
              <SelectTrigger className="bg-[#1a1a1a] border-white/[0.08] text-white focus:ring-[#ff7a2e]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/[0.08]">
                {typeOptions.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="text-white/80 focus:bg-white/[0.06] focus:text-white"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="changelog_title" className="text-white/70">
            {t('form.title')}
          </Label>
          <Input
            id="changelog_title"
            {...register('title')}
            className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50"
          />
          {errors.title && (
            <p className="text-sm text-red-400">{errors.title.message}</p>
          )}
        </div>

        <Separator className="bg-white/[0.06]" />

        {/* Content (markdown) */}
        <div className="space-y-2">
          <Label htmlFor="content" className="text-white/70">
            {t('form.content')}
          </Label>
          <Textarea
            id="content"
            {...register('content')}
            rows={8}
            className="bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50 resize-none font-mono text-sm"
          />
          {errors.content && (
            <p className="text-sm text-red-400">{errors.content.message}</p>
          )}
        </div>

        <Separator className="bg-white/[0.06]" />

        {/* Published */}
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="changelog_is_published" className="text-white/70">
            {t('form.isPublished')}
          </Label>
          <Switch
            id="changelog_is_published"
            checked={watch('is_published')}
            onCheckedChange={(val) => setValue('is_published', val)}
            className="accent-gradient-state"
          />
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={saving}
          className="accent-gradient hover:brightness-110 text-white font-semibold px-6"
        >
          {saving ? t('form.saving') : t('form.save')}
        </Button>
      </div>
    </form>
  )
}
