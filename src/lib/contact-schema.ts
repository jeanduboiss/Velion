import { z } from "zod"

/** Shared by the form and the server action. Messages are keys, translated where they are shown. */
export const contactSchema = z.object({
    name: z.string().trim().min(2, "name").max(120, "long"),
    email: z.string().trim().max(200, "long").email("email"),
    company: z.string().trim().max(160, "long").optional(),
    topics: z.array(z.string().max(60)).max(4).default([]),
    message: z.string().trim().min(20, "message").max(4000, "long"),
    /** Honeypot. People never see this field. */
    website: z.string().max(200).optional(),
})

export type ContactInput = z.input<typeof contactSchema>
export type ContactErrorKey = "name" | "email" | "message" | "long"
export type ContactField = "name" | "email" | "company" | "message"
export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>
export type ContactResult = { status: "sent" | "test" | "failed" | "limited" } | { status: "invalid"; errors: ContactErrors }

export function readContactErrors(error: z.ZodError): ContactErrors {
    const errors: ContactErrors = {}
    for (const issue of error.issues) {
        const field = issue.path[0] as ContactField
        errors[field] ??= issue.message as ContactErrorKey
    }
    return errors
}
