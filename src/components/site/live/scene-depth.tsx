"use client"

import { useEffect } from "react"

/** One listener for the whole page: layers inside the scene under the pointer part by a few pixels. */
export function SceneDepth() {
    useEffect(() => {
        if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
        let current: HTMLElement | null = null
        const leave = () => {
            current?.style.removeProperty("--dx")
            current?.style.removeProperty("--dy")
            current = null
        }
        const move = (event: PointerEvent) => {
            const scene = (event.target as Element | null)?.closest?.<HTMLElement>("[data-scene]") ?? null
            if (scene !== current) leave()
            if (!scene) return
            current = scene
            const box = scene.getBoundingClientRect()
            scene.style.setProperty("--dx", ((event.clientX - box.left) / box.width * 2 - 1).toFixed(3))
            scene.style.setProperty("--dy", ((event.clientY - box.top) / box.height * 2 - 1).toFixed(3))
        }
        window.addEventListener("pointermove", move, { passive: true })
        return () => { window.removeEventListener("pointermove", move); leave() }
    }, [])
    return null
}
