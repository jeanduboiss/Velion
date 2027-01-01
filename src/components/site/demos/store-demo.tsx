"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import type { SiteCopy } from "@/lib/site/content"
import { cn } from "@/lib/utils"
import { Bottle } from "./art"
import { Choice, Group, inputClass } from "./ui"

type Copy = SiteCopy["demoUi"]["store"]

interface Line {
    key: string
    label: string
    price: number
    qty: number
}

const ENGRAVE_PRICE = 15
const SCALE = [0.82, 0.91, 1]

export default function StoreDemo({ copy }: { copy: Copy }) {
    const [size, setSize] = useState(1)
    const [color, setColor] = useState(0)
    const [text, setText] = useState("")
    const [cart, setCart] = useState<Line[]>([])
    const [paid, setPaid] = useState(false)

    const engraving = text.trim()
    const [sizeName, basePrice] = copy.sizes[size] as [string, number]
    const [colorName, hex] = copy.colors[color]
    const price = basePrice + (engraving ? ENGRAVE_PRICE : 0)
    const total = cart.reduce((sum, line) => sum + line.price * line.qty, 0)
    const lightBody = color === 3

    const add = () => {
        const key = `${size}-${color}-${engraving}`
        const label = `${sizeName}, ${colorName}${engraving ? `, ${copy.engraved} “${engraving}”` : ""}`
        setPaid(false)
        setCart((lines) =>
            lines.some((line) => line.key === key)
                ? lines.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line))
                : [...lines, { key, label, price, qty: 1 }]
        )
    }

    const change = (key: string, delta: number) => {
        setPaid(false)
        setCart((lines) => lines.map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line)).filter((line) => line.qty > 0))
    }

    return (
        <div className="grid min-h-[36rem] md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.9fr]">
            <div className="relative grid min-h-[23rem] place-items-end justify-center overflow-hidden transition-colors duration-300" style={{ backgroundColor: `color-mix(in oklab, ${hex} ${lightBody ? 100 : 38}%, #fff)` }}>
                <p aria-hidden="true" className="absolute inset-x-0 top-[9%] text-center font-title text-[clamp(4.5rem,11vw,9.5rem)] font-medium leading-none tracking-[-0.07em] text-white/50">{sizeName.split(" ")[0]}</p>
                <Bottle hex={hex} text={engraving} lightBody={lightBody} label={`${copy.product}, ${sizeName}, ${colorName}`} className="relative h-[21rem] w-auto translate-y-5 transition-transform duration-300 [transform-origin:50%_100%] [transition-timing-function:var(--ease-out)] md:h-[30rem]" style={{ transform: `translateY(1.25rem) scale(${SCALE[size]})` }} />
            </div>
            <div className="flex min-w-0 flex-col justify-center gap-6 p-5 sm:p-8">
                <div>
                    <p className="t-section">{copy.product}</p>
                    <p className="pt-2 text-lg text-soft">{copy.desc}</p>
                </div>
                <Group label={copy.size}>
                    {copy.sizes.map(([name], index) => (
                        <Choice key={name} selected={index === size} onClick={() => setSize(index)}>{name}</Choice>
                    ))}
                </Group>
                <Group label={`${copy.color}: ${colorName}`}>
                    {copy.colors.map(([name, value], index) => (
                        <button key={name} type="button" aria-label={name} aria-pressed={index === color} onClick={() => setColor(index)} className={cn("h-11 w-11 rounded-full border-2 p-1 transition-colors duration-150", index === color ? "border-accented" : "border-transparent hover:border-ink/40")}>
                            <span className="block h-full w-full rounded-full border border-ink/20" style={{ backgroundColor: value }} />
                        </button>
                    ))}
                </Group>
                <label className="block">
                    <span className="block pb-1 text-sm font-bold">{copy.engrave}</span>
                    <span className="block pb-2 text-sm text-soft">{copy.engraveHint}</span>
                    <input value={text} maxLength={10} autoComplete="off" spellCheck={false} onChange={(event) => setText(event.target.value)} className={inputClass} />
                </label>
                <button type="button" onClick={add} className="btn btn-action w-full justify-between">
                    <span>{copy.add}</span><span className="tabular-nums">{copy.currency} {price}</span>
                </button>
            </div>
            <div className="flex min-h-64 min-w-0 flex-col bg-raised p-5 sm:p-8 md:col-span-2 lg:col-span-1" aria-live="polite">
                <p className="pb-3 font-title text-xl font-medium tracking-[-0.03em]">{copy.cart} <span className="tabular-nums text-soft">({cart.reduce((n, line) => n + line.qty, 0)})</span></p>
                {cart.length === 0 ? (
                    <p className="my-auto text-lg text-soft">{copy.empty}</p>
                ) : (
                    <>
                        <ul className="max-h-72 flex-1 divide-y divide-ink/12 overflow-y-auto">
                            {cart.map((line) => (
                                <li key={line.key} className="flex items-center justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <p className="break-words text-sm font-semibold">{line.label}</p>
                                        <p className="text-sm tabular-nums text-soft">{copy.currency} {line.price * line.qty}</p>
                                    </div>
                                    <div className="flex flex-none items-center">
                                        <button type="button" aria-label={`${line.qty === 1 ? copy.remove : copy.less}: ${line.label}`} onClick={() => change(line.key, -1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10"><Minus size={16} aria-hidden="true" /></button>
                                        <span className="w-6 text-center font-bold tabular-nums">{line.qty}</span>
                                        <button type="button" aria-label={`${copy.more}: ${line.label}`} onClick={() => change(line.key, 1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10"><Plus size={16} aria-hidden="true" /></button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <p className="flex items-baseline justify-between border-t border-ink/12 py-4"><span className="font-bold">{copy.total}</span><span className="font-title text-xl tabular-nums">{copy.currency} {total}</span></p>
                        {paid ? <p className="pop rounded-xl bg-panel p-3 text-sm font-semibold">{copy.checkoutNote}</p> : <button type="button" onClick={() => setPaid(true)} className="btn btn-line">{copy.checkout}</button>}
                    </>
                )}
            </div>
        </div>
    )
}
