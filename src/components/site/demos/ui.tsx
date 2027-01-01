"use client"

import type { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ChoiceProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    selected: boolean
}

/** Toggle button used for every option group inside the demos. */
export function Choice({ selected, className, ...props }: ChoiceProps) {
    return (
        <button
            type="button"
            aria-pressed={selected}
            className={cn(
                "min-h-11 rounded-xl border px-4 py-2 text-left text-sm font-bold transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100",
                selected ? "border-action bg-action text-white" : "border-ink/20 bg-raised text-ink enabled:hover:border-ink/60",
                className
            )}
            {...props}
        />
    )
}

export function Group({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
    return (
        <fieldset className="min-w-0">
            <legend className="pb-2 text-sm font-bold">{label}</legend>
            <div className={cn("flex flex-wrap gap-2", className)}>{children}</div>
        </fieldset>
    )
}

export const inputClass =
    "h-12 w-full rounded-xl border border-ink/40 bg-raised px-4 text-base text-ink placeholder:text-soft/80 transition-colors duration-150 hover:border-ink/60"
