"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createCampaign } from "@/lib/actions/email"

interface TemplateData {
  id: string
  name: string
  subject: string
}

export function NewCampaignClient({
  templates,
  locale,
}: {
  templates: TemplateData[]
  locale: string
}) {
  const t = useTranslations("admin.email")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [name, setName] = useState("")
  const [templateId, setTemplateId] = useState("")
  const [subject, setSubject] = useState("")
  const [recipientFilter, setRecipientFilter] = useState("all")

  function onTemplateChange(id: string) {
    setTemplateId(id)
    const tmpl = templates.find((t) => t.id === id)
    if (tmpl && !subject) setSubject(tmpl.subject)
  }

  function handleCreate() {
    startTransition(async () => {
      await createCampaign({
        template_id: templateId,
        name,
        subject,
        recipient_filter: recipientFilter,
      })
      router.push(`/${locale}/dashboard/admin/email`)
      router.refresh()
    })
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href={`/${locale}/dashboard/admin/email`}
          className="text-white/40 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-xl md:text-2xl font-title font-black tracking-tight text-white">
            {t("newCampaign")}
          </h1>
          <p className="text-white/40 text-sm">{t("newCampaignDescription")}</p>
        </div>
      </div>

      {/* Form */}
      <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-xl p-4 sm:p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-5">
        <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <div>
          <Label className="text-white/60 text-xs">{t("campaignName")}</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1"
            placeholder="March 2026 Newsletter"
          />
        </div>

        <div>
          <Label className="text-white/60 text-xs">{t("selectTemplate")}</Label>
          <Select value={templateId} onValueChange={onTemplateChange}>
            <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1">
              <SelectValue placeholder={t("selectTemplate")} />
            </SelectTrigger>
            <SelectContent>
              {templates.map((tmpl) => (
                <SelectItem key={tmpl.id} value={tmpl.id}>
                  {tmpl.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-white/60 text-xs">{t("campaignSubject")}</Label>
          <Input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1"
            placeholder="Check out what's new!"
          />
        </div>

        <div>
          <Label className="text-white/60 text-xs">{t("recipientFilter")}</Label>
          <Select value={recipientFilter} onValueChange={setRecipientFilter}>
            <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05] text-white mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("filterAll")}</SelectItem>
              <SelectItem value="clients">{t("filterClients")}</SelectItem>
              <SelectItem value="admins">{t("filterAdmins")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="ghost"
            asChild
            className="text-white/40"
          >
            <Link href={`/${locale}/dashboard/admin/email`}>
              {t("cancel")}
            </Link>
          </Button>
          <Button
            onClick={handleCreate}
            disabled={isPending || !name || !templateId || !subject}
            className="accent-gradient hover:brightness-110 text-white"
          >
            {isPending ? "..." : t("createCampaign")}
          </Button>
        </div>
      </div>
    </div>
  )
}
