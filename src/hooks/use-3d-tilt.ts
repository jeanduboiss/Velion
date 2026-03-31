"use client"

import { useState, useCallback, useRef } from "react"

export function use3DTilt(settings = { max: 15, perspective: 1000, scale: 1.05 }) {
  const [style, setStyle] = useState({})
  const ref = useRef<HTMLDivElement>(null)

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const card = ref.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const rotateX = ((y - centerY) / centerY) * -settings.max
    const rotateY = ((x - centerX) / centerX) * settings.max

    setStyle({
      transform: `perspective(${settings.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${settings.scale}, ${settings.scale}, ${settings.scale})`,
      transition: "transform 0.1s ease-out"
    })
  }, [settings])

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: `perspective(${settings.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: "transform 0.5s ease-out"
    })
  }, [settings.perspective])

  return { ref, style, onMouseMove, onMouseLeave }
}
