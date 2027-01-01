"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Props {
    sectors: string[]
    all: { label: string; href: string }
    labels: { list: string; rail: string; previous: string; next: string }
    children: ReactNode
}

/** Sector list on the left, browser windows on a native horizontal scroller. Each one drives the other. */
export function PortfolioRail({ sectors, all, labels, children }: Props) {
    const [active, setActive] = useState(0)
    const rail = useRef<HTMLDivElement>(null)
    const list = useRef<HTMLDivElement>(null)
    /** Set while a click is travelling, so the list does not flicker through the sectors in between. */
    const target = useRef<number | null>(null)

    useEffect(() => {
        const el = rail.current
        if (!el) return
        let frame = 0
        const sync = () => {
            frame = 0
            const cards = Array.from(el.children) as HTMLElement[]
            const origin = cards[0].offsetLeft
            let nearest = 0
            cards.forEach((card, i) => {
                if (Math.abs(card.offsetLeft - origin - el.scrollLeft) < Math.abs(cards[nearest].offsetLeft - origin - el.scrollLeft)) nearest = i
            })
            if (target.current !== null && target.current !== nearest) return
            target.current = null
            setActive(nearest)
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(sync) }
        const release = () => { target.current = null }
        el.addEventListener("scroll", onScroll, { passive: true })
        el.addEventListener("wheel", release, { passive: true })
        el.addEventListener("pointerdown", release)
        return () => {
            cancelAnimationFrame(frame)
            el.removeEventListener("scroll", onScroll)
            el.removeEventListener("wheel", release)
            el.removeEventListener("pointerdown", release)
        }
    }, [])

    useEffect(() => {
        rail.current?.querySelectorAll<HTMLElement>(":scope > article").forEach((card, i) => { card.dataset.active = String(i === active) })
        // On small screens the sector list is a strip: keep the current one in view without moving the page.
        const strip = list.current
        const item = strip?.children[active] as HTMLElement | undefined
        if (strip && item && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: item.offsetLeft - 20, behavior: "smooth" })
    }, [active])

    const go = (index: number) => {
        const el = rail.current
        if (!el) return
        const cards = el.children as unknown as HTMLElement[]
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        target.current = index
        setActive(index)
        el.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft, behavior: reduced ? "auto" : "smooth" })
    }

    const arrow = "grid h-12 w-12 place-items-center rounded-full border border-ink/40 transition-[background-color,opacity,transform] duration-150 hover:bg-ink/10 active:scale-95 disabled:opacity-35"
    return (
        <div className="grid gap-8 lg:grid-cols-[minmax(17rem,0.36fr)_1fr] lg:gap-10">
            <div className="flex min-w-0 flex-col lg:pl-[calc(max(0px,(100vw-86rem)/2)+clamp(1.25rem,4.4vw,4rem))]">
                <div ref={list} role="group" aria-label={labels.list} className="no-bar relative flex gap-6 overflow-x-auto px-5 py-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
                    {sectors.map((sector, i) => (
                        <button
                            key={sector}
                            type="button"
                            aria-pressed={i === active}
                            onClick={() => go(i)}
                            className={cn("sector flex-none py-2 text-left font-title text-lg font-medium tracking-[-0.02em] lg:text-[clamp(1.05rem,1.45vw,1.4rem)]", i === active ? "text-accented" : "text-soft hover:text-ink")}
                        >
                            {sector}
                        </button>
                    ))}
                </div>
                <div className="hidden items-center gap-3 pt-8 lg:flex">
                    <button type="button" className={arrow} aria-label={labels.previous} disabled={active === 0} onClick={() => go(active - 1)}><ArrowLeft size={20} aria-hidden="true" /></button>
                    <button type="button" className={arrow} aria-label={labels.next} disabled={active === sectors.length - 1} onClick={() => go(active + 1)}><ArrowRight size={20} aria-hidden="true" /></button>
                </div>
                <div className="hidden pt-7 lg:block"><Link href={all.href} className="link">{all.label}<ArrowRight size={16} aria-hidden="true" /></Link></div>
            </div>
            <div ref={rail} role="region" aria-label={labels.rail} tabIndex={0} className="rail no-bar relative flex min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 lg:gap-8 lg:px-0">
                {children}
            </div>
            <div className="px-5 lg:hidden"><Link href={all.href} className="link">{all.label}<ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
    )
}
