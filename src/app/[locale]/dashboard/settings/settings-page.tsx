'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import {
  User,
  Shield,
  SlidersHorizontal,
  Receipt,
  Bell,
} from 'lucide-react'
import type { ProfileWithRole } from '@/lib/auth/types'
import { ProfileTab } from './tabs/profile-tab'
import { SecurityTab } from './tabs/security-tab'
import { PreferencesTab } from './tabs/preferences-tab'
import { BillingTab } from './tabs/billing-tab'
import { NotificationsTab } from './tabs/notifications-tab'

interface BillingData {
  id: string
  profile_id: string
  tax_id: string | null
  business_name: string | null
  billing_address: string | null
  billing_city: string | null
  billing_country: string | null
  billing_phone: string | null
}

interface NotificationData {
  id: string
  profile_id: string
  invoice_alerts: boolean
  ticket_alerts: boolean
  changelog_alerts: boolean
  report_frequency: string
}

interface SettingsPageProps {
  profile: ProfileWithRole
  billing: BillingData | null
  notifications: NotificationData | null
  showClientTabs: boolean
  locale: string
}

type TabValue = 'profile' | 'security' | 'preferences' | 'billing' | 'notifications'

interface NavItem {
  value: TabValue
  labelKey: string
  icon: typeof User
  clientOnly?: boolean
}

const navItems: NavItem[] = [
  { value: 'profile', labelKey: 'tabs.profile', icon: User },
  { value: 'security', labelKey: 'tabs.security', icon: Shield },
  { value: 'preferences', labelKey: 'tabs.preferences', icon: SlidersHorizontal },
  { value: 'billing', labelKey: 'tabs.billing', icon: Receipt, clientOnly: true },
  { value: 'notifications', labelKey: 'tabs.notifications', icon: Bell, clientOnly: true },
]

export function SettingsPage({
  profile,
  billing,
  notifications,
  showClientTabs,
  locale,
}: SettingsPageProps) {
  const t = useTranslations('dashboard.settings')
  const [activeTab, setActiveTab] = useState<TabValue>('profile')

  const visibleItems = navItems.filter(
    (item) => !item.clientOnly || showClientTabs
  )

  const navButtons = visibleItems.map((item) => {
    const Icon = item.icon
    const isActive = activeTab === item.value
    return (
      <button
        key={item.value}
        onClick={() => setActiveTab(item.value)}
        className={`
          group relative flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left
          ${isActive
            ? 'text-white bg-white/[0.06]'
            : 'text-white/40 hover:text-white/70 hover:bg-white/[0.03]'
          }
        `}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full accent-gradient" />
        )}
        <Icon className={`h-4 w-4 shrink-0 transition-colors ${isActive ? 'accent-gradient-text' : 'text-white/30 group-hover:text-white/50'}`} />
        {t(item.labelKey)}
      </button>
    )
  })

  const tabContent = (
    <>
      {activeTab === 'profile' && <ProfileTab profile={profile} />}
      {activeTab === 'security' && <SecurityTab locale={locale} />}
      {activeTab === 'preferences' && <PreferencesTab profile={profile} locale={locale} />}
      {activeTab === 'billing' && showClientTabs && <BillingTab billing={billing} />}
      {activeTab === 'notifications' && showClientTabs && <NotificationsTab notifications={notifications} />}
    </>
  )

  return (
    <>
      {/* Mobile */}
      <div className="lg:hidden -mx-1 mb-4">
        <div className="flex gap-1 overflow-x-auto pb-2 px-1 scrollbar-none">
          {visibleItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.value
            return (
              <button
                key={item.value}
                onClick={() => setActiveTab(item.value)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0
                  ${isActive
                    ? 'accent-gradient text-white'
                    : 'bg-white/[0.04] text-white/40 hover:text-white/60 hover:bg-white/[0.06]'
                  }
                `}
              >
                <Icon className="h-3.5 w-3.5" />
                {t(item.labelKey)}
              </button>
            )
          })}
        </div>
        {tabContent}
      </div>

      {/* Desktop */}
      <div className="hidden lg:flex gap-8">
        <div className="w-52 shrink-0">
          <div className="space-y-1">
            {navButtons}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          {tabContent}
        </div>
      </div>
    </>
  )
}
