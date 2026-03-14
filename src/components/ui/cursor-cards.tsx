"use client"

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react"
import { motion, useMotionTemplate, useMotionValue } from "motion/react"

import { cn } from "@/lib/utils"

/* ── Context ── */

interface MouseState {
  mousePositionX: number
  mousePositionY: number
  isWithinRange: boolean
}

const CursorCardsContext = createContext<MouseState>({
  mousePositionX: 0,
  mousePositionY: 0,
  isWithinRange: false,
})

/* ── Container ── */

interface CursorCardsContainerProps {
  children: React.ReactNode
  className?: string
  proximityRange?: number
}

function useMousePosition(proximityRange: number) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const [mouseState, setMouseState] = React.useState<MouseState>({
    mousePositionX: 0,
    mousePositionY: 0,
    isWithinRange: false,
  })

  const handlePointerMovement = useCallback(
    (event: PointerEvent) => {
      if (!wrapperRef.current) return

      // Throttle to animation frames
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0
        if (!wrapperRef.current) return

        const bounds = wrapperRef.current.getBoundingClientRect()
        const { clientX, clientY } = event

        const isInProximity =
          clientX >= bounds.left - proximityRange &&
          clientX <= bounds.right + proximityRange &&
          clientY >= bounds.top - proximityRange &&
          clientY <= bounds.bottom + proximityRange

        setMouseState({
          mousePositionX: clientX,
          mousePositionY: clientY,
          isWithinRange: isInProximity,
        })
      })
    },
    [proximityRange]
  )

  useEffect(() => {
    document.addEventListener("pointermove", handlePointerMovement, { passive: true })
    return () => {
      document.removeEventListener("pointermove", handlePointerMovement)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [handlePointerMovement])

  return { wrapperRef, mouseState }
}

export function CursorCardsContainer({
  children,
  className,
  proximityRange = 400,
}: CursorCardsContainerProps) {
  const { wrapperRef, mouseState } = useMousePosition(proximityRange)

  return (
    <CursorCardsContext.Provider value={mouseState}>
      <div ref={wrapperRef} className={cn("relative", className)}>
        {children}
      </div>
    </CursorCardsContext.Provider>
  )
}

/* ── Card ── */

interface CursorCardProps {
  children?: React.ReactNode
  className?: string
  illuminationRadius?: number
  illuminationColor?: string
  illuminationOpacity?: number
  primaryHue?: string
  secondaryHue?: string
  borderColor?: string
}

function useCardActivation(
  elementRef: React.RefObject<HTMLDivElement | null>,
  globalMouseX: number,
  globalMouseY: number,
  isWithinRange: boolean,
  illuminationRadius: number
) {
  const localMouseX = useMotionValue(-illuminationRadius)
  const localMouseY = useMotionValue(-illuminationRadius)
  const [isCardActive, setIsCardActive] = React.useState(false)
  const prevActiveRef = useRef(false)

  useEffect(() => {
    if (!elementRef.current || !isWithinRange) {
      if (prevActiveRef.current) {
        prevActiveRef.current = false
        setIsCardActive(false)
      }
      localMouseX.set(-illuminationRadius)
      localMouseY.set(-illuminationRadius)
      return
    }

    const rect = elementRef.current.getBoundingClientRect()
    const extendedProximity = 100

    const isNearCard =
      globalMouseX >= rect.left - extendedProximity &&
      globalMouseX <= rect.right + extendedProximity &&
      globalMouseY >= rect.top - extendedProximity &&
      globalMouseY <= rect.bottom + extendedProximity

    if (isNearCard !== prevActiveRef.current) {
      prevActiveRef.current = isNearCard
      setIsCardActive(isNearCard)
    }

    if (isNearCard) {
      localMouseX.set(globalMouseX - rect.left)
      localMouseY.set(globalMouseY - rect.top)
    } else {
      localMouseX.set(-illuminationRadius)
      localMouseY.set(-illuminationRadius)
    }
  }, [
    globalMouseX,
    globalMouseY,
    isWithinRange,
    illuminationRadius,
    localMouseX,
    localMouseY,
  ])

  return { localMouseX, localMouseY, isCardActive }
}

export function CursorCard({
  children,
  className,
  illuminationRadius = 200,
  illuminationColor = "#FFFFFF10",
  illuminationOpacity = 0.8,
  primaryHue = "#93C5FD",
  secondaryHue = "#2563EB",
  borderColor = "#E5E5E5",
}: CursorCardProps) {
  const { mousePositionX, mousePositionY, isWithinRange } = useContext(CursorCardsContext)
  const elementRef = useRef<HTMLDivElement>(null)
  const { localMouseX, localMouseY, isCardActive } = useCardActivation(
    elementRef,
    mousePositionX,
    mousePositionY,
    isWithinRange,
    illuminationRadius
  )

  const gradientBackground = useMotionTemplate`
    radial-gradient(${illuminationRadius}px circle at ${localMouseX}px ${localMouseY}px,
    ${primaryHue},
    ${secondaryHue},
    ${borderColor} 100%
    )
  `

  const illuminationBackground = useMotionTemplate`
    radial-gradient(${illuminationRadius}px circle at ${localMouseX}px ${localMouseY}px,
    ${illuminationColor}, transparent 100%)
  `

  return (
    <div
      ref={elementRef}
      className={cn("group relative rounded-[inherit]", className)}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: gradientBackground }}
      />
      <div className="absolute inset-px rounded-[inherit] bg-[#050505]" />
      <motion.div
        className={cn(
          "pointer-events-none absolute inset-px rounded-[inherit] opacity-0 transition-opacity duration-300",
          isCardActive && "opacity-100"
        )}
        style={{
          background: illuminationBackground,
          opacity: isCardActive ? illuminationOpacity : 0,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
