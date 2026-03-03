import { redirect } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { ExternalLink } from "lucide-react"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import { getSiteConfig } from "@/lib/actions/config"

export default async function MetricsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const config = await getSiteConfig()
  const t = await getTranslations({ locale, namespace: "dashboard.metrics" })

  if (!config.clarity_project_id) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
            {t("title")}
          </h1>
          <p className="text-white/40 mt-2 leading-relaxed text-sm">
            {t("description")}
          </p>
        </div>
        <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
          <p className="text-white/40">{t("notConfigured")}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-title font-black tracking-tight text-white">
            {t("title")}
          </h1>
          <p className="text-white/40 mt-2 leading-relaxed text-sm">
            {t("description")}
          </p>
        </div>
        <a
          href={`https://clarity.microsoft.com/projects/view/${config.clarity_project_id}/dashboard`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm accent-gradient-text hover:text-[#ffaa33]/80 transition-colors"
        >
          {t("openClarity")}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="bg-[#16181f] border border-white/[0.06] rounded-xl overflow-hidden">
        <iframe
          src={`https://clarity.microsoft.com/projects/view/${config.clarity_project_id}/dashboard`}
          className="w-full h-[700px] border-0"
          title="Microsoft Clarity Dashboard"
        />
      </div>

      <p className="text-xs text-white/30 text-center">
        {t("poweredBy")}
      </p>
    </div>
  )
}
