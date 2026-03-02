import { requireAdmin } from '@/lib/auth/permissions'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Users, Settings, TrendingUp } from 'lucide-react'
import { getTranslations, getLocale } from 'next-intl/server'

export default async function AdminPage() {
  try {
    const admin = await requireAdmin()
    const t = await getTranslations("admin")
    const locale = await getLocale()
    const dateLocale = locale === "es" ? "es-ES" : "en-US"

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-neutral-900 dark:text-white">{t("title")}</h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            {t("welcome")}{admin.full_name || admin.email}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/admin/users">
            <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer group bg-white dark:bg-neutral-800">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-brand-accent/10 p-3 rounded-full group-hover:bg-brand-accent/20 transition-colors">
                  <Users className="w-6 h-6 text-brand-accent" />
                </div>
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">{t("users.title")}</h2>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                {t("users.description")}
              </p>
            </div>
          </Link>

          <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer group bg-white dark:bg-neutral-800">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-brand-accent/10 p-3 rounded-full group-hover:bg-brand-accent/20 transition-colors">
                <Settings className="w-6 h-6 text-brand-accent" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">{t("settings.title")}</h2>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              {t("settings.description")}
            </p>
          </div>

          <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer group bg-white dark:bg-neutral-800">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-brand-accent/10 p-3 rounded-full group-hover:bg-brand-accent/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-brand-accent" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">{t("stats.title")}</h2>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              {t("stats.description")}
            </p>
          </div>
        </div>

        <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-6 bg-neutral-50 dark:bg-neutral-800">
          <h3 className="font-semibold mb-4 text-neutral-900 dark:text-white">{t("info.title")}</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-neutral-600 dark:text-neutral-400">{t("info.email")}</p>
              <p className="font-medium text-neutral-900 dark:text-white">{admin.email}</p>
            </div>
            <div>
              <p className="text-neutral-600 dark:text-neutral-400">{t("info.role")}</p>
              <p className="font-medium">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-accent/10 text-brand-accent">
                  {admin.role.toUpperCase()}
                </span>
              </p>
            </div>
            <div>
              <p className="text-neutral-600 dark:text-neutral-400">{t("info.id")}</p>
              <p className="font-mono text-xs text-neutral-900 dark:text-white">{admin.id}</p>
            </div>
            <div>
              <p className="text-neutral-600 dark:text-neutral-400">{t("info.createdAt")}</p>
              <p className="font-medium text-neutral-900 dark:text-white">
                {new Date(admin.created_at).toLocaleDateString(dateLocale)}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    redirect('/dashboard')
  }
}
