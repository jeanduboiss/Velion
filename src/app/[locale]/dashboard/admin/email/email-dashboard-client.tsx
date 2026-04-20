"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { useParams, useRouter } from "next/navigation"
import { useTransition } from "react"
import {
  Mail,
  FileText,
  Send,
  Plus,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { sendCampaign } from "@/lib/actions/email"
import { toast } from "sonner"

interface TemplateData {
  id: string
  name: string
  subject: string
  created_at: string
  _count: { campaigns: number }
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
  template: { name: string }
  _count: { logs: number }
}

const STATUS_ICON: Record<string, React.ElementType> = {
  draft: Clock,
  scheduled: Clock,
  sending: Send,
  sent: CheckCircle2,
  failed: AlertCircle,
}

const STATUS_COLOR: Record<string, string> = {
  draft: "border-zinc-500/30 text-zinc-400",
  scheduled: "border-[#ff7a2e]/30 text-[#ff7a2e]",
  sending: "border-yellow-500/30 text-yellow-400",
  sent: "border-emerald-500/30 text-emerald-400",
  failed: "border-red-500/30 text-red-400",
}

export function EmailDashboardClient({
  campaigns,
  templates,
  locale,
}: {
  campaigns: CampaignData[]
  templates: TemplateData[]
  locale: string
}) {
  const t = useTranslations("admin.email")
  const params = useParams()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const basePath = `/${locale}/dashboard/admin/email`

  const totalSent = campaigns.reduce((sum, c) => sum + c.total_sent, 0)
  const totalFailed = campaigns.reduce((sum, c) => sum + c.total_failed, 0)

  function handleSend(campaignId: string) {
    startTransition(async () => {
      try {
        const result = await sendCampaign(campaignId)
        if (result.totalSent > 0 && result.totalFailed === 0) {
          toast.success(t('sendSuccess', { count: result.totalSent }))
        } else if (result.totalSent > 0 && result.totalFailed > 0) {
          toast.warning(t('sendPartial', { sent: result.totalSent, failed: result.totalFailed }))
        } else {
          toast.error(t('sendFailed'))
          return
        }
        router.refresh()
      } catch {
        toast.error(t('sendFailed'))
      }
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-title font-black tracking-tight text-white">
            {t("title")}
          </h1>
          <p className="text-white/40 text-sm mt-1">{t("description")}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild className="border-white/[0.05]">
            <Link href={`${basePath}/templates`}>
              <FileText className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">{t("templates")}</span>
            </Link>
          </Button>
          <Button asChild className="accent-gradient hover:brightness-110 text-white">
            <Link href={`${basePath}/campaigns/new`}>
              <Plus className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">{t("newCampaign")}</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <Card className="relative overflow-hidden bg-[#141414] border-white/[0.05] shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statTemplates")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-white">{templates.length}</p>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden bg-[#141414] border-white/[0.05] shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statCampaigns")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-white">{campaigns.length}</p>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden bg-[#141414] border-white/[0.05] shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statSent")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-emerald-400">{totalSent}</p>
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden bg-[#141414] border-white/[0.05] shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statFailed")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-400">{totalFailed}</p>
          </CardContent>
        </Card>
      </div>

      {/* Campaigns table */}
      <div>
        <h2 className="text-lg font-title font-bold text-white mb-4">
          {t("recentCampaigns")}
        </h2>
        {campaigns.length === 0 ? (
          <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
            <Mail className="h-10 w-10 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">{t("noCampaigns")}</p>
          </div>
        ) : (
          <div className="bg-black/40 backdrop-blur-xl border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
            <Table>
              <TableHeader>
                <TableRow className="border-white/[0.05] hover:bg-transparent bg-black/20">
                  <TableHead className="text-white/35">{t("colName")}</TableHead>
                  <TableHead className="hidden sm:table-cell text-white/35">{t("colTemplate")}</TableHead>
                  <TableHead className="text-white/35">{t("colStatus")}</TableHead>
                  <TableHead className="hidden md:table-cell text-white/35">{t("colRecipients")}</TableHead>
                  <TableHead className="hidden sm:table-cell text-white/35 text-right">
                    {t("colSent")}
                  </TableHead>
                  <TableHead className="text-white/35 text-right">
                    {t("colActions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((c) => {
                  const StatusIcon = STATUS_ICON[c.status] ?? Clock
                  return (
                    <TableRow key={c.id} className="border-white/[0.05]">
                      <TableCell>
                        <Link
                          href={`${basePath}/campaigns/${c.id}`}
                          className="text-white font-medium hover:text-[#ffaa33] transition-colors"
                        >
                          {c.name}
                        </Link>
                        <p className="text-xs text-white/30 mt-0.5">
                          {c.subject}
                        </p>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-white/40 text-sm">
                        {c.template.name}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`text-[10px] gap-1 ${STATUS_COLOR[c.status] ?? ""}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {t(
                            `status${c.status.charAt(0).toUpperCase() + c.status.slice(1)}` as Parameters<typeof t>[0]
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-white/40 text-sm capitalize">
                        {t(
                          `filter${c.recipient_filter.charAt(0).toUpperCase() + c.recipient_filter.slice(1)}` as Parameters<typeof t>[0]
                        )}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-right text-white/60 text-sm">
                        {c.total_sent}
                        {c.total_failed > 0 && (
                          <span className="text-red-400 ml-1">
                            ({c.total_failed} failed)
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {c.status === "draft" && (
                          <Button
                            size="sm"
                            onClick={() => handleSend(c.id)}
                            disabled={isPending}
                            className="accent-gradient hover:brightness-110 text-white text-xs"
                          >
                            <Send className="h-3 w-3 mr-1" />
                            {t("send")}
                          </Button>
                        )}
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
