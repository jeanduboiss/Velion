'use client'

import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('errors')

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto text-center space-y-6">
        <h2 className="text-2xl font-bold text-white">{t('somethingWrong')}</h2>
        <p className="text-zinc-400 text-sm">
          {error.message || t('unexpected')}
        </p>
        <Button onClick={reset} variant="outline">
          {t('retry')}
        </Button>
      </div>
    </div>
  )
}
