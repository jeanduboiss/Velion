import { Check } from "lucide-react"
import { Bottle, Shopfront } from "./art"

/** Small still of every demo, drawn with the same pieces the demo uses. */
export function DemoPreview({ slug }: { slug: string }) {
    switch (slug) {
        case "operaciones": return (
            <div className="grid h-full grid-cols-4 gap-2 pt-2 sm:gap-3">
                {[["#ff7a3d", 2], ["#f5b83d", 3], ["#5cb8f5", 1], ["#4fd08c", 2]].map(([color, n], i) => (
                    <div key={i} className="flex flex-col gap-2 rounded-t-lg bg-paper p-2 sm:p-3"><span className="h-1.5 w-3/5 rounded-full" style={{ backgroundColor: String(color) }} />
                        {Array.from({ length: Number(n) }, (_, k) => <span key={k} className="block rounded-md bg-raised p-2"><span className="block h-2 w-4/5 rounded-full bg-ink/80" /><span className="mt-2 block h-2 w-1/2 rounded-full bg-ink/30" /></span>)}
                    </div>
                ))}
            </div>
        )
        case "tienda": return (
            <div className="flex h-full items-end justify-center gap-[4%]">
                {[["#1E2A44", "h-[74%]"], ["#B4532A", "h-[104%]"], ["#7C8F73", "h-[86%]"]].map(([hex, height]) => <Bottle key={hex} hex={hex} className={`${height} w-auto translate-y-4`} />)}
            </div>
        )
        case "marca": return <Shopfront dark="#4A1942" light="#F4D9C6" symbol={1} name="Marea" font={{ fontFamily: "Georgia, serif", fontWeight: 700 }} className="mx-auto h-full max-w-[26rem] rounded-t-lg" />
        case "automatizacion": return (
            <div className="relative mx-auto flex h-full max-w-[20rem] flex-col justify-between py-1">
                <span className="absolute bottom-6 left-[1.05rem] top-6 w-0.5 bg-ink/30" />
                {[70, 55, 82, 48].map((w, i) => <span key={w} className="relative flex items-center gap-3"><span className={`grid h-9 w-9 flex-none place-items-center rounded-full ${i < 3 ? "bg-action text-white" : "border-2 border-ink/40 bg-panel"}`}>{i < 3 && <Check size={16} strokeWidth={3} />}</span><span className="block flex-1 rounded-lg bg-raised p-3"><span className="block h-2 rounded-full bg-ink/70" style={{ width: `${w}%` }} /></span></span>)}
            </div>
        )
        default: return (
            <div className="grid h-full grid-cols-[1fr_1.2fr] gap-3 sm:gap-5">
                <div className="flex flex-col justify-end rounded-t-lg bg-action p-4 text-white sm:p-5"><span className="font-title text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-none tracking-[-0.05em]">10:00</span><span className="mt-3 block h-2 w-3/4 rounded-full bg-white/60" /></div>
                <div className="grid grid-cols-2 content-end gap-2 pb-2">{["9:00", "10:00", "11:00", "12:00", "14:00", "16:00"].map((t) => <span key={t} className={`rounded-lg py-2.5 text-center text-sm font-bold tabular-nums ${t === "10:00" ? "bg-action text-white" : "bg-raised"}`}>{t}</span>)}</div>
            </div>
        )
    }
}
