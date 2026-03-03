'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'
import { Building2, MapPin, Phone } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { updateBillingInfo } from '@/lib/actions/settings'

const billingSchema = z.object({
  tax_id: z.string().max(20).optional().or(z.literal('')),
  business_name: z.string().max(200).optional().or(z.literal('')),
  billing_address: z.string().max(500).optional().or(z.literal('')),
  billing_city: z.string().max(100).optional().or(z.literal('')),
  billing_country: z.string().max(2).optional().or(z.literal('')),
  billing_phone: z.string().max(20).optional().or(z.literal('')),
})

type BillingFormValues = z.infer<typeof billingSchema>

interface BillingData {
  tax_id: string | null
  business_name: string | null
  billing_address: string | null
  billing_city: string | null
  billing_country: string | null
  billing_phone: string | null
}

const inputClass = 'bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 h-10 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40'

export function BillingTab({ billing }: { billing: BillingData | null }) {
  const t = useTranslations('dashboard.settings.billing')
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
  } = useForm<BillingFormValues>({
    resolver: zodResolver(billingSchema),
    defaultValues: {
      tax_id: billing?.tax_id || '',
      business_name: billing?.business_name || '',
      billing_address: billing?.billing_address || '',
      billing_city: billing?.billing_city || '',
      billing_country: billing?.billing_country || 'EC',
      billing_phone: billing?.billing_phone || '',
    },
  })

  const onSubmit = async (data: BillingFormValues) => {
    setSaving(true)
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => formData.set(key, value || ''))
      const result = await updateBillingInfo(formData)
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
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6 space-y-6">
          {/* Business Info Section */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/[0.04]">
              <Building2 className="h-4 w-4 text-white/40" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('title')}</h3>
              <p className="text-xs text-white/30 mt-0.5">{t('description')}</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-xs font-medium text-white/50">{t('taxId')}</Label>
              <Input
                {...register('tax_id')}
                placeholder={t('taxIdPlaceholder')}
                className={inputClass}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium text-white/50">{t('businessName')}</Label>
              <Input
                {...register('business_name')}
                placeholder={t('businessNamePlaceholder')}
                className={inputClass}
              />
            </div>
          </div>

          {/* Address Section */}
          <div className="border-t border-white/[0.04] pt-5">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-3.5 w-3.5 text-white/25" />
              <span className="text-[11px] font-medium text-white/25 uppercase tracking-wider">{t('addressSection')}</span>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-white/50">{t('billingAddress')}</Label>
                <Input
                  {...register('billing_address')}
                  placeholder={t('billingAddressPlaceholder')}
                  className={inputClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-white/50">{t('billingCity')}</Label>
                  <Input
                    {...register('billing_city')}
                    placeholder={t('billingCityPlaceholder')}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-medium text-white/50">{t('billingCountry')}</Label>
                  <Input
                    {...register('billing_country')}
                    placeholder="EC"
                    maxLength={2}
                    className={`${inputClass} uppercase`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="border-t border-white/[0.04] pt-5">
            <div className="flex items-center gap-2 mb-4">
              <Phone className="h-3.5 w-3.5 text-white/25" />
              <span className="text-[11px] font-medium text-white/25 uppercase tracking-wider">{t('contactSection')}</span>
            </div>

            <div className="sm:max-w-[calc(50%-0.625rem)]">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-white/50">{t('billingPhone')}</Label>
                <Input
                  {...register('billing_phone')}
                  placeholder={t('billingPhonePlaceholder')}
                  className={inputClass}
                />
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
