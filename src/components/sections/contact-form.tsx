"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import type { SiteCopy } from "@/lib/site/content"
import { submitContactForm } from "@/lib/actions/contact"
import { contactSchema, readContactErrors, type ContactErrors, type ContactField } from "@/lib/contact-schema"
import { cn } from "@/lib/utils"

type Copy = SiteCopy["contact"]["form"]
type Status = "idle" | "sending" | "sent" | "test" | "failed" | "limited"

const FIELD_ORDER: ContactField[] = ["name", "email", "company", "message"]

interface FieldProps {
    id: ContactField
    label: string
    hint?: string
    optional?: string
    error?: string
    children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode
}

function Field({ id, label, hint, optional, error, children }: FieldProps) {
    const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined
    return (
        <div>
            <label htmlFor={id} className="block font-bold">{label}{optional && <span className="font-medium text-soft"> ({optional})</span>}</label>
            {hint && <p id={`${id}-hint`} className="pt-0.5 text-sm text-soft">{hint}</p>}
            {children({
                id,
                name: id,
                "aria-invalid": Boolean(error),
                "aria-describedby": describedBy,
                className: cn("mt-2 block w-full rounded-xl border bg-raised px-4 text-base text-ink transition-colors duration-150", error ? "border-2 border-[#d3341c] [.dark_&]:border-[#ff8a66]" : "border-ink/45 hover:border-ink/70"),
            })}
            {error && <p id={`${id}-error`} className="pt-2 text-sm font-bold text-[#b3260f] [.dark_&]:text-[#ff9a7a]">{error}</p>}
        </div>
    )
}

export function ContactForm({ copy, topics }: { copy: Copy; topics: string[] }) {
    const [status, setStatus] = useState<Status>("idle")
    const [errors, setErrors] = useState<ContactErrors>({})
    const formRef = useRef<HTMLFormElement>(null)
    const resultRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (status !== "idle" && status !== "sending") resultRef.current?.focus()
    }, [status])

    const showErrors = (next: ContactErrors) => {
        setErrors(next)
        const first = FIELD_ORDER.find((field) => next[field])
        if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
    }

    const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (status === "sending") return
        const data = new FormData(event.currentTarget)
        const input = {
            name: String(data.get("name") ?? ""),
            email: String(data.get("email") ?? ""),
            company: String(data.get("company") ?? ""),
            message: String(data.get("message") ?? ""),
            website: String(data.get("website") ?? ""),
            topics: data.getAll("topics").map(String),
        }
        const parsed = contactSchema.safeParse(input)
        if (!parsed.success) return showErrors(readContactErrors(parsed.error))

        setErrors({})
        setStatus("sending")
        try {
            const result = await submitContactForm(input)
            if (result.status === "invalid") {
                setStatus("idle")
                showErrors(result.errors)
                return
            }
            setStatus(result.status)
        } catch {
            setStatus("failed")
        }
    }

    const clearError = (field: string) => {
        if (errors[field as ContactField]) setErrors((current) => ({ ...current, [field]: undefined }))
    }

    if (status === "sent" || status === "test") {
        const sent = status === "sent"
        return (
            <div ref={resultRef} tabIndex={-1} role="status" data-testid={`contact-${status}`} className="pop flex min-h-80 flex-col items-start justify-center gap-4 rounded-2xl bg-panel p-7 outline-none sm:p-10">
                <h2 className="t-item">{sent ? copy.sentTitle : copy.testTitle}</h2>
                <p className="max-w-[52ch] text-soft">{sent ? copy.sentText : copy.testText}</p>
                <button type="button" className="btn btn-line mt-2" onClick={() => setStatus("idle")}>{copy.again}</button>
            </div>
        )
    }

    const message = (field: ContactField) => (errors[field] ? copy.errors[errors[field]] : undefined)
    const hasErrors = Object.values(errors).some(Boolean)

    return (
        <form ref={formRef} noValidate onSubmit={onSubmit} onInput={(event) => clearError((event.target as HTMLInputElement).name)} className="flex flex-col gap-7">
            {(status === "failed" || status === "limited") && (
                <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl bg-panel p-5 outline-none">
                    <p className="font-bold">{status === "limited" ? copy.limitTitle : copy.failTitle}</p>
                    <p className="pt-1 text-soft">{status === "limited" ? copy.limitText : copy.failText}</p>
                </div>
            )}
            <div className="grid gap-7 sm:grid-cols-2">
                <Field id="name" label={copy.name} error={message("name")}>{({ className, ...props }) => <input {...props} className={cn(className, "h-[3.25rem]")} type="text" autoComplete="name" required />}</Field>
                <Field id="email" label={copy.email} error={message("email")}>{({ className, ...props }) => <input {...props} className={cn(className, "h-[3.25rem]")} type="email" inputMode="email" autoComplete="email" spellCheck={false} required />}</Field>
            </div>
            <Field id="company" label={copy.company} optional={copy.optional} error={message("company")}>{({ className, ...props }) => <input {...props} className={cn(className, "h-[3.25rem]")} type="text" autoComplete="organization" />}</Field>
            <fieldset>
                <legend className="pb-3 font-bold">{copy.topics} <span className="font-medium text-soft">({copy.optional})</span></legend>
                <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                        <label key={topic} className="flex min-h-11 cursor-pointer items-center rounded-full border border-ink/30 px-5 text-sm font-bold transition-colors duration-150 hover:border-ink has-[:checked]:border-action has-[:checked]:bg-action has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accented">
                            <input type="checkbox" name="topics" value={topic} className="sr-only" />{topic}
                        </label>
                    ))}
                </div>
            </fieldset>
            <Field id="message" label={copy.message} hint={copy.messageHint} error={message("message")}>{({ className, ...props }) => <textarea {...props} className={cn(className, "min-h-44 resize-y py-3")} rows={6} required />}</Field>
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button type="submit" aria-disabled={status === "sending"} className="btn btn-action min-w-44 aria-disabled:opacity-70">{status === "sending" ? copy.sending : copy.submit}</button>
                <p className="text-sm text-soft">{copy.privacy}</p>
            </div>
            <p role="status" className="min-h-6 font-bold">{hasErrors ? copy.summary : ""}</p>
        </form>
    )
}
