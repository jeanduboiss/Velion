'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import type { ProfileWithRole } from '@/lib/auth/types'

interface WelcomeSectionProps {
  profile: ProfileWithRole
}

function getGreetingKey(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours()
  if (hour < 12) return 'morning'
  if (hour < 18) return 'afternoon'
  return 'evening'
}

export function WelcomeSection({ profile }: WelcomeSectionProps) {
  const t = useTranslations('dashboard')
  const greetingKey = getGreetingKey()
  const displayName = profile.full_name || profile.email || ''

  return (
    <div className="pt-4 pb-2">
      <motion.h1
        className="text-4xl md:text-5xl font-title font-black tracking-tight text-white leading-none"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {t(`greeting.${greetingKey}`)}, {displayName}
      </motion.h1>
      <motion.p
        className="text-white/30 mt-3 text-base leading-relaxed"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {t('overview.subtitle')}
      </motion.p>
    </div>
  )
}
