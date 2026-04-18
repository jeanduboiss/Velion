'use server'

import { z } from 'zod'
import { getResend } from '@/lib/resend'

export const contactSchema = z.object({
  firstName: z.string().min(1, 'El nombre es obligatorio'),
  lastName: z.string().min(1, 'El apellido es obligatorio'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  services: z.array(z.string()).optional(),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
})

export type ContactFormData = z.infer<typeof contactSchema>

export async function submitContactForm(
  data: ContactFormData
): Promise<{ success: boolean; error?: string }> {
  const parsed = contactSchema.safeParse(data)

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]
    return { success: false, error: firstError?.message ?? 'Datos inválidos' }
  }

  const { firstName, lastName, email, phone, services, message } = parsed.data

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #111111; color: #ffffff; padding: 32px; border-radius: 16px;">
      <h1 style="font-size: 24px; margin-bottom: 24px; color: #c2210f;">Nuevo contacto desde la web</h1>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Nombre</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${firstName} ${lastName}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Email</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${email}</td>
        </tr>
        ${phone ? `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Teléfono</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${phone}</td>
        </tr>` : ''}
        ${services && services.length > 0 ? `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 12px 0; color: #a1a1aa; font-size: 14px;">Servicios</td>
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px; text-align: right;">${services.join(', ')}</td>
        </tr>` : ''}
      </table>
      <div style="margin-top: 24px; padding: 16px; background: rgba(255,255,255,0.04); border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);">
        <p style="color: #a1a1aa; font-size: 12px; margin-bottom: 8px;">Mensaje</p>
        <p style="color: #ffffff; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
      </div>
    </div>
  `

  try {
    const resend = getResend()
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'hola@velion.dev',
      replyTo: email,
      subject: `Nuevo mensaje de ${firstName} ${lastName} - Contacto Web`,
      html: htmlBody,
    })

    return { success: true }
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Error al enviar email'
    return { success: false, error: errorMsg }
  }
}
