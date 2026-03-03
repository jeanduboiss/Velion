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
  scheduled: "border-blue-500/30 text-blue-400",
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
      await sendCampaign(campaignId)
      router.refresh()
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-title font-black tracking-tight text-white">
            {t("title")}
          </h1>
          <p className="text-white/40 text-sm mt-1">{t("description")}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild className="border-white/[0.06]">
            <Link href={`${basePath}/templates`}>
              <FileText className="h-4 w-4 mr-2" />
              {t("templates")}
            </Link>
          </Button>
          <Button asChild className="accent-gradient hover:brightness-110 text-white">
            <Link href={`${basePath}/campaigns/new`}>
              <Plus className="h-4 w-4 mr-2" />
              {t("newCampaign")}
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-[#16181f] border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statTemplates")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-white">{templates.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#16181f] border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statCampaigns")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-white">{campaigns.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#16181f] border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardDescription className="text-white/40 text-xs">
              {t("statSent")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-emerald-400">{totalSent}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#16181f] border-white/[0.06]">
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
          <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
            <Mail className="h-10 w-10 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">{t("noCampaigns")}</p>
          </div>
        ) : (
          <div className="rounded-xl border border-white/[0.06] bg-[#16181f] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-white/[0.06] hover:bg-transparent">
                  <TableHead className="text-white/50">{t("colName")}</TableHead>
                  <TableHead className="text-white/50">{t("colTemplate")}</TableHead>
                  <TableHead className="text-white/50">{t("colStatus")}</TableHead>
                  <TableHead className="text-white/50">{t("colRecipients")}</TableHead>
                  <TableHead className="text-white/50 text-right">
                    {t("colSent")}
                  </TableHead>
                  <TableHead className="text-white/50 text-right">
                    {t("colActions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((c) => {
                  const StatusIcon = STATUS_ICON[c.status] ?? Clock
                  return (
                    <TableRow key={c.id} className="border-white/[0.06]">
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
                      <TableCell className="text-white/40 text-sm">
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
                      <TableCell className="text-white/40 text-sm capitalize">
                        {t(
                          `filter${c.recipient_filter.charAt(0).toUpperCase() + c.recipient_filter.slice(1)}` as Parameters<typeof t>[0]
                        )}
                      </TableCell>
                      <TableCell className="text-right text-white/60 text-sm">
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
