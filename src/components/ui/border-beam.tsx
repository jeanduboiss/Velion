'use client'

import { cn } from '@/lib/utils'

interface BorderBeamProps {
  /** Longitud total del gusanito en px */
  length?: number
  /** Grosor en px */
  thickness?: number
  /** Duración de una vuelta completa en segundos */
  duration?: number
  /** Delay negativo para desfasar la animación */
  delay?: number
  color?: string
  className?: string
  style?: React.CSSProperties
}

/**
 * Gusanito con cabeza brillante y cola larga que se desvanece.
 * Implementado con CSS puro (offset-path + @keyframes), sin motion/framer.
 */
export function BorderBeam({
  className,
  length = 80,
  thickness = 1.5,
  duration = 12,
  delay = 0,
  color = '#e87121',
  style,
}: BorderBeamProps) {
  const gradient = `linear-gradient(90deg, transparent 0%, ${color}00 5%, ${color}15 20%, ${color}40 40%, ${color}80 60%, ${color}cc 78%, ${color} 100%)`
  const path = 'inset(1px round 14px)'

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]', className)}
      style={style}
    >
      <div
        style={{
          position: 'absolute',
          width: length,
          height: thickness,
          background: gradient,
          borderRadius: thickness,
          filter: `drop-shadow(0 0 3px ${color}60)`,
          offsetPath: path,
          WebkitOffsetPath: path,
          offsetRotate: 'auto',
          offsetAnchor: `${length}px ${thickness / 2}px`,
          animation: `border-beam-travel ${duration}s linear ${-delay}s infinite`,
        } as React.CSSProperties}
      />
    </div>
  )
}
