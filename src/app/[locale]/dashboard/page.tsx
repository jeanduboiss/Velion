import { redirect } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import {
  Users,
  UserPlus,
  Building2,
  Layers,
  Compass,
  Heart,
  UserCog,
  ShieldCheck,
  Settings,
  BarChart3,
} from 'lucide-react'

import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { getAdminStats } from '@/lib/actions/stats'
import { WelcomeSection } from '@/components/dashboard/welcome-section'
import { StatCard } from '@/components/dashboard/stat-card'

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getCurrentUserProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const t = await getTranslations({ locale, namespace: 'dashboard' })
  const isAdmin = profile.role === 'admin'

  let stats: Awaited<ReturnType<typeof getAdminStats>> | null = null
  if (isAdmin) {
    try {
      stats = await getAdminStats()
    } catch {
      // If stats fail, we still render the page without them
      stats = null
    }
  }

  const quickLinks = [
    {
      href: `/${locale}/dashboard/demos`,
      icon: Compass,
      title: t('sidebar.demos'),
      description: t('overview.quickLinks.demos'),
    },
    {
      href: `/${locale}/dashboard/my-demos`,
      icon: Heart,
      title: t('sidebar.myDemos'),
      description: t('overview.quickLinks.myDemos'),
    },
    {
      href: `/${locale}/dashboard/profile`,
      icon: UserCog,
      title: t('sidebar.profile'),
      description: t('overview.quickLinks.profile'),
    },
  ]

  const adminLinks = [
    {
      href: `/${locale}/dashboard/admin/users`,
      icon: ShieldCheck,
      title: t('sidebar.users'),
      description: t('overview.quickLinks.users'),
    },
    {
      href: `/${locale}/dashboard/admin/config`,
      icon: Settings,
      title: t('sidebar.config'),
      description: t('overview.quickLinks.config'),
    },
    {
      href: `/${locale}/dashboard/admin/stats`,
      icon: BarChart3,
      title: t('sidebar.stats'),
      description: t('overview.quickLinks.stats'),
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <WelcomeSection profile={profile} />

      {/* Admin Stats */}
      {isAdmin && stats && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title={t('overview.stats.totalUsers')}
            value={stats.totalUsers}
            icon={Users}
          />
          <StatCard
            title={t('overview.stats.newThisMonth')}
            value={stats.newThisMonth}
            icon={UserPlus}
          />
          <StatCard
            title={t('overview.stats.activeClients')}
            value={stats.activeClients}
            icon={Building2}
          />
          <StatCard
            title={t('overview.stats.totalDemos')}
            value={stats.totalDemos}
            icon={Layers}
          />
        </section>
      )}

      {/* Quick Links */}
      <section>
        <h2 className="text-lg font-title font-bold text-white mb-4">
          {t('overview.quickLinks.title')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-5 hover:border-[#ff7a2e]/30 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] group-hover:bg-[#ff7a2e]/10 transition-colors">
                    <link.icon className="h-5 w-5 text-white/40 group-hover:text-[#ffaa33] transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {link.title}
                    </p>
                    <p className="text-xs text-white/30 mt-1 leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {isAdmin &&
            adminLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-5 hover:border-[#ff7a2e]/30 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] group-hover:bg-[#ff7a2e]/10 transition-colors">
                      <link.icon className="h-5 w-5 text-white/40 group-hover:text-[#ffaa33] transition-colors" />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">
                        {link.title}
                      </p>
                      <p className="text-xs text-white/30 mt-1 leading-relaxed">
                        {link.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
