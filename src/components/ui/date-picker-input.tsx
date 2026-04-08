"use client"

import * as React from "react"
import { CalendarIcon, X } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface DatePickerInputProps {
  value: string // "YYYY-MM-DD" or ""
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  locale?: string
}

export function DatePickerInput({
  value,
  onChange,
  placeholder = "Seleccionar fecha",
  className,
  locale = "es",
}: DatePickerInputProps) {
  const [open, setOpen] = React.useState(false)

  const selected = value ? new Date(value + "T12:00:00") : undefined

  function handleSelect(date: Date | undefined) {
    if (!date) {
      onChange("")
    } else {
      const yyyy = date.getFullYear()
      const mm = String(date.getMonth() + 1).padStart(2, "0")
      const dd = String(date.getDate()).padStart(2, "0")
      onChange(`${yyyy}-${mm}-${dd}`)
    }
    setOpen(false)
  }

  const displayValue = selected
    ? selected.toLocaleDateString(locale, { day: "2-digit", month: "short", year: "numeric" })
    : null

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "w-full h-9 px-3 flex items-center justify-between text-sm rounded-lg border border-white/[0.08] bg-[#1a1a1a] outline-none transition-colors hover:border-white/[0.15] focus:border-[#ff7a2e]/50",
            !displayValue && "text-white/30",
            displayValue && "text-white",
            className
          )}
        >
          <span className="flex items-center gap-2">
            <CalendarIcon className="h-3.5 w-3.5 text-white/30 shrink-0" />
            {displayValue ?? placeholder}
          </span>
          {value && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => { e.stopPropagation(); onChange("") }}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); onChange("") } }}
              className="text-white/20 hover:text-white/60 transition-colors cursor-pointer"
            >
              <X className="h-3 w-3" />
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto p-0 bg-[#1a1a1a] border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.8)] rounded-xl overflow-hidden"
      >
        <Calendar
          mode="single"
          selected={selected}
          onSelect={handleSelect}
          defaultMonth={selected}
          className="[--cell-size:2rem] text-white"
          classNames={{
            months: "p-3",
            month_caption: "text-white text-sm font-semibold",
            nav: "text-white/60",
            button_previous: "hover:bg-white/[0.06] text-white/60 hover:text-white rounded-md transition-colors",
            button_next: "hover:bg-white/[0.06] text-white/60 hover:text-white rounded-md transition-colors",
            weekday: "text-white/30 text-[11px] font-medium",
            day: "hover:bg-white/[0.06] rounded-md transition-colors text-white/70",
            today: "bg-white/[0.06] text-white rounded-md data-[selected=true]:rounded-md",
            outside: "text-white/20 opacity-50",
            disabled: "text-white/20 opacity-30",
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
