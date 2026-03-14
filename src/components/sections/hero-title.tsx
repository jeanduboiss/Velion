"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"

/**
 * HeroTitle - Réplica Exacta de Proporciones
 *
 * El texto se escala para llenar el ancho total del viewport.
 * Se eliminan márgenes y se ajusta el kerning (espaciado) 
 * para ser extremadamente compacto como en la referencia.
 */
export function HeroTitle() {
    const { scrollY } = useScroll()

    const [vh, setVh] = React.useState(500)

    React.useEffect(() => {
        setVh(window.innerHeight)

        const handleResize = () => setVh(window.innerHeight)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Animación suave de elevación y desvanecimiento ligada al % del viewport
    const y = useTransform(scrollY, [0, vh * 0.8], [0, -vh * 0.3])
    const opacity = useTransform(scrollY, [0, vh * 0.5], [1, 0])
    const filter = useTransform(scrollY, [0, vh * 0.5], ["blur(0px)", "blur(12px)"])

    // Eliminamos lógica JS compleja que puede fallar en hidratación
    // Usamos VW puro (aprox 38vw para 6 letras anchas como 'velion') 
    // para garantizar que sea GIGANTE siempre

    return (
        <div className="relative w-full select-none overflow-visible p-0 flex items-center justify-center">
            <motion.h1
                className="font-logo font-medium lowercase text-white whitespace-nowrap block title-glow will-change-transform text-center mx-auto tracking-[-0.02em] text-[clamp(3rem,28vw,16rem)] leading-[0.8]"
                style={{
                    y,
                    opacity,
                    filter,
                }}
            >
                velion
            </motion.h1>
        </div>
    )
}
