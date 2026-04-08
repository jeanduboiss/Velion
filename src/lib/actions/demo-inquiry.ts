'use server'

import { z } from 'zod'
import { getResend } from '@/lib/resend'
import { getCurrentUserProfile } from '@/lib/auth/permissions'

const inquirySchema = z.object({
  demoTitle: z.string(),
  demoSlug: z.string(),
  demoType: z.string(),
  description: z.string().min(10, 'Minimo 10 caracteres'),
  budget: z.enum(['<500', '500-2k', '2k-5k', '5k+']),
  deadline: z.string().optional(),
})

export async function sendDemoInquiry(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const profile = await getCurrentUserProfile()

  if (!profile) {
    return { success: false, error: 'No autenticado' }
  }

  const raw = {
    demoTitle: formData.get('demoTitle'),
    demoSlug: formData.get('demoSlug'),
    demoType: formData.get('demoType'),
    description: formData.get('description'),
    budget: formData.get('budget'),
    deadline: formData.get('deadline') || undefined,
  }

  const parsed = inquirySchema.safeParse(raw)

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]
    return { success: false, error: firstError?.message ?? 'Datos invalidos' }
  }

  const { demoTitle, demoSlug, demoType, description, budget, deadline } = parsed.data

  const budgetLabels: Record<string, string> = {
    '<500': '< $500',
    '500-2k': '$500 - $2K',
    '2k-5k': '$2K - $5K',
    '5k+': '$5K+',
  }

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #111111; color: #ffffff; padding: 32px; border-radius: 16px;">
      <h1 style="font-size: 24px; margin-bottom: 24px; color: #ff5500;">Nueva solicitud de demo</h1>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Demo de referencia</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${demoTitle}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Slug</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${demoSlug}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Tipo</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${demoType}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Presupuesto</td>
          <td style="padding: 12px 0; color: #ff5500; font-size: 14px; font-weight: 600; text-align: right;">${budgetLabels[budget] ?? budget}</td>
        </tr>
        ${deadline ? `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Fecha limite</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${deadline}</td>
        </tr>
        ` : ''}
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Cliente</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${profile.full_name ?? 'Sin nombre'}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Email</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${profile.email}</td>
        </tr>
      </table>
      <div style="margin-top: 24px; padding: 16px; background: rgba(255,255,255,0.04); border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
        <p style="color: #a1a1aa; font-size: 12px; margin-bottom: 8px;">Descripcion del proyecto</p>
        <p style="color: #ffffff; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${description}</p>
      </div>
    </div>
  `

  try {
    const resend = getResend()
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'hola@velionpe.dev',
      subject: `Nueva solicitud: ${demoTitle}`,
      html: htmlBody,
    })

    return { success: true }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al enviar email'
    return { success: false, error: message }
  }
}
