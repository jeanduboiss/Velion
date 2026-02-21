"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface HoverTextLinkProps {
    href?: string
    children: React.ReactNode
    className?: string
    /** Si es true, renderiza un div en lugar de un Link */
    asDiv?: boolean
}

const rollVariants = {
    initial: { y: 0 },
    hover: { y: "-100%" },
}

const enterVariants = {
    initial: { y: "100%" },
    hover: { y: 0 },
}

const transition = {
    duration: 0.38,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
}

/**
 * HoverTextLink
 * Componente reutilizable que implementa el efecto "Rolling Text" al hacer hover.
 * El texto original sube y un duplicado emerge desde abajo.
 */
export function HoverTextLink({ href, children, className, asDiv = false }: HoverTextLinkProps) {
    const inner = (
        <motion.span
            className={cn(
                "group relative inline-flex flex-col overflow-hidden cursor-pointer",
                className
            )}
            initial="initial"
            whileHover="hover"
        >
            {/* Línea de subrayado animada */}
            <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-current transition-all duration-500 ease-out group-hover:w-full" />

            {/* Texto original — sube al hacer hover */}
            <motion.span
                variants={rollVariants}
                transition={transition}
                className="block"
                aria-hidden="false"
            >
                {children}
            </motion.span>

            {/* Duplicado — sube desde abajo */}
            <motion.span
                variants={enterVariants}
                transition={transition}
                className="absolute inset-0 block"
                aria-hidden="true"
            >
                {children}
            </motion.span>
        </motion.span>
    )

    if (asDiv || !href) return <div>{inner}</div>

    return (
        <Link href={href} className="outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm">
            {inner}
        </Link>
    )
}
