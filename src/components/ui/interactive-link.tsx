"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface InteractiveLinkProps {
    href?: string
    children: React.ReactNode
    className?: string
    /** Si es true, renderiza un div en lugar de un Link de navegación */
    asDiv?: boolean
}

/**
 * InteractiveLink
 *
 * Efecto hover "Text Swap con Skew":
 * - El texto original sube y desaparece con un leve skew en Y.
 * - Una copia idéntica sube desde abajo para reemplazarlo.
 * - El contenedor tiene overflow-hidden para que solo se vea una línea.
 * - Usa Inter Bold con tracking ligeramente cerrado.
 */
export function InteractiveLink({ href, children, className, asDiv = false }: InteractiveLinkProps) {
    const inner = (
        <motion.span
            className={cn(
                "group relative inline-flex overflow-hidden cursor-pointer",
                className
            )}
            initial="rest"
            whileHover="hover"
            animate="rest"
        >
            {/* Subrayado que se expande de izquierda a derecha */}
            <motion.span
                className="absolute bottom-0 left-0 h-[1px] bg-current"
                variants={{
                    rest: { width: "0%" },
                    hover: { width: "100%" },
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Texto original — sube + skew al hacer hover */}
            <motion.span
                className="block"
                variants={{
                    rest: { y: "0%", skewY: 0 },
                    hover: { y: "-110%", skewY: -4 },
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="false"
            >
                {children}
            </motion.span>

            {/* Copia — sube desde abajo con skew */}
            <motion.span
                className="absolute inset-0 block"
                variants={{
                    rest: { y: "110%", skewY: 4 },
                    hover: { y: "0%", skewY: 0 },
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
            >
                {children}
            </motion.span>
        </motion.span>
    )

    if (asDiv || !href) {
        return <div>{inner}</div>
    }

    return (
        <Link
            href={href}
            className="outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm"
        >
            {inner}
        </Link>
    )
}
