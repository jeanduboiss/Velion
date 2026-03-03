'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import { Sun, Moon, Monitor, Globe, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { updatePreferences } from '@/lib/actions/settings'
import type { ProfileWithRole } from '@/lib/auth/types'

const themeOptions = [
  { value: 'light', icon: Sun, key: 'light' as const },
  { value: 'dark', icon: Moon, key: 'dark' as const },
  { value: 'system', icon: Monitor, key: 'system' as const },
]

export function PreferencesTab({ profile, locale }: { profile: ProfileWithRole; locale: string }) {
  const t = useTranslations('dashboard.settings.preferences')
  const { theme, setTheme } = useTheme()
  const [emailNotifications, setEmailNotifications] = useState(profile.email_notifications)
  const [saving, setSaving] = useState(false)

  const otherLocale = locale === 'es' ? 'en' : 'es'
  const otherLanguageName = locale === 'es' ? 'English' : 'Espanol'
  const currentLanguageName = locale === 'es' ? 'Espanol' : 'English'

  const handleSavePreferences = async () => {
    setSaving(true)
    try {
      const formData = new FormData()
      formData.set('email_notifications', String(emailNotifications))
      const result = await updatePreferences(formData)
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
    <div className="space-y-6">
      {/* Theme */}
      <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('theme.title')}</h3>
          <p className="text-xs text-white/30 mt-1">{t('theme.description')}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {themeOptions.map(({ value, icon: Icon, key }) => {
            const isActive = theme === value
            return (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                className={`
                  group relative flex flex-col items-center gap-3 rounded-xl p-5 border transition-all duration-200 overflow-hidden
                  ${isActive
                    ? 'border-[#ff7a2e]/40 bg-[#ff7a2e]/[0.06]'
                    : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] hover:bg-white/[0.04]'
                  }
                `}
              >
                {/* Mini theme preview */}
                <div className={`
                  w-full aspect-[4/3] rounded-lg mb-1 flex flex-col gap-1 p-2 transition-all
                  ${key === 'light' ? 'bg-[#f5f3ef]' : key === 'dark' ? 'bg-[#10121a]' : 'bg-gradient-to-br from-[#f5f3ef] to-[#0a0a0a]'}
                `}>
                  <div className={`h-1.5 w-3/4 rounded-full ${key === 'light' ? 'bg-black/10' : 'bg-white/10'}`} />
                  <div className={`h-1 w-1/2 rounded-full ${key === 'light' ? 'bg-black/5' : 'bg-white/5'}`} />
                  <div className="flex gap-1 mt-auto">
                    <div className={`h-2 flex-1 rounded ${key === 'light' ? 'bg-black/5' : 'bg-white/5'}`} />
                    <div className={`h-2 flex-1 rounded ${key === 'light' ? 'bg-black/5' : 'bg-white/5'}`} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Icon className={`h-3.5 w-3.5 transition-colors ${isActive ? 'accent-gradient-text' : 'text-white/30'}`} />
                  <span className={`text-xs font-medium transition-colors ${isActive ? 'text-white' : 'text-white/40'}`}>
                    {t(`theme.${key}`)}
                  </span>
                </div>

                {isActive && (
                  <div className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full accent-gradient" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Language */}
      <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/[0.04]">
              <Globe className="h-4 w-4 text-white/40" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('language.title')}</h3>
              <p className="text-xs text-white/30 mt-0.5">
                {t('language.current')}: <span className="text-white/50">{currentLanguageName}</span>
              </p>
            </div>
          </div>
          <Link
            href={`/${otherLocale}/dashboard/settings`}
            className="inline-flex items-center gap-1.5 text-xs font-medium accent-gradient-text hover:text-[#ffaa33]/80 transition-colors px-3 py-1.5 rounded-lg bg-[#ff7a2e]/[0.06] hover:bg-[#ff7a2e]/10"
          >
            {t('language.switchTo', { language: otherLanguageName })}
          </Link>
        </div>
      </div>

      {/* Email Notifications */}
      <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/[0.04]">
              <Mail className="h-4 w-4 text-white/40" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('emailNotifications.title')}</h3>
              <p className="text-xs text-white/30 mt-0.5">{t('emailNotifications.description')}</p>
            </div>
          </div>
          <Switch
            checked={emailNotifications}
            onCheckedChange={setEmailNotifications}
          />
        </div>

        <div className="flex justify-end pt-1 border-t border-white/[0.04]">
          <Button
            type="button"
            disabled={saving}
            onClick={handleSavePreferences}
            className="accent-gradient hover:brightness-110 text-white h-9 px-5 rounded-xl text-sm font-medium shadow-[0_0_20px_rgba(255,122,46,0.15)] mt-4"
          >
            {saving ? t('saving') : t('save')}
          </Button>
        </div>
      </div>
    </div>
  )
}
