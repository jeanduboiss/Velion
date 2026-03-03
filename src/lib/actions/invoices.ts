"use server"

import { prisma } from "@/lib/prisma/client"
import { getCurrentUserProfile, requireAdmin } from "@/lib/auth/permissions"
import { logAudit } from "@/lib/audit"

// ─── Generate invoice number: INV-YYYY-NNN ───

async function generateInvoiceNumber(): Promise<string> {
  const year = new Date().getFullYear()
  const prefix = `INV-${year}-`

  const last = await prisma.invoice.findFirst({
    where: { invoice_number: { startsWith: prefix } },
    orderBy: { invoice_number: "desc" },
  })

  const nextNum = last
    ? parseInt(last.invoice_number.replace(prefix, ""), 10) + 1
    : 1

  return `${prefix}${String(nextNum).padStart(3, "0")}`
}

// ─── Admin: CRUD ───

export async function getAdminInvoices(filters?: {
  status?: string
  projectId?: string
}) {
  await requireAdmin()

  return prisma.invoice.findMany({
    where: {
      ...(filters?.status && filters.status !== "all"
        ? { status: filters.status }
        : {}),
      ...(filters?.projectId && filters.projectId !== "all"
        ? { project_id: filters.projectId }
        : {}),
    },
    include: {
      project: { select: { id: true, project_name: true } },
      items: true,
    },
    orderBy: { created_at: "desc" },
  })
}

export async function getInvoice(id: string) {
  return prisma.invoice.findUnique({
    where: { id },
    include: {
      project: { select: { id: true, project_name: true, client_id: true } },
      items: true,
    },
  })
}

export async function createInvoice(data: {
  project_id: string
  issue_date: string
  due_date: string
  currency?: string
  tax_rate?: number
  notes?: string
  items: { description: string; quantity: number; unit_price: number }[]
}) {
  const admin = await requireAdmin()

  const invoiceNumber = await generateInvoiceNumber()

  const items = data.items.map((item) => ({
    description: item.description,
    quantity: item.quantity,
    unit_price: item.unit_price,
    amount: item.quantity * item.unit_price,
  }))

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const taxRate = data.tax_rate ?? 0
  const taxAmount = subtotal * (taxRate / 100)
  const total = subtotal + taxAmount

  const invoice = await prisma.invoice.create({
    data: {
      project_id: data.project_id,
      invoice_number: invoiceNumber,
      issue_date: new Date(data.issue_date),
      due_date: new Date(data.due_date),
      currency: data.currency ?? "USD",
      subtotal,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      total,
      notes: data.notes ?? null,
      items: {
        create: items,
      },
    },
  })

  await logAudit({
    userId: admin.id,
    action: "create",
    entityType: "invoice",
    entityId: invoice.id,
    metadata: { invoiceNumber, total: String(total) },
  })

  return invoice
}

export async function updateInvoice(
  id: string,
  data: {
    issue_date?: string
    due_date?: string
    currency?: string
    tax_rate?: number
    notes?: string
    items?: { description: string; quantity: number; unit_price: number }[]
  }
) {
  const admin = await requireAdmin()

  let updateData: Record<string, unknown> = {}

  if (data.issue_date) updateData.issue_date = new Date(data.issue_date)
  if (data.due_date) updateData.due_date = new Date(data.due_date)
  if (data.currency) updateData.currency = data.currency
  if (data.notes !== undefined) updateData.notes = data.notes || null

  if (data.items) {
    const items = data.items.map((item) => ({
      description: item.description,
      quantity: item.quantity,
      unit_price: item.unit_price,
      amount: item.quantity * item.unit_price,
    }))

    const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
    const taxRate = data.tax_rate ?? 0
    const taxAmount = subtotal * (taxRate / 100)
    const total = subtotal + taxAmount

    // Delete old items and create new ones
    await prisma.invoiceItem.deleteMany({ where: { invoice_id: id } })

    updateData = {
      ...updateData,
      subtotal,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      total,
      items: { create: items },
    }
  }

  const invoice = await prisma.invoice.update({
    where: { id },
    data: updateData,
  })

  await logAudit({
    userId: admin.id,
    action: "update",
    entityType: "invoice",
    entityId: id,
    metadata: { invoiceNumber: invoice.invoice_number },
  })

  return invoice
}

export async function updateInvoiceStatus(
  id: string,
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled"
) {
  const admin = await requireAdmin()

  const invoice = await prisma.invoice.update({
    where: { id },
    data: {
      status,
      ...(status === "paid" ? { paid_at: new Date() } : {}),
    },
  })

  await logAudit({
    userId: admin.id,
    action: "update",
    entityType: "invoice",
    entityId: id,
    metadata: { status, invoiceNumber: invoice.invoice_number },
  })

  return invoice
}

export async function deleteInvoice(id: string) {
  const admin = await requireAdmin()

  const invoice = await prisma.invoice.delete({ where: { id } })

  await logAudit({
    userId: admin.id,
    action: "delete",
    entityType: "invoice",
    entityId: id,
    metadata: { invoiceNumber: invoice.invoice_number },
  })
}

// ─── Client: view own invoices ───

export async function getClientInvoices() {
  const profile = await getCurrentUserProfile()
  if (!profile) throw new Error("Unauthorized")

  if (profile.role === "admin") {
    return prisma.invoice.findMany({
      include: {
        project: { select: { id: true, project_name: true } },
        items: true,
      },
      orderBy: { created_at: "desc" },
    })
  }

  const projects = await prisma.clientProject.findMany({
    where: { client_id: profile.id },
    select: { id: true },
  })

  return prisma.invoice.findMany({
    where: {
      project_id: { in: projects.map((p) => p.id) },
      status: { not: "draft" },
    },
    include: {
      project: { select: { id: true, project_name: true } },
      items: true,
    },
    orderBy: { created_at: "desc" },
  })
}
