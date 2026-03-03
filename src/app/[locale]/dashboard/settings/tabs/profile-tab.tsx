'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'
import { Camera, Trash2, Loader2, Mail, CalendarDays } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { updateProfileSettings } from '@/lib/actions/settings'
import type { ProfileWithRole } from '@/lib/auth/types'

const profileSchema = z.object({
  full_name: z.string().min(1).max(100),
  company: z.string().max(100).optional().or(z.literal('')),
  job_title: z.string().max(100).optional().or(z.literal('')),
  bio: z.string().max(500).optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
})

type ProfileFormValues = z.infer<typeof profileSchema>

function getInitials(name: string | null, email: string | null): string {
  if (name) {
    return name.split(' ').map((p) => p[0]).join('').toUpperCase().slice(0, 2)
  }
  if (email) return email[0].toUpperCase()
  return 'U'
}

export function ProfileTab({ profile }: { profile: ProfileWithRole }) {
  const t = useTranslations('dashboard.settings.profile')
  const [saving, setSaving] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: profile.full_name || '',
      company: profile.company || '',
      job_title: profile.job_title || '',
      bio: profile.bio || '',
      website: profile.website || '',
    },
  })

  const onSubmit = async (data: ProfileFormValues) => {
    setSaving(true)
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => formData.set(key, value || ''))
      const result = await updateProfileSettings(formData)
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

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.set('file', file)
      const res = await fetch('/api/avatar/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (res.ok) {
        setAvatarUrl(data.url)
        toast.success(t('saved'))
      } else {
        toast.error(data.error || t('avatar.uploadError'))
      }
    } catch {
      toast.error(t('avatar.uploadError'))
    } finally {
      setUploading(false)
    }
  }

  const handleAvatarRemove = async () => {
    setUploading(true)
    try {
      const res = await fetch('/api/avatar/delete', { method: 'DELETE' })
      if (res.ok) {
        setAvatarUrl(null)
        toast.success(t('saved'))
      } else {
        toast.error(t('avatar.removeError'))
      }
    } catch {
      toast.error(t('avatar.removeError'))
    } finally {
      setUploading(false)
    }
  }

  const initials = getInitials(profile.full_name, profile.email)

  return (
    <div className="space-y-6">
      {/* Avatar Section */}
      <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl overflow-hidden">
        {/* Decorative header band */}
        <div className="h-20 bg-gradient-to-r from-[#ff7a2e]/20 via-[#ff7a2e]/5 to-transparent" />

        <div className="px-6 pb-6 -mt-10">
          <div className="flex items-end gap-5">
            <div className="relative group">
              <Avatar className="h-20 w-20 rounded-2xl ring-4 ring-[#111] shadow-xl">
                <AvatarImage src={avatarUrl || undefined} />
                <AvatarFallback className="rounded-2xl accent-gradient text-white text-xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 rounded-2xl bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
              >
                {uploading ? (
                  <Loader2 className="h-5 w-5 text-white animate-spin" />
                ) : (
                  <Camera className="h-5 w-5 text-white" />
                )}
              </button>
            </div>

            <div className="flex-1 pb-1">
              <h3 className="text-lg font-semibold text-white">
                {profile.full_name || profile.email}
              </h3>
              {profile.job_title && (
                <p className="text-sm text-white/40">{profile.job_title}</p>
              )}
            </div>

            <div className="flex gap-2 pb-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="border-white/[0.08] bg-white/[0.03] text-white/60 hover:text-white hover:bg-white/[0.06] h-8 text-xs"
              >
                {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" /> : <Camera className="h-3.5 w-3.5 mr-1.5" />}
                {uploading ? t('avatar.uploading') : t('avatar.change')}
              </Button>
              {avatarUrl && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={uploading}
                  onClick={handleAvatarRemove}
                  className="text-white/30 hover:text-red-400 hover:bg-red-500/10 h-8"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>
          <p className="text-[11px] text-white/20 mt-3 pl-[6.25rem]">{t('avatar.maxSize')}</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleAvatarUpload}
          />
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('title')}</h3>
            <p className="text-xs text-white/30 mt-1">{t('description')}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-xs font-medium text-white/50">{t('fullName')}</Label>
              <Input
                {...register('full_name')}
                placeholder={t('fullNamePlaceholder')}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 h-10 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40"
              />
              {errors.full_name && (
                <p className="text-xs text-red-400">{errors.full_name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium text-white/50">{t('company')}</Label>
              <Input
                {...register('company')}
                placeholder={t('companyPlaceholder')}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 h-10 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium text-white/50">{t('jobTitle')}</Label>
            <Input
              {...register('job_title')}
              placeholder={t('jobTitlePlaceholder')}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 h-10 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium text-white/50">{t('bio')}</Label>
            <Textarea
              {...register('bio')}
              placeholder={t('bioPlaceholder')}
              className="bg-white/[0.03] border-white/[0.06] text-white min-h-[100px] placeholder:text-white/20 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40 resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium text-white/50">{t('website')}</Label>
            <Input
              {...register('website')}
              placeholder={t('websitePlaceholder')}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 h-10 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40"
            />
            {errors.website && (
              <p className="text-xs text-red-400">{errors.website.message}</p>
            )}
          </div>

          {/* Read-only info */}
          <div className="border-t border-white/[0.04] pt-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 p-1.5 rounded-lg bg-white/[0.04]">
                  <Mail className="h-3.5 w-3.5 text-white/30" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[11px] font-medium text-white/30 uppercase tracking-wider">{t('email')}</p>
                  <p className="text-sm text-white/60">{profile.email}</p>
                  <p className="text-[11px] text-white/15">{t('emailHint')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 p-1.5 rounded-lg bg-white/[0.04]">
                  <CalendarDays className="h-3.5 w-3.5 text-white/30" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[11px] font-medium text-white/30 uppercase tracking-wider">{t('memberSince')}</p>
                  <p className="text-sm text-white/60">
                    {new Date(profile.created_at).toLocaleDateString('en-CA')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              disabled={saving}
              className="accent-gradient hover:brightness-110 text-white h-9 px-5 rounded-xl text-sm font-medium shadow-[0_0_20px_rgba(255,122,46,0.15)]"
            >
              {saving ? t('saving') : t('save')}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
