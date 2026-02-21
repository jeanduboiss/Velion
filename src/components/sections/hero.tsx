"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import { HeroTitle } from "./hero-title"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { ArrowUpRight } from "lucide-react"

export function Hero() {
    const t = useTranslations("Hero")
    const tNav = useTranslations("Navbar")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    const phrases = [
        "Legado Digital.",
        "Futuro Sólido.",
        "Diseño Eterno.",
        "Ingeniería Real.",
        "Visión Global."
    ]
    const [index, setIndex] = React.useState(0)

    React.useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % phrases.length)
        }, 3000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div
            className="relative flex min-h-screen flex-col overflow-hidden pt-2 md:pt-3"
        >
            {/* 1. SECCIÓN SUPERIOR: Título Gigante (Hacerlo desvanecer al cambiar idioma) */}
            <motion.div
                key={`title-${locale}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full px-0 select-none pointer-events-none"
            >
                <HeroTitle />
            </motion.div>

            {/* 2. NAVEGACIÓN (Simetria Perfecta + Animaciones) */}
            <div className="w-full mt-4 md:mt-6 relative z-30 pointer-events-auto px-6 md:px-12 lg:px-20">
                <div className="flex justify-end items-center gap-6 md:gap-10">
                    <nav className="flex items-center gap-6 md:gap-8 text-[13px] font-semibold tracking-wide">
                        {[
                            { name: tNav('services'), href: `/${locale}/servicios` },
                            { name: tNav('reviews'), href: `/${locale}/nosotros` },
                            { name: tNav('works'), href: `/${locale}/proyectos` },
                        ].map((link) => (
                            <Link key={link.href} href={link.href} className="group relative overflow-hidden flex flex-col h-[24px] justify-center">
                                <motion.div
                                    className="flex flex-col transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full"
                                >
                                    <span className="text-white py-1">{link.name}</span>
                                    <span className="text-[#ff5500] absolute top-full left-0 py-1">{link.name}</span>
                                </motion.div>
                                <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#ff5500] translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-6">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <LanguageSwitcher />
                        </motion.div>

                        <Link href={`/${locale}/auth/login`}>
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative h-11 px-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden group transition-all duration-300 hover:border-white/40 hover:bg-white/10"
                            >
                                <motion.div
                                    variants={{ hover: { x: ["-100%", "100%"] } }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full pointer-events-none"
                                />
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--x,_50%)_var(--y,_50%),rgba(255,85,0,0.15)_0%,transparent_50%)]"
                                    onMouseMove={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const x = e.clientX - rect.left;
                                        const y = e.clientY - rect.top;
                                        e.currentTarget.style.setProperty("--x", `${x}px`);
                                        e.currentTarget.style.setProperty("--y", `${y}px`);
                                    }}
                                />
                                <div className="relative z-10 flex items-center gap-3">
                                    <span className="text-[12px] font-bold tracking-[0.1em] text-white/90 uppercase group-hover:text-white transition-colors">
                                        Acceso Cliente
                                    </span>
                                    <div className="h-1.5 w-1.5 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
                                </div>
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* 3. SECCIÓN INFERIOR: Sincronizada con la superior (También desvanece al cambiar idioma) */}
            <motion.div
                key={`content-${locale}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex-1 flex items-end pb-8 md:pb-12 relative z-20 px-6 md:px-12 lg:px-20"
            >
                <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-10">
                    <div className="flex flex-col gap-6 max-w-4xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="text-[2rem] sm:text-[3rem] md:text-[4rem] lg:text-[4.6rem] leading-[1.3] font-serif text-white tracking-[-0.03em] flex flex-col"
                        >
                            <span className="block whitespace-nowrap">Sistemas Únicos.</span>
                            <div className="h-[1.2em] relative overflow-hidden mt-1">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={index}
                                        initial={{ y: "-50%", opacity: 0 }}
                                        animate={{ y: "0%", opacity: 1 }}
                                        exit={{ y: "50%", opacity: 0 }}
                                        transition={{
                                            duration: 0.5,
                                            ease: [0.215, 0.61, 0.355, 1]
                                        }}
                                        className="absolute inset-0 whitespace-nowrap text-white/80 flex items-center"
                                    >
                                        {phrases[index]}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col gap-4 pl-1"
                        >
                            <p className="text-sm md:text-[15px] text-white/60 max-w-md font-sans leading-relaxed tracking-wide">
                                Una firma de ingeniería que arquitecta sistemas diseñados para perdurar.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="flex flex-col items-end"
                    >
                        <Link href={`/${locale}/servicios`}>
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative h-14 px-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden group transition-all duration-300 hover:border-[#ff5500]/40 hover:bg-white/10 flex items-center gap-6"
                            >
                                {/* Shimmer */}
                                <motion.div
                                    animate={{ x: ["-100%", "100%"] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent pointer-events-none"
                                />

                                <div className="relative z-10 flex flex-col items-end overflow-hidden h-[40px] justify-center">
                                    <motion.div
                                        className="flex flex-col items-end transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full"
                                    >
                                        <div className="flex flex-col items-end">
                                            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Explorar</span>
                                            <span className="text-[15px] font-serif italic text-white/90">Universo Velion</span>
                                        </div>
                                        <div className="absolute top-full flex flex-col items-end">
                                            <span className="text-[10px] uppercase tracking-[0.3em] text-[#ff5500] font-bold">Explorar</span>
                                            <span className="text-[15px] font-serif italic text-white">Universo Velion</span>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="relative h-10 w-10 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-[#ff5500] transition-colors duration-500">
                                    <ArrowUpRight size={20} className="text-white group-hover:rotate-45 transition-transform duration-500" />
                                </div>
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    )
}
