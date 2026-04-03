'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { cn } from '@/lib/utils'

interface AdminViewButtonProps {
  /** Destination. Defaults to /dashboard/admin */
  href?: string
  /** Compact pill style (default) vs expanded card strip */
  variant?: 'pill' | 'strip'
  className?: string
}

/**
 * Visible only to admins. Render conditionally from the parent
 * after checking `isAdmin()` server-side.
 *
 * Usage in a server component:
 *   const admin = await isAdmin()
 *   {admin && <AdminViewButton />}
 *
 * For `variant="strip"`, place it inside the dashboard layout header
 * so it appears as a top banner across all pages.
 */
export function AdminViewButton({
  href,
  variant = 'pill',
  className,
}: AdminViewButtonProps) {
  const params = useParams()
  const locale = (params.locale as string) || 'es'
  const destination = href ?? `/${locale}/dashboard/admin`
  const t = useTranslations('admin.viewButton')

  if (variant === 'strip') {
    return (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          'flex items-center justify-between px-4 py-2.5',
          'border-b border-[#ff5500]/15 bg-[#ff5500]/[0.04]',
          className
        )}
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-[#ff5500]" />
          <span className="text-[11px] font-medium text-white/60">
            {t('stripLabel')}
          </span>
        </div>
        <Link
          href={destination}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#ff7a2e] hover:text-[#ff5500] transition-colors"
        >
          {t('stripCta')}
          <span className="text-[10px]">→</span>
        </Link>
      </motion.div>
    )
  }

  // Default: pill
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn('inline-flex', className)}
    >
      <Link
        href={destination}
        className={cn(
          'group inline-flex items-center gap-2',
          'px-3.5 py-2 rounded-full text-[11px] font-semibold',
          'border border-[#ff5500]/20 bg-[#ff5500]/[0.07]',
          'text-[#ff7a2e] hover:text-white',
          'hover:bg-[#ff5500]/[0.15] hover:border-[#ff5500]/35',
          'transition-all duration-200',
          'hover:shadow-[0_0_16px_rgba(255,85,0,0.18)]'
        )}
      >
        <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
        <span>{t('pillLabel')}</span>
        {/* Animated dot — signals it's a live admin area */}
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#ff5500] opacity-60 animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
        </span>
      </Link>
    </motion.div>
  )
}
