"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

/* ─── Tipos ────────────────────────────────────────────── */

interface Pillar {
  number: string;
  title: string;
  description: string;
}

/* ─── Datos (contenido desde traducciones) ─────────────── */

const PILLAR_KEYS = ["craft", "engineering", "impact"] as const;

/* ─── Animation variants ───────────────────────────────── */

const EASE_EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const headerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const headerChildVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: EASE_EXPO_OUT },
  },
};

const pillarRowVariants = {
  hidden: { opacity: 0, y: 60, filter: "blur(12px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.1,
      delay: 0.2 + i * 0.18,
      ease: EASE_EXPO_OUT,
    },
  }),
};

/* ─── Fila individual de pilar ─────────────────────────── */

function PillarRow({ pillar, index }: { pillar: Pillar; index: number }) {
  return (
    <motion.div
      custom={index}
      variants={pillarRowVariants}
      className="group relative flex flex-col"
    >
      {/* Numero watermark arriba */}
      <span
        className="block font-title font-medium text-[clamp(4rem,8vw,7rem)] leading-[0.8] text-white/[0.08] tracking-[-0.04em] select-none transition-colors duration-700 group-hover:text-white/[0.14] mb-6"
        aria-hidden="true"
      >
        {pillar.number}
      </span>

      {/* Eyebrow */}
      <div className="flex items-center gap-3 mb-4">
        <div className="h-[1px] w-8 bg-[#FF1F2D] transition-all duration-700 group-hover:w-14" />
        <span className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-[#FF1F2D]">
          Pilar {pillar.number}
        </span>
      </div>

      {/* Titulo */}
      <h3 className="font-title font-medium text-[clamp(1.6rem,2.2vw,2.4rem)] leading-[1] tracking-[-0.03em] text-white mb-5">
        {pillar.title}
      </h3>

      {/* Descripcion */}
      <p className="text-sm lg:text-base font-sans text-white/45 leading-relaxed">
        {pillar.description}
      </p>
    </motion.div>
  );
}

/* ─── Componente principal ─────────────────────────────── */

export function AboutPillars() {
  const t = useTranslations("About.pillars");

  const pillars: Pillar[] = PILLAR_KEYS.map((key, i) => ({
    number: String(i + 1).padStart(2, "0"),
    title: t(`items.${key}.title`),
    description: t(`items.${key}.description`),
  }));

  return (
    <section
      id="about-pillars"
      className="relative z-10 py-[12vh] lg:py-[18vh]"
    >
      <div className="mx-auto max-w-[120rem] px-6 lg:px-12">
        {/* Header con stagger */}
        <motion.div
          variants={headerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-start mb-8 lg:mb-16"
        >
          {/* Eyebrow */}
          <motion.div
            variants={headerChildVariants}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-[1px] w-5 bg-[#FF1F2D]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-[#FF1F2D]">
              {t("eyebrow")}
            </span>
          </motion.div>

          {/* Titulo con acento en serif */}
          <motion.h2
            variants={headerChildVariants}
            className="font-title font-medium text-[clamp(2.2rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white mb-8"
          >
            {t("titleLine1")} <br />
            {t("titleLine2Prefix")}{" "}
            <span className="font-sans font-light bg-clip-text text-transparent bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D]">
              {t("titleAccent")}
            </span>
          </motion.h2>

          {/* Subtitulo */}
          <motion.p
            variants={headerChildVariants}
            className="text-base lg:text-xl font-sans text-white/40 leading-relaxed max-w-[36rem]"
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>

        {/* Separador superior */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/15 to-transparent mb-16 lg:mb-24" />

        {/* Pilares en una sola fila (3 columnas en desktop) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18, delayChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16"
        >
          {pillars.map((pillar, i) => (
            <PillarRow key={pillar.number} pillar={pillar} index={i} />
          ))}
        </motion.div>

        {/* Separador inferior */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/15 to-transparent mt-16 lg:mt-24" />
      </div>
    </section>
  );
}
