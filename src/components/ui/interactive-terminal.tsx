"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

export interface TerminalTab {
    name: string
    code: string
}

interface InteractiveTerminalProps {
    tabs: TerminalTab[]
    typingSpeed?: number
    className?: string
    isActive?: boolean
}

const DEFAULT_SPEED = 18

export function InteractiveTerminal({
    tabs,
    typingSpeed = DEFAULT_SPEED,
    className = "",
    isActive = true,
}: InteractiveTerminalProps) {
    const [activeIdx, setActiveIdx] = useState(0)
    const [typed, setTyped] = useState("")
    const [copied, setCopied] = useState(false)
    const typingTimerRef = useRef<number | null>(null)
    const copyTimerRef = useRef<number | null>(null)

    const active = tabs[activeIdx]

    useEffect(() => {
        if (!active || !isActive) return
        setTyped("")
        let i = 0
        const full = active.code

        const tick = () => {
            i += 1
            setTyped(full.slice(0, i))
            if (i < full.length) {
                typingTimerRef.current = window.setTimeout(tick, typingSpeed)
            }
        }
        typingTimerRef.current = window.setTimeout(tick, 120)

        return () => {
            if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current)
        }
    }, [active, typingSpeed, isActive])

    const handleCopy = async () => {
        if (!active) return
        try {
            await navigator.clipboard.writeText(active.code)
            setCopied(true)
            if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
            copyTimerRef.current = window.setTimeout(() => setCopied(false), 1600)
        } catch {
            /* noop */
        }
    }

    useEffect(() => {
        return () => {
            if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
        }
    }, [])

    const isDoneTyping = active ? typed.length >= active.code.length : true

    return (
        <div
            className={`absolute top-6 right-0 bottom-0 left-6 overflow-hidden rounded-tl-xl bg-white/[0.04] backdrop-blur-3xl border border-white/[0.08] shadow-2xl ${className}`}
        >
            <div className="flex items-center justify-between bg-white/[0.02] backdrop-blur-2xl border-b border-white/[0.08]">
                <div className="-mb-px flex text-xs font-medium text-white/40">
                    {tabs.map((tab, i) => {
                        const isActive = i === activeIdx
                        return (
                            <button
                                key={tab.name}
                                type="button"
                                onClick={() => setActiveIdx(i)}
                                className={`px-4 py-2 transition-colors border-r ${
                                    isActive
                                        ? "border-r-white/[0.08] border-b border-b-[#ff5500] bg-white/[0.06] text-white/90 backdrop-blur-xl"
                                        : "border-r-white/[0.05] text-white/40 hover:text-white/70 hover:bg-white/[0.03]"
                                }`}
                            >
                                {tab.name}
                            </button>
                        )
                    })}
                </div>
                <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy code"
                    className="mr-2 flex items-center justify-center w-7 h-7 rounded-md text-white/40 hover:text-white/80 hover:bg-white/[0.08] transition-colors"
                >
                    {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#ff7a2e]" />
                    ) : (
                        <Copy className="w-3.5 h-3.5" />
                    )}
                </button>
            </div>
            <pre className="px-5 pt-5 pb-10 font-mono text-[11px] leading-[1.75] text-white/70 overflow-hidden">
                <code>
                    {typed}
                    <span
                        aria-hidden
                        className={`inline-block w-[0.55em] h-[1em] -mb-[2px] align-middle bg-[#ff7a2e] ${
                            isDoneTyping ? "animate-pulse" : "opacity-90"
                        }`}
                    />
                </code>
            </pre>
        </div>
    )
}
