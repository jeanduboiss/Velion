"use server"

import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma/client"
import { requireAdmin } from "@/lib/auth/permissions"
import { logAudit } from "@/lib/audit"

/**
 * Creates a Stripe Checkout session for an invoice.
 * Admin-only: generates a payment link that can be shared with the client.
 */
export async function createCheckoutSession(invoiceId: string) {
  const admin = await requireAdmin()

  const invoice = await prisma.invoice.findUnique({
    where: { id: invoiceId },
    include: {
      items: true,
      project: {
        select: { project_name: true, client: { select: { email: true } } },
      },
    },
  })

  if (!invoice) throw new Error("Invoice not found")
  if (invoice.status === "paid") throw new Error("Invoice already paid")

  const lineItems = invoice.items.map((item) => ({
    price_data: {
      currency: invoice.currency.toLowerCase(),
      product_data: {
        name: item.description,
      },
      unit_amount: Math.round(Number(item.unit_price) * 100),
    },
    quantity: Math.round(Number(item.quantity)),
  }))

  // Add tax as a separate line item if applicable
  if (Number(invoice.tax_amount) > 0) {
    lineItems.push({
      price_data: {
        currency: invoice.currency.toLowerCase(),
        product_data: {
          name: `Tax (${Number(invoice.tax_rate)}%)`,
        },
        unit_amount: Math.round(Number(invoice.tax_amount) * 100),
      },
      quantity: 1,
    })
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    customer_email: invoice.project.client?.email ?? undefined,
    metadata: {
      invoice_id: invoice.id,
      invoice_number: invoice.invoice_number,
    },
    success_url: `${siteUrl}/api/stripe/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/api/stripe/cancel?invoice_id=${invoice.id}`,
  })

  // Save checkout session info on the invoice
  await prisma.invoice.update({
    where: { id: invoiceId },
    data: {
      stripe_checkout_session_id: session.id,
      stripe_checkout_url: session.url,
      status: invoice.status === "draft" ? "sent" : invoice.status,
    },
  })

  await logAudit({
    userId: admin.id,
    action: "create",
    entityType: "stripe_checkout",
    entityId: invoiceId,
    metadata: { invoiceNumber: invoice.invoice_number, sessionId: session.id },
  })

  return { url: session.url, sessionId: session.id }
}

/**
 * Gets the Stripe payment status for an invoice
 */
export async function getStripePaymentStatus(invoiceId: string) {
  const invoice = await prisma.invoice.findUnique({
    where: { id: invoiceId },
    select: {
      stripe_checkout_session_id: true,
      stripe_checkout_url: true,
      stripe_payment_intent_id: true,
      status: true,
    },
  })

  if (!invoice) throw new Error("Invoice not found")

  return {
    hasCheckoutSession: !!invoice.stripe_checkout_session_id,
    checkoutUrl: invoice.stripe_checkout_url,
    paymentIntentId: invoice.stripe_payment_intent_id,
    status: invoice.status,
  }
}
