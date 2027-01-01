"use client"

import { useState } from "react"
import type { SiteCopy } from "@/lib/site/content"
import { BrandSymbol, Shopfront } from "./art"
import { Choice, Group, inputClass } from "./ui"

type Copy = SiteCopy["demoUi"]["brand"]

const FONTS = [
    { fontFamily: "var(--font-title)", fontWeight: 600, letterSpacing: "-0.03em" },
    { fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, letterSpacing: "-0.01em" },
    { fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 600, letterSpacing: "-0.04em" },
] as const

function luminance(hex: string) {
    const [r, g, b] = [1, 3, 5]
        .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
}

export default function BrandDemo({ copy }: { copy: Copy }) {
    const [name, setName] = useState(copy.def)
    const [palette, setPalette] = useState(0)
    const [type, setType] = useState(0)
    const [symbol, setSymbol] = useState(2)

    const [, dark, light] = copy.palettes[palette]
    const shown = name.trim() || copy.def
    const ratio = contrast(dark, light)

    return (
        <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:p-10">
            <div className="flex min-w-0 flex-col gap-5">
                <label className="block">
                    <span className="block pb-2 text-sm font-bold">{copy.name}</span>
                    <input value={name} maxLength={18} autoComplete="off" spellCheck={false} onChange={(event) => setName(event.target.value)} className={inputClass} />
                </label>
                <Group label={copy.palette}>
                    {copy.palettes.map(([label, a, b], index) => (
                        <Choice key={label} selected={index === palette} onClick={() => setPalette(index)} className="flex items-center gap-2">
                            <span aria-hidden="true" className="flex overflow-hidden rounded-full border border-white/40">
                                <span className="h-4 w-3" style={{ backgroundColor: a }} /><span className="h-4 w-3" style={{ backgroundColor: b }} />
                            </span>
                            {label}
                        </Choice>
                    ))}
                </Group>
                <Group label={copy.type}>{copy.types.map((label, index) => <Choice key={label} selected={index === type} onClick={() => setType(index)}>{label}</Choice>)}</Group>
                <Group label={copy.symbol}>{copy.symbols.map((label, index) => <Choice key={label} selected={index === symbol} onClick={() => setSymbol(index)}>{label}</Choice>)}</Group>
                <p aria-live="polite" className="text-sm"><span className="font-bold tabular-nums">{copy.contrast} {ratio.toFixed(1)}:1.</span> <span className="text-soft">{ratio >= 4.5 ? copy.pass : copy.fail}</span></p>
            </div>
            <div className="grid min-w-0 grid-cols-[1.35fr_1fr] gap-3 max-lg:order-first sm:gap-4">
                <figure className="col-span-2">
                    <Shopfront dark={dark} light={light} symbol={symbol} name={shown} font={FONTS[type]} className="min-h-[15rem] rounded-xl sm:min-h-[23rem]" />
                    <figcaption className="sr-only">{copy.sign}</figcaption>
                </figure>
                <figure className="flex min-h-40 flex-col justify-between overflow-hidden rounded-xl p-5 shadow-[0_1rem_2rem_-1rem_rgb(0_0_0/0.45)] transition-colors duration-300 sm:min-h-48" style={{ backgroundColor: light, color: dark }}>
                    <BrandSymbol kind={symbol} className="h-9 w-9" />
                    <div>
                        <p className="break-words text-xl leading-tight sm:text-2xl" style={FONTS[type]}>{shown}</p>
                        <p className="mt-1 text-sm">{copy.tag}</p>
                    </div>
                    <figcaption className="sr-only">{copy.card}</figcaption>
                </figure>
                <figure className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl bg-[#1b1a1c] p-4 text-white sm:min-h-48">
                    <div className="grid h-20 w-20 place-items-center rounded-[22%] transition-colors duration-300" style={{ backgroundColor: dark, color: light }}><BrandSymbol kind={symbol} className="h-11 w-11" /></div>
                    <p className="max-w-full truncate text-sm font-semibold">{shown}</p>
                    <figcaption className="sr-only">{copy.app}</figcaption>
                </figure>
            </div>
        </div>
    )
}
