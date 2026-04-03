"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { ArrowLeft, Send, CheckCircle2, XCircle, Clock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { sendCampaign } from "@/lib/actions/email"

interface LogData {
  id: string
  to_email: string
  subject: string
  status: string
  resend_id: string | null
  error: string | null
  created_at: string
}

interface CampaignData {
  id: string
  name: string
  subject: string
  status: string
  recipient_filter: string
  total_sent: number
  total_failed: number
  sent_at: string | null
  created_at: string
  template: {
    id: string
    name: string
    subject: string
    body_html: string
  }
  logs: LogData[]
}

const LOG_STATUS_ICON: Record<string, React.ElementType> = {
  sent: CheckCircle2,
  delivered: CheckCircle2,
  bounced: XCircle,
  failed: XCircle,
}

const LOG_STATUS_COLOR: Record<string, string> = {
  sent: "text-emerald-400",
  delivered: "text-emerald-400",
  bounced: "text-yellow-400",
  failed: "text-red-400",
}

export function CampaignDetailClient({
  campaign,
  locale,
}: {
  campaign: CampaignData
  locale: string
}) {
  const t = useTranslations("admin.email")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleSend() {
    startTransition(async () => {
      await sendCampaign(campaign.id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/${locale}/dashboard/admin/email`}
            className="text-white/40 hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0">
            <h1 className="text-xl md:text-2xl font-title font-black tracking-tight text-white truncate">
              {campaign.name}
            </h1>
            <p className="text-white/40 text-sm truncate">{campaign.subject}</p>
          </div>
        </div>
        {campaign.status === "draft" && (
          <Button
            onClick={handleSend}
            disabled={isPending}
            className="accent-gradient hover:brightness-110 text-white"
          >
            <Send className="h-4 w-4 mr-2" />
            {isPending ? t("sending") : t("sendNow")}
          </Button>
        )}
      </div>

      {/* Info cards */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <p className="text-xs text-white/40">{t("colStatus")}</p>
          <p className="text-white font-medium mt-1 capitalize">
            {t(
              `status${campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}` as Parameters<typeof t>[0]
            )}
          </p>
        </div>
        <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <p className="text-xs text-white/40">{t("colRecipients")}</p>
          <p className="text-white font-medium mt-1 capitalize">
            {t(
              `filter${campaign.recipient_filter.charAt(0).toUpperCase() + campaign.recipient_filter.slice(1)}` as Parameters<typeof t>[0]
            )}
          </p>
        </div>
        <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <p className="text-xs text-white/40">{t("statSent")}</p>
          <p className="text-emerald-400 font-bold text-xl mt-1">
            {campaign.total_sent}
          </p>
        </div>
        <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <p className="text-xs text-white/40">{t("statFailed")}</p>
          <p className="text-red-400 font-bold text-xl mt-1">
            {campaign.total_failed}
          </p>
        </div>
      </div>

      {/* Template */}
      <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <p className="text-xs text-white/40 mb-2">{t("colTemplate")}</p>
        <p className="text-white font-medium">{campaign.template.name}</p>
      </div>

      {/* Logs */}
      <div>
        <h2 className="text-lg font-title font-bold text-white mb-4">
          {t("deliveryLogs")}
        </h2>
        {campaign.logs.length === 0 ? (
          <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-8 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
            <Clock className="h-8 w-8 text-white/20 mx-auto mb-2" />
            <p className="text-white/40 text-sm">{t("noLogs")}</p>
          </div>
        ) : (
          <div className="bg-black/40 backdrop-blur-xl border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
            <Table>
              <TableHeader>
                <TableRow className="border-white/[0.05] hover:bg-transparent bg-black/20">
                  <TableHead className="text-white/35">{t("logEmail")}</TableHead>
                  <TableHead className="text-white/35">{t("logStatus")}</TableHead>
                  <TableHead className="hidden md:table-cell text-white/35">{t("logResendId")}</TableHead>
                  <TableHead className="hidden sm:table-cell text-white/35">{t("logDate")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaign.logs.map((log) => {
                  const Icon = LOG_STATUS_ICON[log.status] ?? Clock
                  const color = LOG_STATUS_COLOR[log.status] ?? "text-white/40"
                  return (
                    <TableRow key={log.id} className="border-white/[0.05]">
                      <TableCell className="text-white text-sm">
                        {log.to_email}
                      </TableCell>
                      <TableCell>
                        <span className={`flex items-center gap-1.5 text-sm ${color}`}>
                          <Icon className="h-3.5 w-3.5" />
                          {log.status}
                        </span>
                        {log.error && (
                          <p className="text-xs text-red-400/60 mt-0.5">
                            {log.error}
                          </p>
                        )}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-white/30 text-xs font-mono">
                        {log.resend_id ?? "-"}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-white/40 text-xs">
                        {new Date(log.created_at).toLocaleString(locale)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  )
}
