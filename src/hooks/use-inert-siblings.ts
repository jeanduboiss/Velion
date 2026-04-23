"use client"

import { useEffect } from "react"

export function useInertSiblings(active: boolean, selectors: string[]) {
    useEffect(() => {
        if (!active) return
        const touched: HTMLElement[] = []

        for (const selector of selectors) {
            const elements = document.querySelectorAll<HTMLElement>(selector)
            elements.forEach((el) => {
                if (el.hasAttribute("inert")) return
                el.setAttribute("inert", "")
                el.setAttribute("aria-hidden", "true")
                touched.push(el)
            })
        }

        return () => {
            touched.forEach((el) => {
                el.removeAttribute("inert")
                el.removeAttribute("aria-hidden")
            })
        }
    }, [active, selectors])
}
