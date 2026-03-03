import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma/client"

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id")

  if (!sessionId) {
    return NextResponse.redirect(new URL("/", req.url))
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const invoiceId = session.metadata?.invoice_id

    if (invoiceId && session.payment_status === "paid") {
      await prisma.invoice.update({
        where: { id: invoiceId },
        data: {
          status: "paid",
          paid_at: new Date(),
          stripe_payment_intent_id:
            typeof session.payment_intent === "string"
              ? session.payment_intent
              : session.payment_intent?.id ?? null,
        },
      })
    }

    // Redirect to dashboard invoices page
    const locale = req.cookies.get("NEXT_LOCALE")?.value || "es"
    return NextResponse.redirect(
      new URL(`/${locale}/dashboard/invoices`, req.url)
    )
  } catch {
    return NextResponse.redirect(new URL("/", req.url))
  }
}
