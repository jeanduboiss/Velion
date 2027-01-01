"use server"

import { headers } from "next/headers"
import { getResend } from "@/lib/resend"
import { contactSchema, readContactErrors, type ContactInput, type ContactResult } from "@/lib/contact-schema"
import { createRateLimiter } from "@/lib/rate-limit"

const INBOX = process.env.CONTACT_INBOX ?? "hola@velion.dev"
const SENDER = process.env.CONTACT_SENDER ?? "onboarding@resend.dev"

const allowMessage = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })

/**
 * Validates the contact form and emails it. Without RESEND_API_KEY it returns "test",
 * so the interface can say plainly that nothing was sent.
 */
export async function submitContactForm(input: ContactInput): Promise<ContactResult> {
    const parsed = contactSchema.safeParse(input)
    if (!parsed.success) return { status: "invalid", errors: readContactErrors(parsed.error) }

    const { name, email, company, topics, message, website } = parsed.data
    if (website) return { status: "sent" }
    if (!process.env.RESEND_API_KEY) return { status: "test" }

    const forwarded = (await headers()).get("x-forwarded-for")
    if (!allowMessage(forwarded?.split(",")[0].trim() || "unknown")) return { status: "limited" }

    try {
        // Plain text on purpose: visitor input never becomes HTML in the inbox.
        const { error } = await getResend().emails.send({
            from: SENDER,
            to: INBOX,
            replyTo: email,
            subject: `Contacto web: ${name.replace(/[\r\n]+/g, " ")}`,
            text: [`Nombre: ${name}`, `Correo: ${email}`, `Empresa: ${company || "-"}`, `Temas: ${topics.join(", ") || "-"}`, "", message].join("\n"),
        })
        if (error) {
            console.error("[contact] provider rejected the message:", error.name)
            return { status: "failed" }
        }
        return { status: "sent" }
    } catch {
        console.error("[contact] could not reach the email provider")
        return { status: "failed" }
    }
}
