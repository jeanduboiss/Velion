import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react'

import { requireAdmin } from '@/lib/auth/permissions'
import { getAdminDemos } from '@/lib/actions/demo-admin'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DemoDeleteButton } from './demo-delete-button'

export default async function AdminDemosPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const t = await getTranslations({ locale, namespace: 'admin.manageDemos' })
  const demos = await getAdminDemos()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
            {t('title')}
          </h1>
          <p className="text-white/40 mt-2 leading-relaxed text-sm">
            {t('description')}
          </p>
        </div>
        <Button asChild className="accent-gradient hover:brightness-110 text-white font-semibold">
          <Link href={`/${locale}/dashboard/admin/demos/new`}>
            <Plus className="h-4 w-4 mr-2" />
            {t('create')}
          </Link>
        </Button>
      </div>

      {/* Demos list */}
      {demos.length === 0 ? (
        <div className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-12 text-center">
          <p className="text-white/40">{t('noDemos')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {demos.map((demo) => {
            const title =
              demo.title && typeof demo.title === 'object'
                ? (demo.title as Record<string, string>)[locale] ||
                  (demo.title as Record<string, string>)['es'] ||
                  demo.slug
                : demo.slug

            return (
              <div
                key={demo.id}
                className="bg-[#16181f] border border-white/[0.06] rounded-2xl p-5 flex items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-white font-semibold truncate">{title}</h3>
                    {demo.is_published ? (
                      <Badge
                        variant="outline"
                        className="border-[#ff7a2e]/30 accent-gradient-text text-[10px] shrink-0"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Published
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-white/10 text-white/30 text-[10px] shrink-0"
                      >
                        <EyeOff className="h-3 w-3 mr-1" />
                        Draft
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-1.5 text-xs text-white/30">
                    <span className="font-mono">{demo.slug}</span>
                    <span>{demo.industry}</span>
                    <span>#{demo.sort_order}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="text-white/40 hover:text-white hover:bg-white/[0.06]"
                  >
                    <Link href={`/${locale}/dashboard/admin/demos/${demo.id}`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <DemoDeleteButton
                    demoId={demo.id}
                    confirmMessage={t('confirmDelete')}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
