"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"
import { Choice, Group } from "./ui"

type Copy = SiteCopy["demoUi"]["booking"]

const START = 9 * 60
const END = 17 * 60
const LUNCH: [number, number] = [13 * 60, 14 * 60]

// Busy ranges per weekday, in minutes. Wednesday is full on purpose.
const BUSY: [number, number][][] = [
    [[9 * 60, 10 * 60], [15 * 60, 16 * 60]],
    [[10 * 60, 12 * 60]],
    [[START, END]],
    [[9 * 60, 9 * 60 + 30], [14 * 60, 15 * 60]],
    [[11 * 60, 13 * 60], [16 * 60, END]],
]

function slotsFor(day: number, duration: number) {
    const slots: { time: string; free: boolean }[] = []
    const blocked = [...BUSY[day], LUNCH]
    for (let t = START; t + duration <= END; t += 60) {
        const free = !blocked.some(([from, to]) => t < to && t + duration > from)
        slots.push({ time: `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`, free })
    }
    return slots
}

export default function BookingDemo({ copy }: { copy: Copy }) {
    const [serviceId, setServiceId] = useState(copy.services[0].id)
    const [day, setDay] = useState(0)
    const [time, setTime] = useState<string | null>(null)
    const [booked, setBooked] = useState(false)

    const service = copy.services.find((item) => item.id === serviceId) ?? copy.services[0]
    const slots = slotsFor(day, service.min)
    const full = slots.every((slot) => !slot.free)
    const [weekday, date] = copy.days[day].split(" ")
    const free = (index: number) => slotsFor(index, service.min).filter((slot) => slot.free).length

    return (
        <div className="grid min-h-[34rem] lg:grid-cols-[1fr_24rem]">
            <div className={cn("flex flex-col gap-8 p-5 sm:p-8 lg:p-10", booked && "max-lg:hidden")} inert={booked}>
                <Group label={copy.step1} className="grid gap-2 sm:grid-cols-3">
                    {copy.services.map((item) => (
                        <Choice key={item.id} selected={item.id === serviceId} onClick={() => { setServiceId(item.id); setTime(null) }} className="flex items-center justify-between gap-2 p-4 sm:min-h-32 sm:flex-col sm:items-start">
                            <span>
                                <span className="block text-base leading-tight">{item.name}</span>
                                <span className="block pt-1 font-medium">{item.min} {copy.min}</span>
                            </span>
                            <span className="text-base tabular-nums">{copy.currency} {item.price}</span>
                        </Choice>
                    ))}
                </Group>
                <Group label={copy.step2} className="grid grid-cols-5 gap-1.5 sm:gap-2">
                    {copy.days.map((label, index) => {
                        const [name, number] = label.split(" ")
                        return (
                            <Choice key={label} aria-label={label} selected={index === day} onClick={() => { setDay(index); setTime(null) }} className="px-1 py-3 text-center">
                                <span className="block font-medium">{name}</span>
                                <span className="block font-title text-2xl font-medium leading-tight tracking-[-0.04em]">{number}</span>
                                <span aria-hidden="true" className="mt-1.5 flex h-1.5 justify-center gap-0.5">{Array.from({ length: Math.min(5, free(index)) }, (_, k) => <span key={k} className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />)}</span>
                            </Choice>
                        )
                    })}
                </Group>
                <Group label={copy.step3} className="grid min-h-[6.5rem] content-start grid-cols-4">
                    {full ? (
                        <p role="status" className="col-span-full rounded-xl bg-raised p-4">{copy.none}</p>
                    ) : slots.map((slot) => (
                        <Choice
                            key={slot.time}
                            selected={slot.time === time}
                            disabled={!slot.free}
                            aria-label={slot.free ? slot.time : `${slot.time}, ${copy.taken}`}
                            onClick={() => setTime(slot.time)}
                            className={slot.free ? "px-1 text-center text-base tabular-nums" : "border-transparent bg-transparent px-1 text-center text-base tabular-nums text-soft line-through"}
                        >
                            {slot.time}
                        </Choice>
                    ))}
                </Group>
            </div>
            <div className="flex flex-col bg-action p-6 text-white sm:p-8 lg:p-10">
                {booked && <p role="status" className="pop mb-6 flex items-center gap-3 text-lg font-bold"><span className="grid h-9 w-9 place-items-center rounded-full bg-white text-action"><Check size={18} strokeWidth={3} aria-hidden="true" /></span>{copy.done}</p>}
                <div aria-live="polite" className="ticket flex flex-1 flex-col rounded-2xl bg-white p-6 text-[#14322a]">
                    <p className="text-lg font-bold leading-tight">{service.name}</p>
                    <p className="pt-1">{service.min} {copy.min}</p>
                    <p className="pt-8 text-lg">{weekday} {date}</p>
                    <p className={cn("font-title text-[clamp(3.25rem,15vw,4.75rem)] font-medium leading-none tracking-[-0.06em] lg:text-[4.75rem]", time ? "pb-6" : "pb-6 text-[#14322a]/65")}>{time ?? "--:--"}</p>
                    <p className="mt-auto flex items-baseline justify-between border-t-2 border-dashed border-[#14322a]/30 pt-5 text-xl font-bold tabular-nums"><span className="text-base font-medium">{copy.pay}</span>{copy.currency} {service.price}</p>
                </div>
                {booked ? (
                    <>
                        <p className="pt-5">{copy.doneNote}</p>
                        <button type="button" autoFocus className="btn btn-white mt-5" onClick={() => setBooked(false)}>{copy.change}</button>
                    </>
                ) : (
                    <>
                        <button type="button" disabled={!time} onClick={() => setBooked(true)} className="btn btn-white mt-5 disabled:cursor-not-allowed disabled:bg-white/25 disabled:text-white">{copy.confirm}</button>
                        <p className={cn("pt-3 text-center text-sm font-semibold", time && "invisible")}>{copy.pick}</p>
                    </>
                )}
            </div>
        </div>
    )
}
