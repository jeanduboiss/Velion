"use server"

import { z } from "zod"

const schema = z.object({ email: z.string().email() })

export async function subscribeToNewsletter(input: { email: string }) {
  const parsed = schema.safeParse(input)
  if (!parsed.success) return { ok: false, error: "invalid_email" as const }
  // TODO: conectar a Resend/Mailchimp/Supabase
  console.log("[newsletter] subscribe:", parsed.data.email)
  return { ok: true }
}
