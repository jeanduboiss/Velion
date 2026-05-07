"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDots,
  FolderOpen,
  Terminal,
} from "@phosphor-icons/react";

import { getMembers } from "./bento/members.data";
import type {
  Locale,
  MemberData,
  ServiceCardProps,
  ExpertiseCardProps,
} from "./bento/types";

/* ─── Sub-componentes ──────────────────────────────────── */

function StatCard({
  value,
  suffix,
  label,
  icon,
}: {
  value: string;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bento-card flex flex-col items-center justify-center gap-4 p-5 xl:gap-2 xl:p-3">
      <span className="font-title text-[4rem] xl:text-[2.6rem] leading-none tracking-premium text-white font-normal">
        {value}
        <span className="text-white/50 text-[2.5rem] xl:text-[1.6rem]">
          {suffix}
        </span>
      </span>
      <div className="flex items-center gap-2 px-4 py-1.5 xl:px-3 xl:py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
        <span className="text-primary/70">{icon}</span>
        <span className="text-[14px] xl:text-[11px] text-white/60 font-sans">
          {label}
        </span>
      </div>
    </div>
  );
}

function ServiceCard({
  icon,
  title,
  description,
  ctaLabel,
  projectsLabel,
  viewProjectsLabel,
  tags,
}: ServiceCardProps) {
  const locale = useLocale();
  return (
    <div className="bento-card flex flex-col h-full p-0 overflow-hidden">
      {/* Zona superior — titulo, descripcion */}
      <div className="flex flex-col flex-1 p-6 xl:p-7 gap-5 xl:gap-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0e0e0e] border border-white/[0.08] flex items-center justify-center text-primary shrink-0">
            {icon}
          </div>
          <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal">
            {title}
          </h3>
        </div>
        <p className="text-[13px] xl:text-[15px] leading-[1.7] text-white/40 font-sans">
          {description}
        </p>
        {/* Agendar llamada — oculto en laptop, visible en desktop grande */}
        <div className="hidden 2xl:flex flex-1 items-center">
          <Link
            href={`/${locale}/contacto`}
            className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[12px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
          >
            <CalendarDots
              size={15}
              weight="light"
              className="text-primary/60"
            />
            {ctaLabel}
          </Link>
        </div>
      </div>

      {/* Zona inferior — proyectos + marquee: header oculto en laptop */}
      <div className="border-t border-white/[0.06] px-5 xl:px-4 py-4 xl:py-3">
        <div className="hidden 2xl:flex items-center justify-between mb-3 xl:mb-2">
          <span className="text-[14px] xl:text-[12px] text-white/50 font-sans">
            {projectsLabel}
          </span>
          <Link
            href={`/${locale}/proyectos`}
            className="text-[13px] text-white/30 hover:text-primary transition-colors flex items-center gap-1"
          >
            {viewProjectsLabel}
            <ArrowUpRight size={12} weight="light" />
          </Link>
        </div>
        {/* Marquee infinito con fade en bordes */}
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            className="flex gap-3"
            style={{
              width: "max-content",
              animation: "bento-marquee 20s linear infinite",
              willChange: "transform",
            }}
          >
            {[...tags, ...tags, ...tags, ...tags].map((tag, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 pr-4 pl-2 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] whitespace-nowrap"
              >
                <div className="w-8 h-8 rounded-xl bg-white/[0.06] flex items-center justify-center text-white/40 shrink-0">
                  {tag.icon}
                </div>
                <span className="text-[13px] text-white/55">{tag.label}</span>
                <span className="text-[13px] text-white/25 font-normal">
                  {tag.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpertiseCard({
  icon,
  title,
  subtitle,
  stats,
  ctaLabel,
}: ExpertiseCardProps) {
  const locale = useLocale();
  return (
    <div className="bento-card flex flex-col p-5 xl:p-4 h-full expertise-card">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-[#0e0e0e] border border-white/[0.08] flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
        <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal">
          {title}
        </h3>
      </div>
      <p className="text-[13px] xl:text-[15px] leading-[1.7] text-white/40 mb-3 xl:mb-2">
        {subtitle}
      </p>

      <div className="flex flex-col flex-1 justify-around">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`flex items-center justify-between py-2 xl:py-1.5 ${
              i < stats.length - 1 ? "border-b border-white/[0.06]" : ""
            }`}
          >
            <span className="text-[13px] xl:text-[15px] text-white/40">
              {stat.label}
            </span>
            <span className="text-[13px] xl:text-[15px] text-foreground font-normal">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={`/${locale}/contacto`}
        className="mt-3 xl:mt-2 hidden 2xl:flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[12px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
      >
        <CalendarDots size={15} weight="light" className="text-primary/60" />
        {ctaLabel}
      </Link>
    </div>
  );
}

function ProfileCard({
  name,
  role,
  socials,
  ctaLabel,
}: {
  name: string;
  role: string;
  socials: { icon: React.ReactNode; href: string; label: string }[];
  ctaLabel: string;
}) {
  const locale = useLocale();
  return (
    <div className="bento-card flex flex-col items-center justify-center p-5 xl:p-3 text-center h-full">
      <div className="w-16 h-16 xl:w-12 xl:h-12 rounded-full border-2 border-white/[0.08] bg-white/[0.04] flex items-center justify-center mb-3 xl:mb-2 overflow-hidden">
        <Terminal size={24} weight="light" className="text-primary/60" />
      </div>
      <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal">
        {name}
      </h3>
      <p className="text-[13px] xl:text-[15px] text-white/35 mt-0.5 mb-3 xl:mb-2">
        {role}
      </p>
      <div className="flex items-center gap-2 mb-3 xl:mb-2">
        {socials.map((s, i) => (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="w-7 h-7 rounded-full border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/30 transition-colors"
          >
            {s.icon}
          </a>
        ))}
      </div>
      <Link
        href={`/${locale}/nosotros`}
        className="px-5 py-2 rounded-full bg-primary text-white text-[12px] font-normal hover:bg-primary/90 transition-colors"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}

function ServiceRowMobile({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  const locale = useLocale();
  return (
    <Link
      href={`/${locale}/contacto`}
      className="flex items-center justify-between py-3.5 border-b border-white/[0.06] last:border-0"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
        <span className="font-title text-[16px] tracking-[-0.02em] text-white/70">
          {title}
        </span>
      </div>
      <ArrowUpRight size={14} weight="light" className="text-white/30" />
    </Link>
  );
}

function StatusCard({
  statusLabel,
  ctaLabel,
}: {
  statusLabel: string;
  ctaLabel: string;
}) {
  const locale = useLocale();
  return (
    <div className="bento-card flex flex-col justify-center 2xl:justify-between p-5 h-full">
      <div>
        <div className="flex items-center gap-2.5 mb-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="font-title text-[20px] xl:text-[24px] tracking-premium text-white/90 leading-none">
            {statusLabel}
          </span>
        </div>
      </div>
      <Link
        href={`/${locale}/contacto`}
        className="hidden 2xl:flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[12px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
      >
        <CalendarDots size={13} weight="light" className="text-primary/60" />
        {ctaLabel}
      </Link>
    </div>
  );
}

function CounterCard({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix: string;
}) {
  return (
    <div className="bento-card flex flex-col p-5 xl:p-6 h-full">
      <div className="flex items-center gap-2 mb-auto">
        <div className="w-5 h-5 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <FolderOpen size={11} weight="light" className="text-primary/70" />
        </div>
        <span className="text-[13px] xl:text-[15px] text-white/40">
          {label}
        </span>
      </div>
      <div className="mt-4">
        <span
          className="font-title leading-none tracking-[-0.04em] text-white/90"
          style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}
        >
          {value}
        </span>
        <span
          className="font-title leading-none tracking-[-0.04em] text-primary"
          style={{ fontSize: "clamp(2rem, 3vw, 3rem)" }}
        >
          {suffix}
        </span>
      </div>
    </div>
  );
}

function BenefitsCard({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { icon: React.ReactNode; label: string }[];
}) {
  return (
    <div className="bento-card flex flex-col p-5 h-full">
      <div className="mb-4">
        <span className="text-[11px] text-primary/60 font-sans tracking-[0.2em] uppercase block mb-1">
          {eyebrow}
        </span>
        <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal leading-tight">
          {title}
        </h3>
      </div>
      <div className="flex flex-col flex-1 justify-around">
        {items.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 py-2.5 ${
              i < items.length - 1 ? "border-b border-white/[0.06]" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/35 shrink-0">
              {item.icon}
            </div>
            <span className="text-[13px] xl:text-[15px] text-white/55">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Grid content por miembro ─────────────────────────── */

function BentoGridContent({ member }: { member: MemberData }) {
  const t = useTranslations("About.bento");
  return (
    <div className="max-w-[1720px] mx-auto rounded-3xl border border-white/[0.06] bg-[#0c0c0c] p-4 md:p-5 lg:p-3 overflow-hidden lg:h-[calc(100dvh-110px)]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(180px,1fr)_minmax(200px,1.3fr)_minmax(200px,1.3fr)_minmax(140px,0.7fr)] lg:grid-rows-[repeat(6,minmax(0,1fr))] lg:h-full gap-2.5 lg:gap-1.5">
        {/* ── Profile — primero en mobile, lg:col1 rows3-6 ── */}
        <div className="order-first md:order-8 lg:order-none lg:col-start-1 lg:row-start-3 lg:row-span-4 overflow-hidden min-h-0">
          <ProfileCard
            name={member.name}
            role={member.role}
            socials={member.socials}
            ctaLabel={t("profileCta")}
          />
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-3 lg:gap-1.5 md:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2 overflow-hidden min-h-0">
          {member.stats.map((s, i) => (
            <StatCard
              key={i}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              icon={s.icon}
            />
          ))}
        </div>

        {/* ── Service 1 — lg:col2 rows1-3 ── */}
        <div className="hidden md:block lg:col-start-2 lg:row-start-1 lg:row-span-3 min-w-0 overflow-hidden min-h-0">
          <ServiceCard
            icon={member.service1.icon}
            title={member.service1.title}
            description={member.service1.description}
            ctaLabel={t("scheduleCta")}
            projectsLabel={t("completedProjects")}
            viewProjectsLabel={t("viewProjects")}
            tags={member.service1.tags}
          />
        </div>

        {/* ── Service 2 — lg:col3 rows1-3 ── */}
        <div className="hidden md:block lg:col-start-3 lg:row-start-1 lg:row-span-3 min-w-0 overflow-hidden min-h-0">
          <ServiceCard
            icon={member.service2.icon}
            title={member.service2.title}
            description={member.service2.description}
            ctaLabel={t("scheduleCta")}
            projectsLabel={t("completedProjects")}
            viewProjectsLabel={t("viewProjects")}
            tags={member.service2.tags}
          />
        </div>

        {/* ── Services compactos — solo mobile ── */}
        <div className="bento-card md:hidden px-4 py-1 overflow-hidden min-h-0">
          <ServiceRowMobile
            icon={member.service1.icon}
            title={member.service1.title}
          />
          <ServiceRowMobile
            icon={member.service2.icon}
            title={member.service2.title}
          />
        </div>

        {/* ── Expertises — lg:col2-3 rows4-6 ── */}
        <div className="hidden md:grid md:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-start-4 lg:row-span-3 grid-cols-1 md:grid-cols-3 gap-2 lg:gap-1.5 overflow-hidden min-h-0">
          {member.expertises.map((exp, i) => (
            <ExpertiseCard
              key={i}
              icon={exp.icon}
              title={exp.title}
              subtitle={exp.subtitle}
              stats={exp.stats}
              ctaLabel={t("scheduleCta")}
            />
          ))}
        </div>

        {/* ── Status — lg:col4 row1 ── */}
        <div className="hidden md:block lg:col-start-4 lg:row-start-1 overflow-hidden min-h-0">
          <StatusCard
            statusLabel={t("status.available")}
            ctaLabel={t("scheduleCta")}
          />
        </div>

        {/* ── Counter — lg:col4 rows2-3 ── */}
        <div className="lg:col-start-4 lg:row-start-2 lg:row-span-2 overflow-hidden min-h-0">
          <CounterCard
            label={member.counter.label}
            value={member.counter.value}
            suffix={member.counter.suffix}
          />
        </div>

        {/* ── Benefits — lg:col4 rows4-6 ── */}
        <div className="md:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-4 lg:row-span-3 overflow-hidden min-h-0">
          <BenefitsCard
            eyebrow={member.benefits.eyebrow}
            title={member.benefits.title}
            items={member.benefits.items}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Tarjeta landing por miembro ──────────────────────── */

interface MemberLandingCardProps {
  member: MemberData;
  index: number;
  onViewMore: (index: number, rect: DOMRect) => void;
  viewMoreLabel: string;
}

function MemberLandingCard({
  member,
  index,
  onViewMore,
  viewMoreLabel,
}: MemberLandingCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const lastName = member.name.split(" ").pop() || member.name;
  const cardRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (cardRef.current) {
      onViewMore(index, cardRef.current.getBoundingClientRect());
    }
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 1.1,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      aria-label={`${viewMoreLabel} — ${member.name}`}
      className="group/member relative block text-left bg-transparent focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#ff5500]"
    >
      {/* Marco de la foto — retrato editorial 3:5 (alto, cinematico) con nombre overlay */}
      <div className="relative aspect-[3/5] w-full overflow-hidden bg-[#0a0a0a] rounded-[2rem] lg:rounded-[2.5rem] border border-white/10 group-hover/member:border-white/25 transition-colors duration-500">
        {/* Placeholder: apellido gigante en serif (hasta tener foto real) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-sans font-light text-[clamp(4rem,10vw,8rem)] leading-none text-white/[0.08] select-none transition-all duration-[900ms] group-hover/member:text-white/[0.14] group-hover/member:scale-[1.03]"
            aria-hidden="true"
          >
            {lastName}
          </span>
        </div>

        {/* Meta superior — solo numero a la izquierda (el rol ahora es prominente abajo) */}
        <div className="absolute top-7 left-7 right-7 lg:top-8 lg:left-8 lg:right-8 flex items-start justify-between z-10">
          <span className="font-sans text-[11px] tracking-[0.25em] text-white/60 uppercase font-medium">
            {number} / 04
          </span>
        </div>

        {/* Gradient fade desde el fondo para que el nombre se lea sin linea */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-black via-black/85 via-30% to-transparent pointer-events-none"
        />

        {/* Bloque de texto overlay sobre el gradient */}
        <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-9 z-10">
          {/* Rol — label destacado con linea naranja, arriba del nombre */}
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-[1px] w-6 bg-[#ff5500]" />
            <span className="font-sans text-[11px] lg:text-xs uppercase tracking-[0.28em] text-[#ff5500] font-semibold">
              {member.role}
            </span>
          </div>

          {/* Nombre — elemento principal */}
          <h3 className="font-title text-[clamp(1.6rem,2.2vw,2.4rem)] font-medium leading-[0.95] tracking-[-0.02em] text-white">
            {member.name}
          </h3>

          {/* Servicio */}
          <p className="mt-2 font-sans text-sm lg:text-base text-white/50 font-light">
            {member.service1.title}
          </p>

          {/* CTA minimal: linea + label en font-sans Velion */}
          <div className="mt-5 flex items-center gap-3">
            <span className="inline-block h-[1px] w-6 bg-white/50 transition-all duration-500 group-hover/member:w-14 group-hover/member:bg-[#ff5500]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-white/70 font-medium transition-colors duration-500 group-hover/member:text-[#ff5500]">
              {viewMoreLabel}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

/* ─── Componente principal ─────────────────────────────── */

// Timings del modal — fuente de verdad unica, usados en framer-motion transitions
// y en las CSS animations del reveal stagger (pasados como CSS variables).
const MODAL_OPEN_MS = 1000;
const MODAL_CLOSE_MS = 800;
const REVEAL_CARD_OPEN_MS = 1000;
const REVEAL_CARD_CLOSE_MS = 550;
const REVEAL_CARD_STAGGER_MS = 65;
const REVEAL_CARD_OPEN_DELAY_MS = 350;

// Variant compartido para los 3 elementos del header (eyebrow, titulo, subtitulo)
const HEADER_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
} as const;

const HEADER_CONTAINER_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
} as const;

// Origen para la animacion de apertura/cierre del modal (posicion de la tarjeta clickeada)
interface CardOrigin {
  x: number;
  y: number;
  scale: number;
}

// Aplica stagger reveal (in/out) a todas las .bento-card dentro del container.
// Setea CSS custom properties y alterna clases. Hace un unico force-reflow fuera del loop.
type RevealDirection = "in" | "out";
function applyBentoReveal(container: HTMLElement, direction: RevealDirection) {
  const cards = container.querySelectorAll<HTMLElement>(".bento-card");
  const total = cards.length;
  cards.forEach((card, i) => {
    if (direction === "in") {
      card.style.setProperty("--reveal-i", String(i));
    } else {
      card.style.setProperty("--reveal-out-i", String(total - 1 - i));
    }
    card.classList.remove("bento-reveal", "bento-reveal-out");
  });
  // Single reflow out of the loop
  void container.offsetWidth;
  const className = direction === "in" ? "bento-reveal" : "bento-reveal-out";
  cards.forEach((card) => card.classList.add(className));
}

export function AboutBento() {
  const t = useTranslations("About.bento");
  const tTeam = useTranslations("About.team");
  const locale = useLocale() as Locale;
  const members = useMemo(() => getMembers(locale), [locale]);
  const [activeMember, setActiveMember] = useState<number | null>(null);
  // displayedMember sobrevive al cierre: mantiene el contenido montado durante la animacion de cierre
  const [displayedMember, setDisplayedMember] = useState<number | null>(null);
  // Origen desde donde el modal se expande y hacia donde colapsa (centro de la tarjeta clickeada, relativo al centro del viewport)
  const [cardOrigin, setCardOrigin] = useState<CardOrigin>({
    x: 0,
    y: 0,
    scale: 0.15,
  });
  const isOpen = activeMember !== null;
  const modalContentRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  // Handler que abre el modal capturando la posicion de la tarjeta clickeada
  const handleOpenMember = useCallback((index: number, rect: DOMRect) => {
    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    setCardOrigin({
      x: cardCenterX - viewportCenterX,
      y: cardCenterY - viewportCenterY,
      scale: Math.max(0.08, rect.width / window.innerWidth),
    });
    setActiveMember(index);
  }, []);

  // Pausar Lenis mientras el modal esta abierto para bloquear el scroll de fondo
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isOpen) {
      window.__lenis?.stop();
    } else {
      window.__lenis?.start();
    }
  }, [isOpen]);

  // Sincronizar displayedMember con activeMember al abrir / cambiar de miembro.
  // El unmount al cerrar se hace via onExitComplete de AnimatePresence (no setTimeout).
  useEffect(() => {
    if (activeMember !== null) {
      setDisplayedMember(activeMember);
    }
  }, [activeMember]);

  // Orquesta el stagger reveal del bento interno segun el flanco de isOpen y los cambios de miembro.
  // Un solo useEffect cubre los 3 casos: abrir, cerrar, cambiar de miembro.
  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = isOpen;

    // Flanco de cierre: stagger inverso inmediato (los nodos siguen en el DOM gracias a forceMount)
    if (wasOpen && !isOpen) {
      const container = modalContentRef.current;
      if (container) applyBentoReveal(container, "out");
      return;
    }

    // Flanco de apertura o cambio de miembro abierto: stagger in.
    // Doble rAF para esperar el mount del Portal de Radix y que el layout este estable.
    if (isOpen) {
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          const container = modalContentRef.current;
          if (container) applyBentoReveal(container, "in");
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        if (raf2) cancelAnimationFrame(raf2);
      };
    }
  }, [isOpen, activeMember]);

  return (
    <section id="about-bento" className="relative z-10 py-[10vh]">
      <div className="mx-auto max-w-[120rem] px-6 lg:px-12">
        {/* Header de la seccion — mismo estilo que AboutPillars */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={HEADER_CONTAINER_VARIANTS}
          className="flex flex-col items-start mb-12 lg:mb-20"
        >
          <motion.div
            variants={HEADER_ITEM_VARIANTS}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-[1px] w-5 bg-[#ff5500]" />
            <span className="font-sans text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
              {tTeam("eyebrow")}
            </span>
          </motion.div>

          <motion.h2
            variants={HEADER_ITEM_VARIANTS}
            className="font-title font-medium text-[clamp(2.2rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white mb-8"
          >
            {tTeam("titleLine1")} <br />
            {tTeam("titleLine2Prefix")}{" "}
            <span className="font-sans font-light bg-clip-text text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33]">
              {tTeam("titleAccent")}
            </span>
          </motion.h2>

          <motion.p
            variants={HEADER_ITEM_VARIANTS}
            className="text-base lg:text-xl font-sans text-white/40 leading-relaxed max-w-[36rem]"
          >
            {tTeam("subtitle")}
          </motion.p>
        </motion.div>

        {/* Grid 4 tarjetas landing en una fila */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {members.map((member, i) => (
            <MemberLandingCard
              key={i}
              member={member}
              index={i}
              onViewMore={handleOpenMember}
              viewMoreLabel={t("viewMore")}
            />
          ))}
        </div>

        {/* Modal con bentogrid completo — framer-motion AnimatePresence + Radix forceMount */}
        <DialogPrimitive.Root
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) setActiveMember(null);
          }}
        >
          <AnimatePresence onExitComplete={() => setDisplayedMember(null)}>
            {isOpen && (
              <DialogPrimitive.Portal forceMount>
                {/* Overlay: fade + blur manejado por framer */}
                <DialogPrimitive.Overlay asChild forceMount>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: 1,
                      transition: {
                        duration: MODAL_OPEN_MS / 1000,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    }}
                    exit={{
                      opacity: 0,
                      transition: {
                        duration: MODAL_CLOSE_MS / 1000,
                        ease: [0.76, 0, 0.24, 1],
                      },
                    }}
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl"
                  />
                </DialogPrimitive.Overlay>

                {/* Wrapper scrollable centrado */}
                <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto scrollbar-none py-6 px-3 sm:px-6 pointer-events-none">
                  <DialogPrimitive.Content asChild forceMount>
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: cardOrigin.scale,
                        x: cardOrigin.x,
                        y: cardOrigin.y,
                        filter: "blur(16px)",
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        x: 0,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: MODAL_OPEN_MS / 1000,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      }}
                      exit={{
                        opacity: 0,
                        scale: cardOrigin.scale,
                        x: cardOrigin.x,
                        y: cardOrigin.y,
                        filter: "blur(16px)",
                        transition: {
                          duration: MODAL_CLOSE_MS / 1000,
                          ease: [0.76, 0, 0.24, 1],
                        },
                      }}
                      style={{
                        transformOrigin: "center center",
                        // CSS variables consumidas por los keyframes .bento-reveal / .bento-reveal-out
                        ["--reveal-open-ms" as string]: `${REVEAL_CARD_OPEN_MS}ms`,
                        ["--reveal-close-ms" as string]: `${REVEAL_CARD_CLOSE_MS}ms`,
                        ["--reveal-stagger-ms" as string]: `${REVEAL_CARD_STAGGER_MS}ms`,
                        ["--reveal-open-delay-ms" as string]: `${REVEAL_CARD_OPEN_DELAY_MS}ms`,
                      }}
                      className="group/dialog relative w-full max-w-[95vw] lg:max-w-[1760px] rounded-3xl border border-white/10 bg-[#04060b]/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.05)] p-3 sm:p-5 lg:p-6 focus:outline-none pointer-events-auto"
                    >
                      <DialogPrimitive.Title className="sr-only">
                        {displayedMember !== null
                          ? members[displayedMember].name
                          : ""}
                      </DialogPrimitive.Title>

                      {/* Glow radial top — naranja Velion */}
                      <div
                        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[85%] h-72 rounded-full opacity-70 blur-[110px]"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(249,115,22,0.35) 0%, rgba(234,88,12,0.15) 40%, transparent 75%)",
                        }}
                      />

                      {/* Botón cerrar custom */}
                      <DialogPrimitive.Close
                        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:border-[#f97316]/50 hover:bg-[#f97316]/15 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#f97316]/50"
                        aria-label="Cerrar"
                      >
                        <X className="w-4 h-4" />
                      </DialogPrimitive.Close>

                      {/* Contenedor del reveal stagger. Usa displayedMember para sobrevivir al cierre. */}
                      <div ref={modalContentRef} className="relative">
                        {displayedMember !== null && (
                          <BentoGridContent member={members[displayedMember]} />
                        )}
                      </div>
                    </motion.div>
                  </DialogPrimitive.Content>
                </div>
              </DialogPrimitive.Portal>
            )}
          </AnimatePresence>
        </DialogPrimitive.Root>
      </div>

      <style jsx global>{`
        .bento-card {
          background: rgb(14, 14, 14);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          min-height: 0;
          contain: layout style paint;
          content-visibility: auto;
          contain-intrinsic-size: 0 200px;
        }
        .bento-card:hover {
          border-color: rgba(249, 115, 22, 0.25);
          transition: border-color 0.4s ease;
        }
        @keyframes bento-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        /* Reveal stagger (abrir) — duracion y delay via CSS variables desde el wrapper */
        .bento-reveal {
          animation: bento-card-reveal var(--reveal-open-ms, 1000ms)
            cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: calc(
            var(--reveal-open-delay-ms, 350ms) + var(--reveal-i, 0) *
              var(--reveal-stagger-ms, 65ms)
          );
          will-change: transform, opacity, filter;
        }
        @keyframes bento-card-reveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 40px, 0) scale(0.92);
            filter: blur(12px);
          }
          60% {
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0);
          }
        }

        /* Stagger inverso (cerrar) — de atras hacia adelante via --reveal-out-i */
        .bento-reveal-out {
          animation: bento-card-reveal-out var(--reveal-close-ms, 550ms)
            cubic-bezier(0.7, 0, 0.84, 0) both;
          animation-delay: calc(var(--reveal-out-i, 0) * 55ms);
          will-change: transform, opacity, filter;
        }
        @keyframes bento-card-reveal-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, 20px, 0) scale(0.9);
            filter: blur(14px);
          }
        }

        /* Nota: la animacion del contenedor del modal ahora la maneja framer-motion
 (AnimatePresence + motion.div con initial/animate/exit). Ver el JSX arriba. */

        @media (prefers-reduced-motion: reduce) {
          .bento-reveal,
          .bento-reveal-out {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
