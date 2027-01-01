"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { FRAGMENT, TRAIL, VERTEX } from "./shader"

function compile(gl: WebGL2RenderingContext) {
    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
        const shader = gl.createShader(type)!
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "shader")
    return program
}

const load = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
})

/**
 * Live version of the page background. It paints over the static gradient once ready, so a browser without
 * a usable GPU, or a failed download, simply keeps the static one.
 */
export function LiveGradient() {
    const canvas = useRef<HTMLCanvasElement>(null)
    const pathname = usePathname()
    const refresh = useRef<() => void>(() => {})

    // A new page brings its own reading limits.
    useEffect(() => { refresh.current() }, [pathname])

    useEffect(() => {
        const el = canvas.current
        const gl = el?.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true })
        if (!el || !gl) return
        const root = document.documentElement
        const still = window.matchMedia("(prefers-reduced-motion: reduce)")
        const abort = new AbortController()
        const on = (target: EventTarget, type: string, fn: (event: never) => void) =>
            target.addEventListener(type, fn as EventListener, { passive: true, signal: abort.signal })

        let program: WebGLProgram
        try { program = compile(gl) } catch { return }
        gl.useProgram(program)
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
        gl.enableVertexAttribArray(gl.getAttribLocation(program, "a"))
        gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0)
        const u = (name: string) => gl.getUniformLocation(program, name)
        const at = Object.fromEntries(["uRes", "uDpr", "uTime", "uLight", "uPast", "uScroll", "uTrail"].map((n) => [n, u(n)]))

        const texture = (unit: number, name: string, wrap: number) => {
            gl.activeTexture(gl.TEXTURE0 + unit)
            gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
            gl.uniform1i(u(name), unit)
        }
        texture(0, "uDark", gl.MIRRORED_REPEAT)
        texture(1, "uPale", gl.MIRRORED_REPEAT)

        let scale = Math.min(window.devicePixelRatio || 1, 2)
        let hero: HTMLElement | null = null
        let light = root.classList.contains("light") ? 1 : 0
        const trail = new Float32Array(TRAIL * 4)
        let head = 0
        const pointer = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.5, tx: 0, ty: 0, last: -9999, seen: false }
        pointer.tx = pointer.x
        pointer.ty = pointer.y
        let frame = 0
        let previous = 0
        let started = 0
        let slow = 0
        let ready = false
        let active = 0

        const resize = () => {
            el.width = Math.round(window.innerWidth * scale)
            el.height = Math.round(window.innerHeight * scale)
            gl.viewport(0, 0, el.width, el.height)
        }
        const draw = (now: number) => {
            const time = still.matches ? 4 : (now - started) / 1000
            const dt = Math.min(now - previous, 50)
            previous = now
            // With nobody touching it, a slow invisible hand keeps stirring the colour.
            if (!still.matches && now - pointer.last > 2200) {
                pointer.tx = window.innerWidth * (0.5 + 0.42 * Math.sin(time * 0.62))
                pointer.ty = window.innerHeight * (0.5 + 0.3 * Math.sin(time * 1.1))
            }
            const ease = 1 - Math.exp(-dt / 90)
            const px = pointer.x
            const py = pointer.y
            pointer.x += (pointer.tx - px) * ease
            pointer.y += (pointer.ty - py) * ease
            const fade = Math.exp(-dt / 420)
            for (let i = 0; i < TRAIL; i++) { trail[i * 4 + 2] *= fade; trail[i * 4 + 3] *= fade }
            const moved = Math.hypot(pointer.x - trail[head * 4], pointer.y - trail[head * 4 + 1])
            if (moved > 46) { head = (head + 1) % TRAIL; trail[head * 4 + 2] = 0; trail[head * 4 + 3] = 0 }
            trail[head * 4] = moved > 46 ? pointer.x : trail[head * 4]
            trail[head * 4 + 1] = moved > 46 ? pointer.y : trail[head * 4 + 1]
            trail[head * 4 + 2] += (pointer.x - px) * 0.9
            trail[head * 4 + 3] += (pointer.y - py) * 0.9

            const y = window.scrollY / window.innerHeight
            const past = hero ? Math.min(1, Math.max(0, (y - 0.25) / 0.6)) : 1
            gl.uniform2f(at.uRes, window.innerWidth, window.innerHeight)
            gl.uniform1f(at.uDpr, el.width / window.innerWidth)
            gl.uniform1f(at.uTime, time + 4)
            gl.uniform1f(at.uLight, light)
            gl.uniform1f(at.uPast, past)
            gl.uniform1f(at.uScroll, y)
            gl.uniform4fv(at.uTrail, trail)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        }

        const loop = (now: number) => {
            frame = requestAnimationFrame(loop)
            // Half rate while nothing is being touched or scrolled.
            const calm = now - active > 1500 && now - started > 2500
            if (calm && now - previous < 30) return
            const gap = now - previous
            draw(now)
            if (!calm && now - started > 3000) {
                slow = gap > 26 && gap < 200 ? slow + 1 : Math.max(0, slow - 1)
                if (slow > 40 && scale > 1) { scale = Math.max(1, scale - 0.5); slow = 0; resize() }
            }
        }
        const run = () => {
            cancelAnimationFrame(frame)
            if (!ready || document.hidden) return
            if (still.matches) { frame = requestAnimationFrame(draw); return }
            frame = requestAnimationFrame(loop)
        }

        refresh.current = () => {
            hero = document.querySelector("[data-hero]")
            run()
        }

        on(window, "pointermove", ((event: PointerEvent) => {
            pointer.tx = event.clientX
            pointer.ty = event.clientY
            if (!pointer.seen) { pointer.x = pointer.tx; pointer.y = pointer.ty; pointer.seen = true }
            pointer.last = active = performance.now()
        }) as (event: never) => void)
        on(window, "scroll", () => { active = performance.now(); if (still.matches) run() })
        on(window, "resize", () => { resize(); if (still.matches) run() })
        on(document, "visibilitychange", run)
        on(still, "change", run)
        on(el, "webglcontextlost", () => { cancelAnimationFrame(frame); ready = false; delete root.dataset.live })
        const theme = new MutationObserver(() => { light = root.classList.contains("light") ? 1 : 0; if (still.matches) run() })
        theme.observe(root, { attributes: true, attributeFilter: ["class"] })

        Promise.all([load("/site/field-dark.png"), load("/site/field-light.png")])
            .then(([dark, pale]) => {
                if (abort.signal.aborted) return
                ;[dark, pale].forEach((image, i) => {
                    gl.activeTexture(gl.TEXTURE0 + i)
                    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
                })
                resize()
                ready = true
                started = previous = active = performance.now()
                refresh.current()
                root.dataset.live = "true"
            })
            .catch(() => {})

        return () => {
            abort.abort()
            theme.disconnect()
            cancelAnimationFrame(frame)
            ready = false
            refresh.current = () => {}
            delete root.dataset.live
        }
    }, [])

    return <canvas ref={canvas} aria-hidden="true" className="live-gradient" />
}
