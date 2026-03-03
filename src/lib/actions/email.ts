"use server"

import { prisma } from "@/lib/prisma/client"
import { getResend } from "@/lib/resend"
import { requireAdmin } from "@/lib/auth/permissions"
import { logAudit } from "@/lib/audit"

// ─── Templates ───

export async function getTemplates() {
  await requireAdmin()
  return prisma.emailTemplate.findMany({
    orderBy: { updated_at: "desc" },
    include: { _count: { select: { campaigns: true } } },
  })
}

export async function getTemplate(id: string) {
  await requireAdmin()
  return prisma.emailTemplate.findUnique({ where: { id } })
}

export async function createTemplate(data: {
  name: string
  subject: string
  body_html: string
}) {
  const admin = await requireAdmin()

  const template = await prisma.emailTemplate.create({ data })

  await logAudit({
    userId: admin.id,
    action: "create",
    entityType: "email_template",
    entityId: template.id,
    metadata: { name: data.name },
  })

  return template
}

export async function updateTemplate(
  id: string,
  data: { name?: string; subject?: string; body_html?: string }
) {
  const admin = await requireAdmin()

  const template = await prisma.emailTemplate.update({
    where: { id },
    data,
  })

  await logAudit({
    userId: admin.id,
    action: "update",
    entityType: "email_template",
    entityId: id,
    metadata: { name: template.name },
  })

  return template
}

export async function deleteTemplate(id: string) {
  const admin = await requireAdmin()

  const template = await prisma.emailTemplate.delete({ where: { id } })

  await logAudit({
    userId: admin.id,
    action: "delete",
    entityType: "email_template",
    entityId: id,
    metadata: { name: template.name },
  })
}

// ─── Campaigns ───

export async function getCampaigns() {
  await requireAdmin()
  return prisma.emailCampaign.findMany({
    orderBy: { created_at: "desc" },
    include: {
      template: { select: { name: true } },
      _count: { select: { logs: true } },
    },
  })
}

export async function getCampaign(id: string) {
  await requireAdmin()
  return prisma.emailCampaign.findUnique({
    where: { id },
    include: {
      template: true,
      logs: { orderBy: { created_at: "desc" }, take: 100 },
    },
  })
}

export async function createCampaign(data: {
  template_id: string
  name: string
  subject: string
  recipient_filter: string
  scheduled_at?: string
}) {
  const admin = await requireAdmin()

  const campaign = await prisma.emailCampaign.create({
    data: {
      template_id: data.template_id,
      name: data.name,
      subject: data.subject,
      recipient_filter: data.recipient_filter,
      scheduled_at: data.scheduled_at ? new Date(data.scheduled_at) : null,
      status: data.scheduled_at ? "scheduled" : "draft",
    },
  })

  await logAudit({
    userId: admin.id,
    action: "create",
    entityType: "email_campaign",
    entityId: campaign.id,
    metadata: { name: data.name },
  })

  return campaign
}

export async function sendCampaign(campaignId: string) {
  const admin = await requireAdmin()
  const resend = getResend()

  const campaign = await prisma.emailCampaign.findUnique({
    where: { id: campaignId },
    include: { template: true },
  })

  if (!campaign) throw new Error("Campaign not found")
  if (campaign.status === "sent") throw new Error("Campaign already sent")

  // Get recipients based on filter
  const where =
    campaign.recipient_filter === "clients"
      ? { is_client: true, email: { not: null } }
      : campaign.recipient_filter === "admins"
        ? { role: "admin" as const, email: { not: null } }
        : { email: { not: null } }

  const recipients = await prisma.profile.findMany({
    where,
    select: { email: true },
  })

  // Mark as sending
  await prisma.emailCampaign.update({
    where: { id: campaignId },
    data: { status: "sending" },
  })

  let totalSent = 0
  let totalFailed = 0
  const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@velion.studio"

  for (const recipient of recipients) {
    if (!recipient.email) continue

    try {
      const result = await resend.emails.send({
        from: fromEmail,
        to: recipient.email,
        subject: campaign.subject,
        html: campaign.template.body_html,
      })

      await prisma.emailLog.create({
        data: {
          campaign_id: campaignId,
          to_email: recipient.email,
          subject: campaign.subject,
          status: "sent",
          resend_id: result.data?.id ?? null,
        },
      })
      totalSent++
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error"
      await prisma.emailLog.create({
        data: {
          campaign_id: campaignId,
          to_email: recipient.email,
          subject: campaign.subject,
          status: "failed",
          error: errorMsg,
        },
      })
      totalFailed++
    }
  }

  // Mark as sent
  await prisma.emailCampaign.update({
    where: { id: campaignId },
    data: {
      status: totalFailed > 0 && totalSent === 0 ? "failed" : "sent",
      sent_at: new Date(),
      total_sent: totalSent,
      total_failed: totalFailed,
    },
  })

  await logAudit({
    userId: admin.id,
    action: "create",
    entityType: "email_send",
    entityId: campaignId,
    metadata: { name: campaign.name, totalSent, totalFailed },
  })

  return { totalSent, totalFailed }
}

export async function getCampaignLogs(campaignId: string) {
  await requireAdmin()
  return prisma.emailLog.findMany({
    where: { campaign_id: campaignId },
    orderBy: { created_at: "desc" },
  })
}

// ─── Email Logs (all) ───

export async function getEmailLogs(filters?: { status?: string }) {
  await requireAdmin()
  return prisma.emailLog.findMany({
    where: filters?.status ? { status: filters.status } : {},
    orderBy: { created_at: "desc" },
    take: 200,
    include: {
      campaign: { select: { name: true } },
    },
  })
}

// ─── Utility: send single email (for system notifications) ───

export async function sendTransactionalEmail(data: {
  to: string
  subject: string
  html: string
}) {
  const resend = getResend()
  const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@velion.studio"

  const result = await resend.emails.send({
    from: fromEmail,
    to: data.to,
    subject: data.subject,
    html: data.html,
  })

  await prisma.emailLog.create({
    data: {
      to_email: data.to,
      subject: data.subject,
      status: "sent",
      resend_id: result.data?.id ?? null,
    },
  })

  return result
}
