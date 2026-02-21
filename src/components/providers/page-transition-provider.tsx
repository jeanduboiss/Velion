"use client"

import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import * as React from "react"

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const locale = pathname.split('/')[1] || 'es'

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={locale}
                initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                transition={{
                    duration: 0.7,
                    ease: [0.19, 1, 0.22, 1]
                }}
                className="w-full flex-1"
            >
                {children}
            </motion.div>
        </AnimatePresence>
    )
}
