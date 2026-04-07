"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"

/* ── Path data extraído de Velion-01.svg (viewBox 0 0 2770.5 2048) ── */
const PATHS = [
  // Path 0 — cuerpo principal
  "M1917.14,966.2l47.87-83.78-268.4.62c-15.07-26.11-27.62-51.87-41.64-78.57l-41.12-78.31c9.7-10.45,15.98-20.66,22.95-32.69l28.76-49.62c3.33-5.75,11.21-20.21,6.68-24.05l-45.12-38.16c-10.48-8.86-25.72-25.81-38.31-27.84l-67.84.95c2.07,15.38,3.53,34.38,7.81,49.57l16.87,59.91-44.61-36.98c-9.08-7.53-26.87-21.72-29.18-33.47-6.85-34.84-7.24-65.34-7.51-100.54l138.07-.81c40.42-.24,68.81,47.12,110.52,68.85l39.86-63.55c1.23-1.96,1.82-9.23.18-10.49l-7.54-5.76-69.59-52.56-36.22-26.49-702.34-.18c-28.93-45.3-53.55-90.49-79.11-136.61l-26.11-47.12,886.26-.7,61.51,55.45,127.25,112.34-19.68-53.79-40.03-105.85,53.42,44.56c42.26,35.26,86.95,63.38,128.91,100.45.18,40.08-1.05,75.43-4.9,114.47l136.6,118.38c-6.18,17.01-13.69,27.2-25.68,41.57,41.45,38.96,84.23,73.2,127.02,108.62l72.3,59.83c4.11,3.4,7.3,11.01,5.9,16.7l-151.9.2c-3.79,0-12.53-3.12-16.62-4.18-8.4,6.22-17.49,14.23-23.94,21.77l100.15,90.83-11.24,24.78c-9.18,20.24-16.96,42.43-28.77,62.25l-161.54,74.1c-7.42,3.4-19.43,5.87-29.16,9.29l-67.04-50.01-59.69-42.83c9.06-18.87,16.67-34.35,25.94-50.56ZM2055.84,755.07c9.08,7.41,16.31,13.34,26.59,16.38l-48.72-71.96-46.87-72.65-168.58-.27c15.03,15.36,31.85,27.31,50.21,40.52l36.38,26.17,68.55.86c28.28,18.43,55.1,38.64,82.44,60.95Z",
  // Path 1 — forma V central
  "M1278.36,1465.87l-69.65-121.81-84.04-145.14c-8.77-15.14-31.46-20.3-46.92-25.96l-179.92-65.88-76.24-27.74c-18.39-6.69-37.03-11.24-53.38-24.35l504.63.31,69.68,123.92,138.09,241.78c14.94-22.92,27.36-42.06,40.19-64.47l140.82-246.06c24.62-43.01,46.38-83.11,75.45-125.57l30.42,56.6,82.75,140.46-57.62,104.1-63.17,109.08-74.1,131.13-48.57,84.13-71.26,126.53-52.76,93.21-41.31-74.74-89.96-159.04-73.16-130.51Z",
  // Path 2 — cuerpo secundario
  "M1594.21,1050.94l-43.38,76.4-65.86,118.64c-12.12-14.28-20.48-25.97-27.89-39.53l-35.51-65.02-54.32-95.53-175.17-316.4-26.07-45-79.72-19.92-197.74-50.38-217.47-56.65-241.87-62.36,81.85-2.9,864.51.44,1.42,152.79,82.18,66.45c26.65,20.26,52.85,38.06,77.5,61.39,8.99,8.51,14.14,26.64,20.5,37.76l45.48,79.44,41.27,70.23-49.69,90.14Z",
  // Path 3 — acento superior
  "M1938.9,1516.5l-196.63,142.37c-35.68,25.83-66.65,52.14-107.52,76.46l35.53-65.15,105.83-184.95,67.64-120.1,49.9-87.57,113.03,51.12,34.82,14.89c-1.78,7.53-4.19,17.25-7.63,23.67l-52.66,98.14c-9.16,17.08-25.47,38.93-42.33,51.13Z",
  // Path 4 — detalle lateral
  "M2144.45,1369.49l-2.08-73.79-83.52-36.55c-18.02-7.88-33.09-13.92-54.03-21.33l2.47-51.19,36.86-16.79,146.19-64.47,33.6-13.55c6.29-2.54,16.42,11.94,19.54,17.94l16.91,32.58c1.68,31.59,2.2,63.16,1.69,95.8-.28,18.06-16.79,30.83-27.98,42.01l-69.33,69.28-20.3,20.06Z",
  // Path 5 — pieza pequeña
  "M2296.77,1064.03c-27.56-28.42-32.4-45.31-18.53-82.05,10.77-28.54,25.83-68.96,55.18-80.66-7.18,80.09,2.84,87.73-36.65,162.71Z",
]

