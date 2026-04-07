import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUserProfile } from '@/lib/auth/permissions'
import { prisma } from '@/lib/prisma/client'

const CULQI_API = 'https://api.culqi.com/v2'

export async function POST(req: NextRequest) {
  try {
    const profile = await getCurrentUserProfile()
    if (!profile) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { token, invoiceId, email } = await req.json() as {
      token: string
      invoiceId: string
      email: string
    }

    if (!token || !invoiceId || !email) {
      return NextResponse.json({ error: 'Faltan parámetros' }, { status: 400 })
    }

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Email inválido' }, { status: 400 })
    }

    const secretKey = process.env.CULQI_SECRET_KEY
    if (!secretKey) {
      return NextResponse.json({ error: 'Culqi no configurado' }, { status: 500 })
    }

    // Verify invoice belongs to this user and is payable
    const invoice = await prisma.invoice.findFirst({
      where: {
        id: invoiceId,
        project: { client_id: profile.id },
        status: { notIn: ['paid', 'cancelled', 'draft'] },
      },
      select: { id: true, total: true, currency: true, invoice_number: true },
    })

    if (!invoice) {
      return NextResponse.json({ error: 'Factura no encontrada o no pagable' }, { status: 404 })
    }

    const amountCents = Math.round(parseFloat(String(invoice.total)) * 100)
    const currencyCode = invoice.currency.toUpperCase() === 'PEN' ? 'PEN' : 'USD'

    // Create charge via Culqi REST API
    const res = await fetch(`${CULQI_API}/charges`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountCents,
        currency_code: currencyCode,
        email,
        source_id: token,
        description: `Factura ${invoice.invoice_number} - Velion Agency`,
        capture: true,
      }),
    })

    const charge = await res.json() as {
      id?: string
      object?: string
      user_message?: string
      merchant_message?: string
    }

    if (!res.ok || !charge.id) {
      const msg = charge.user_message ?? charge.merchant_message ?? 'Pago rechazado'
      return NextResponse.json({ error: msg }, { status: 402 })
    }

    // Mark invoice as paid
    await prisma.invoice.update({
      where: { id: invoiceId },
      data: { status: 'paid', paid_at: new Date() },
    })

    return NextResponse.json({ success: true, chargeId: charge.id })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al procesar el pago'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
