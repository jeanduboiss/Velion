'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'
import { Receipt, MessageSquare, Newspaper, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { updateNotificationPreferences } from '@/lib/actions/settings'

interface NotificationData {
  invoice_alerts: boolean
  ticket_alerts: boolean
  changelog_alerts: boolean
  report_frequency: string
}

interface ToggleRowProps {
  icon: React.ReactNode
  title: string
  description: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

function ToggleRow({ icon, title, description, checked, onCheckedChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-white/[0.04]">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-white/80">{title}</p>
          <p className="text-xs text-white/30 mt-0.5">{description}</p>
        </div>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}

export function NotificationsTab({ notifications }: { notifications: NotificationData | null }) {
  const t = useTranslations('dashboard.settings.notifications')
  const [saving, setSaving] = useState(false)
  const [invoiceAlerts, setInvoiceAlerts] = useState(notifications?.invoice_alerts ?? true)
  const [ticketAlerts, setTicketAlerts] = useState(notifications?.ticket_alerts ?? true)
  const [changelogAlerts, setChangelogAlerts] = useState(notifications?.changelog_alerts ?? false)
  const [reportFrequency, setReportFrequency] = useState(notifications?.report_frequency ?? 'none')

  const handleSave = async () => {
    setSaving(true)
    try {
      const formData = new FormData()
      formData.set('invoice_alerts', String(invoiceAlerts))
      formData.set('ticket_alerts', String(ticketAlerts))
      formData.set('changelog_alerts', String(changelogAlerts))
      formData.set('report_frequency', reportFrequency)
      const result = await updateNotificationPreferences(formData)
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
      <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6 space-y-1">
        <div className="mb-4">
          <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('title')}</h3>
          <p className="text-xs text-white/30 mt-1">{t('description')}</p>
        </div>

        <div className="divide-y divide-white/[0.04]">
          <ToggleRow
            icon={<Receipt className="h-4 w-4 text-white/40" />}
            title={t('invoiceAlerts.title')}
            description={t('invoiceAlerts.description')}
            checked={invoiceAlerts}
            onCheckedChange={setInvoiceAlerts}
          />

          <ToggleRow
            icon={<MessageSquare className="h-4 w-4 text-white/40" />}
            title={t('ticketAlerts.title')}
            description={t('ticketAlerts.description')}
            checked={ticketAlerts}
            onCheckedChange={setTicketAlerts}
          />

          <ToggleRow
            icon={<Newspaper className="h-4 w-4 text-white/40" />}
            title={t('changelogAlerts.title')}
            description={t('changelogAlerts.description')}
            checked={changelogAlerts}
            onCheckedChange={setChangelogAlerts}
          />

          {/* Report Frequency */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white/[0.04]">
                <BarChart3 className="h-4 w-4 text-white/40" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">{t('reportFrequency.title')}</p>
                <p className="text-xs text-white/30 mt-0.5">{t('reportFrequency.description')}</p>
              </div>
            </div>
            <Select value={reportFrequency} onValueChange={setReportFrequency}>
              <SelectTrigger className="w-[140px] bg-white/[0.03] border-white/[0.06] rounded-xl h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">{t('reportFrequency.none')}</SelectItem>
                <SelectItem value="weekly">{t('reportFrequency.weekly')}</SelectItem>
                <SelectItem value="monthly">{t('reportFrequency.monthly')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-white/[0.04]">
          <Button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="accent-gradient hover:brightness-110 text-white h-9 px-5 rounded-xl text-sm font-medium shadow-[0_0_20px_rgba(255,122,46,0.15)] mt-3"
          >
            {saving ? t('saving') : t('save')}
          </Button>
        </div>
      </div>
    </div>
  )
}