/* ── Tiempos por path (delay draw, duration draw) ── */
const PATH_TIMING = [
  { drawDelay: 0.1,  drawDur: 1.6 }, // path 0 - más complejo
  { drawDelay: 0.15, drawDur: 1.0 }, // path 1
  { drawDelay: 0.2,  drawDur: 0.9 }, // path 2
  { drawDelay: 0.25, drawDur: 0.7 }, // path 3
  { drawDelay: 0.3,  drawDur: 0.65}, // path 4
  { drawDelay: 0.35, drawDur: 0.5 }, // path 5
]

// El path más largo termina en: 0.1 + 1.6 = 1.7s
const DRAW_DONE  = 1.75  // momento en que arranca el fill
const FILL_DUR   = 0.55  // duración del llenado
const EXIT_DELAY = 3000  // ms antes de iniciar salida

// Variable de módulo: se resetea en cada recarga completa, persiste entre rutas
let introShown = false

export function LoadingScreen() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (introShown) {
      setVisible(false)
      return
    }
    introShown = true
    const t = setTimeout(() => setVisible(false), EXIT_DELAY)
    return () => clearTimeout(t)
  }, [])

  // Data URL del SVG de máscara: los paths rellenos de blanco = zona visible
  const maskDataUrl = useMemo(() => {
    const paths = PATHS.map(d => `<path d="${d}" fill="white"/>`).join("")
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2770.5 2048">${paths}</svg>`
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
          exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
          suppressHydrationWarning
        >
          {/* Contenedor compartido: SVG stroke + capa gradiente, misma posición y tamaño */}
          <div
            className="relative w-[240px] sm:w-[320px] md:w-[400px]"
            style={{ aspectRatio: "2770.5 / 2048" }}
            aria-label="Velion"
          >
            {/* ── Fase 1: trazado del logo (stroke blanco) ── */}
            <svg
              viewBox="0 0 2770.5 2048"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              {PATHS.map((d, i) => {
                const { drawDelay, drawDur } = PATH_TIMING[i]
                return (
                  <motion.path
                    key={i}
                    d={d}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={18}
                    initial={{
                      pathLength: 0,
                      fill: "rgba(255,255,255,0)",
                      stroke: "rgba(255,255,255,1)",
                    }}
                    animate={{
                      pathLength: 1,
                      fill: "rgba(255,255,255,0)",   // nunca rellena de blanco
                      stroke: "rgba(255,255,255,0)",  // el stroke desaparece al terminar
                    }}
                    transition={{
                      pathLength: { duration: drawDur, delay: drawDelay, ease: "easeInOut" },
                      fill:       { duration: 0 },
                      stroke:     { duration: FILL_DUR, delay: DRAW_DONE },
                    }}
                  />
                )
              })}
            </svg>

            {/* ── Fase 2: gradiente animado enmascarado a la forma del logo ── */}
            <motion.div
              className="absolute inset-0"
              style={{
                WebkitMaskImage: maskDataUrl,
                maskImage: maskDataUrl,
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: FILL_DUR, delay: DRAW_DONE }}
            >
              <AnimatedGradient
                color1="#ff5500"
                color2="#8b1a1a"
                color3="#2a5c8a"
                color4="#0a0a0a"
              />
            </motion.div>
          </div>

          {/* Barra de progreso */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 h-px w-28 bg-white/10 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="absolute inset-0 bg-white/60 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: EXIT_DELAY / 1000 - 0.3, delay: 0.2, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
