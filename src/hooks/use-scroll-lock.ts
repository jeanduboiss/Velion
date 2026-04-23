"use client"

import { useEffect } from "react"

type BodySnapshot = {
    position: string
    top: string
    left: string
    right: string
    width: string
    overflow: string
    paddingRight: string
    scrollY: number
}

let lockCount = 0
let snapshot: BodySnapshot | null = null

function apply() {
    const scrollY = window.scrollY
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    snapshot = {
        position: document.body.style.position,
        top: document.body.style.top,
        left: document.body.style.left,
        right: document.body.style.right,
        width: document.body.style.width,
        overflow: document.body.style.overflow,
        paddingRight: document.body.style.paddingRight,
        scrollY,
    }

    document.body.style.position = "fixed"
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = "0"
    document.body.style.right = "0"
    document.body.style.width = "100%"
    document.body.style.overflow = "hidden"
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`

    if (typeof window !== "undefined" && window.__lenis) window.__lenis.stop()
}

function restore() {
    if (!snapshot) return
    const { position, top, left, right, width, overflow, paddingRight, scrollY } = snapshot

    document.body.style.position = position
    document.body.style.top = top
    document.body.style.left = left
    document.body.style.right = right
    document.body.style.width = width
    document.body.style.overflow = overflow
    document.body.style.paddingRight = paddingRight

    window.scrollTo(0, scrollY)
    snapshot = null

    if (typeof window !== "undefined" && window.__lenis) window.__lenis.start()
}

export function useScrollLock(locked: boolean) {
    useEffect(() => {
        if (!locked) return

        if (lockCount === 0) apply()
        lockCount += 1

        return () => {
            lockCount = Math.max(0, lockCount - 1)
            if (lockCount === 0) restore()
        }
    }, [locked])
}
