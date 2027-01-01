import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

/** Product drawing for the shop demo. */
export function Bottle({ hex, text = "", lightBody = false, label, className, style }: { hex: string; text?: string; lightBody?: boolean; label?: string; className?: string; style?: CSSProperties }) {
    return (
        <svg viewBox="28 4 104 282" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={className} style={style}>
            <rect x="48" y="8" width="64" height="36" rx="8" fill="#C79A63" />
            <path d="M56 8h8v36h-8zM76 8h4v36h-4zM94 8h9v36h-9z" fill="#a97c48" opacity=".55" />
            <rect x="52" y="44" width="56" height="12" fill="#8d8f92" />
            <path d="M52 56h56c0 22 22 26 22 52v164c0 10-8 12-18 12H48c-10 0-18-2-18-12V108c0-26 22-30 22-52Z" fill={hex} className="transition-[fill] duration-300" />
            <path d="M44 112c0-10 4-15 9-20v182c-5 0-9-4-9-9Z" fill="#fff" opacity=".22" />
            <path d="M112 90c8 8 18 12 18 28v154c0 10-8 12-18 12Z" fill="#000" opacity=".12" />
            <text x="80" y="196" textAnchor="middle" fontSize="15" fontWeight="600" letterSpacing="0.5" fill={lightBody ? "#3b3428" : "#fff"} fontFamily="var(--font-title)">{text}</text>
        </svg>
    )
}

export function BrandSymbol({ kind, className }: { kind: number; className?: string }) {
    return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="currentColor">
            {kind === 0 && <path d="M24 2a22 22 0 1 0 0 44 22 22 0 0 0 0-44Zm0 12a10 10 0 0 1 10 10H14a10 10 0 0 1 10-10Z" />}
            {kind === 1 && <path d="M4 46V24a20 20 0 0 1 40 0v22H32V24a8 8 0 0 0-16 0v22Z" />}
            {kind === 2 && <path d="M2 16c8-10 14-10 22 0s14 10 22 0v12c-8 10-14 10-22 0s-14-10-22 0Zm0 20c8-10 14-10 22 0 4 5 7 7 11 8H2Z" />}
        </svg>
    )
}

/** A shopfront that wears whatever brand it is given. */
export function Shopfront({ dark, light, symbol, name, font, className }: { dark: string; light: string; symbol: number; name: string; font: CSSProperties; className?: string }) {
    return (
        <div className={cn("relative flex flex-col overflow-hidden bg-[#d9d4ca] px-[7%] pt-[6%] [container-type:inline-size]", className)}>
            <div className="flex items-center justify-center gap-[3cqw] rounded-t-md px-4 py-[3.4cqw] transition-colors duration-300" style={{ backgroundColor: dark, color: light }}>
                <BrandSymbol kind={symbol} className="h-[9cqw] w-[9cqw] flex-none" />
                <span className="min-w-0 break-words leading-none" style={{ ...font, fontSize: name.length > 10 ? "5.4cqw" : "9cqw" }}>{name}</span>
            </div>
            <div className="h-[9cqw] transition-[background] duration-300" style={{ background: `repeating-linear-gradient(90deg, ${dark} 0 6.25%, ${light} 6.25% 12.5%)`, clipPath: "polygon(0 0, 100% 0, 102% 100%, -2% 100%)", borderRadius: "0 0 1cqw 1cqw" }} />
            <div className="grid flex-1 grid-cols-[1.7fr_1fr] gap-[3cqw] bg-[#f6f2ea] px-[3cqw] pt-[3cqw]">
                <div className="relative mb-[4cqw] min-h-[19cqw] overflow-hidden rounded-sm bg-[#2c3a3f]">
                    <span className="absolute inset-y-0 left-[18%] w-[16%] -skew-x-12 bg-white/15" /><span className="absolute inset-y-0 left-[42%] w-[5%] -skew-x-12 bg-white/15" />
                    <span className="absolute inset-x-[8%] bottom-0 h-[22%] transition-colors duration-300" style={{ backgroundColor: light }} />
                </div>
                <div className="relative grid place-items-center rounded-t-sm transition-colors duration-300" style={{ backgroundColor: dark, color: light }}>
                    <BrandSymbol kind={symbol} className="h-[7cqw] w-[7cqw]" /><span className="absolute right-[10%] top-1/2 h-[5cqw] w-[0.9cqw] rounded-full bg-current" />
                </div>
            </div>
        </div>
    )
}
