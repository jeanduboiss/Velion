"use client"

import { useState } from "react"
import { Pause, Play } from "lucide-react"

export function KeywordTicker({ words, pause, play }: { words: string[]; pause: string; play: string }) {
    const [paused, setPaused] = useState(false)
    return (
        <div data-paused={paused} className="ticker flex h-[3.25rem] flex-none items-center border-t border-ink/12 text-sm font-semibold">
            <div className="min-w-0 flex-1 overflow-hidden">
                <div className="ticker-track flex">
                    {[0, 1].map((copy) => (
                        <ul key={copy} aria-hidden={copy === 1} className="flex flex-none">
                            {words.map((word) => (
                                <li key={word} className="flex items-center whitespace-nowrap pl-10 before:mr-10 before:h-1 before:w-1 before:rounded-full before:bg-spark">{word}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
            <button type="button" aria-label={paused ? play : pause} onClick={() => setPaused((value) => !value)} className="grid h-full w-12 flex-none place-items-center border-l border-ink/12 motion-reduce:hidden">
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
        </div>
    )
}
