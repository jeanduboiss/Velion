"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export function BlogHero() {
  const t = useTranslations("ProjectsPage.hero") // Using some existing translations for consistency or just hardcoding if needed

  return (
    <section className="relative w-full pt-32 pb-12 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-[#ff5500]" />
            <span className="text-[11px] font-medium tracking-[0.5em] uppercase text-[#ff5500]">
              Journal
            </span>
            <div className="w-8 h-px bg-[#ff5500]" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-title font-medium text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.9] tracking-[-0.04em] text-white uppercase"
          >
            Ideas que <br />
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
              trascienden
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-8 font-sans text-sm md:text-base text-zinc-500 max-w-xl leading-relaxed uppercase tracking-[0.3em] font-medium"
          >
            Exploramos el límite entre el diseño de elite y la ingeniería de alto rendimiento.
          </motion.p>
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#ff5500]/5 to-transparent pointer-events-none -z-10 blur-[120px]" />
    </section>
  )
}
