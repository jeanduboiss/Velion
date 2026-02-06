"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

function ThemeToggleInner({ lightBg }: { lightBg: boolean }) {
    const { theme, setTheme } = useTheme()
    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={`h-9 w-9 rounded-full transition-all ${lightBg ? "bg-zinc-100 border border-zinc-200 text-zinc-900 hover:bg-zinc-200 hover:text-zinc-900" : "bg-white/5 border border-white/10 text-white hover:text-white hover:bg-white/10"}`}
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}

export function ThemeToggle({ lightBg = false }: { lightBg?: boolean }) {
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <Button
                variant="ghost"
                size="icon"
                className={`h-9 w-9 rounded-full transition-colors ${lightBg ? "bg-zinc-100 border border-zinc-200 text-zinc-600" : "bg-white/5 border border-white/10 text-white/60"}`}
            >
                <span className="sr-only">Toggle theme</span>
            </Button>
        )
    }

    return <ThemeToggleInner lightBg={lightBg} />
}
