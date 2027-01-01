"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react"
import { cn } from "@/lib/utils"

const PHONE = "(max-width: 767px)"

/** A wheel of computers. Vertical scroll turns it on large screens; on phones the thumb does. */
export function ComputerWheel({ names, label, header, children }: { names: string[]; label: string; header: ReactNode; children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null)
    const turn = useRef({ p: 0, frame: 0 })
    const drag = useRef({ on: false, moved: false, x: 0, from: 0, lastX: 0, lastT: 0, speed: 0 })
    const [active, setActive] = useState(0)
    const last = names.length - 1

    const set = (p: number) => {
        turn.current.p = p
        root.current?.style.setProperty("--p", p.toFixed(4))
        setActive(Math.min(last, Math.max(0, Math.round(p))))
    }

    const settle = (target: number) => {
        cancelAnimationFrame(turn.current.frame)
        const from = turn.current.p
        const start = performance.now()
        const step = (now: number) => {
            const t = Math.min(1, (now - start) / 380)
            set(from + (target - from) * (1 - (1 - t) ** 4))
            if (t < 1) turn.current.frame = requestAnimationFrame(step)
        }
        turn.current.frame = requestAnimationFrame(step)
    }

    useEffect(() => {
        const el = root.current
        if (!el) return
        const phone = window.matchMedia(PHONE)
        let frame = 0
        const update = () => {
            frame = 0
            if (phone.matches) return
            const room = el.offsetHeight - window.innerHeight
            const raw = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) * last
            const step = Math.floor(raw)
            const t = Math.min(1, Math.max(0, (raw - step - 0.28) / 0.44))
            set(step + t * t * (3 - 2 * t))
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
        const state = turn.current
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => { cancelAnimationFrame(frame); cancelAnimationFrame(state.frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll) }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [last])

    useEffect(() => {
        root.current?.querySelectorAll<HTMLElement>(".wheel-item").forEach((item, i) => { item.dataset.active = String(i === active) })
    }, [active])

    const go = (index: number) => {
        const el = root.current
        if (!el) return
        if (window.matchMedia(PHONE).matches) return settle(index)
        const y = el.getBoundingClientRect().top + window.scrollY + (index / last) * (el.offsetHeight - window.innerHeight)
        if (window.__lenis) window.__lenis.scrollTo(y)
        else window.scrollTo({ top: y, behavior: "smooth" })
    }

    const down = (event: PointerEvent) => {
        drag.current.moved = false
        if (!event.isPrimary || !window.matchMedia(`${PHONE} and (prefers-reduced-motion: no-preference)`).matches) return
        cancelAnimationFrame(turn.current.frame)
        Object.assign(drag.current, { on: true, x: event.clientX, from: turn.current.p, lastX: event.clientX, lastT: event.timeStamp, speed: 0 })
    }
    const move = (event: PointerEvent) => {
        const d = drag.current
        if (!d.on || !event.isPrimary) return
        const dx = event.clientX - d.x
        if (Math.abs(dx) > 8) d.moved = true
        d.speed = (event.clientX - d.lastX) / Math.max(1, event.timeStamp - d.lastT)
        d.lastX = event.clientX
        d.lastT = event.timeStamp
        const p = d.from - dx / (window.innerWidth * 0.8)
        // Past either end it gives way less and less.
        set(p < 0 ? p * 0.3 : p > last ? last + (p - last) * 0.3 : p)
    }
    const up = () => {
        const d = drag.current
        if (!d.on) return
        d.on = false
        const near = Math.abs(d.speed) > 0.3 ? Math.round(d.from) - Math.sign(d.speed) : Math.round(turn.current.p)
        settle(Math.min(last, Math.max(0, near)))
    }

    return (
        <div ref={root} className="wheel" style={{ "--n": names.length } as CSSProperties}>
            <div className="wheel-stage">
                {header}
                {/* Reaching a project with the keyboard turns the wheel to it. */}
                <ul
                    className="wheel-list wrap"
                    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}
                    onDragStart={(event) => event.preventDefault()}
                    onClickCapture={(event) => { if (drag.current.moved) { event.preventDefault(); event.stopPropagation() } }}
                    onFocus={(event) => {
                        const item = (event.target as HTMLElement).closest<HTMLElement>(".wheel-item")
                        const index = item ? Array.from(event.currentTarget.children).indexOf(item) : -1
                        if (index >= 0 && index !== active && (event.target as HTMLElement).matches(":focus-visible")) go(index)
                    }}
                >
                    {children}
                </ul>
                <div role="group" aria-label={label} className="wheel-dots flex justify-center gap-1 md:pb-5 md:pt-3">
                    {names.map((name, i) => (
                        <button key={name} type="button" aria-label={name} aria-pressed={i === active} onClick={() => go(i)} className="grid h-11 w-10 place-items-center md:h-8">
                            <span className={cn("h-1 w-8 rounded-full transition-colors duration-200", i === active ? "bg-accented" : "bg-ink/30")} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
