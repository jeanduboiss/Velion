"use client";

import { useTranslations } from "next-intl";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  Linkedin,
  Instagram,
  Terminal,
  Code2,
  Palette,
  Megaphone,
} from "lucide-react";
import { CardBackPattern } from "./card-back-pattern";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ══════════════════════════════════════════════════════════
   Datos de los miembros
   ══════════════════════════════════════════════════════════ */

interface MemberConfig {
  id: "jean" | "lucas" | "juan" | "fernando";
  name: string;
  role: string;
  archetype: string;
  icon: React.ReactNode;
  stack: string[];
  socials: { icon: React.ReactNode; href: string }[];
  accentColor: string;
  borderAccent: string;
  bgAccent: string;
  index: string;
}

const MEMBERS: MemberConfig[] = [
  {
    id: "jean",
    name: "Jean Dubois",
    role: "Lead Engineer",
    archetype: "Programador",
    index: "01",
    icon: <Terminal size={24} />,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloud"],
    socials: [
      { icon: <Github size={14} />, href: "#" },
      { icon: <Linkedin size={14} />, href: "#" },
    ],
    accentColor: "text-primary",
    borderAccent: "border-primary/30",
    bgAccent: "bg-primary/10",
  },
  {
    id: "lucas",
    name: "Lucas Cruz",
    role: "Frontend Engineer",
    archetype: "Programador",
    index: "02",
    icon: <Code2 size={24} />,
    stack: ["GSAP", "Framer Motion", "Three.js", "React Native"],
    socials: [
      { icon: <Github size={14} />, href: "#" },
      { icon: <Instagram size={14} />, href: "#" },
    ],
    accentColor: "text-primary",
    borderAccent: "border-primary/30",
    bgAccent: "bg-primary/10",
  },
  {
    id: "juan",
    name: "Juan Andrés",
    role: "Visual Director",
    archetype: "Diseñador",
    index: "03",
    icon: <Palette size={24} />,
    stack: ["Figma", "UI/UX", "Brand Systems", "Motion"],
    socials: [
      { icon: <Instagram size={14} />, href: "#" },
      { icon: <Linkedin size={14} />, href: "#" },
    ],
    accentColor: "text-zinc-200",
    borderAccent: "border-zinc-500/30",
    bgAccent: "bg-zinc-400/10",
  },
  {
    id: "fernando",
    name: "Fernando Benites",
    role: "Growth Strategist",
    archetype: "Marketing",
    index: "04",
    icon: <Megaphone size={24} />,
    stack: ["SEO", "Analytics", "Ads", "Strategy"],
    socials: [
      { icon: <Linkedin size={14} />, href: "#" },
      { icon: <Instagram size={14} />, href: "#" },
    ],
    accentColor: "text-[#FF1F2D]",
    borderAccent: "border-[#FF1F2D]/30",
    bgAccent: "bg-[#FF1F2D]/10",
  },
];

/* ══════════════════════════════════════════════════════════
   Configuración de animación
   ══════════════════════════════════════════════════════════ */

const CARD_W = 320;
const CARD_H = 580;

// Fan angles — fórmula Lusion: (i - 1.5) * 9
const FAN_ANGLES = [-13.5, -4.5, 4.5, 13.5];

// Posiciones finales alineadas horizontalmente
const ALIGNED_GAP = 40;
const TOTAL_W = CARD_W * 4 + ALIGNED_GAP * 3;
const ALIGNED_X = [
  -TOTAL_W / 2 + CARD_W / 2,
  -TOTAL_W / 2 + CARD_W / 2 + CARD_W + ALIGNED_GAP,
  -TOTAL_W / 2 + CARD_W / 2 + (CARD_W + ALIGNED_GAP) * 2,
  -TOTAL_W / 2 + CARD_W / 2 + (CARD_W + ALIGNED_GAP) * 3,
];

/* ══════════════════════════════════════════════════════════
   Cara frontal de la carta
   ══════════════════════════════════════════════════════════ */

function CardFront({ member }: { member: MemberConfig }) {
  const t = useTranslations(`About.team.members.${member.id}`);
  const [firstName, ...lastParts] = member.name.split(" ");
  const lastName = lastParts.join(" ");

  return (
    <div
      className="absolute inset-0 rounded-2xl bg-white/[0.04] backdrop-blur-2xl border border-white/[0.08] p-7 flex flex-col overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
      style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
    >
      {/* Highlight sutil superior — consistente con el glass del resto de la web */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

      {/* Cabecera: icono + socials */}
      <div className="flex items-center justify-between">
        <div className={`${member.accentColor}`}>{member.icon}</div>
        <div className="flex gap-3">
          {member.socials.map((social, i) => (
            <a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 hover:text-white transition-colors duration-200"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Espacio — deja respirar */}
      <div className="mt-auto" />

      {/* Nombre — tipografía como protagonista */}
      <div>
        <h3 className="font-title font-black text-white tracking-tighter leading-[0.9]">
          <span className="block text-[2rem]">{firstName}</span>
          <span className="block text-[2rem]">{lastName}</span>
        </h3>
        <div className={`w-10 h-[2px] mt-3 mb-2 ${member.bgAccent}`} />
        <span
          className={`font-sans text-[10px] tracking-[0.3em] uppercase font-semibold ${member.accentColor}`}
        >
          {member.role}
        </span>
      </div>

      {/* Bio */}
      <p className="text-zinc-500 text-[13px] font-sans leading-relaxed mt-5 flex-1">
        {t("bio")}
      </p>

      {/* Footer: stack + archetype */}
      <div className="pt-4 border-t border-white/[0.06] mt-4">
        <p className="text-[10px] text-zinc-600 font-mono tracking-wider leading-relaxed">
          {member.stack.join(" · ")}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-[10px] text-zinc-700 font-sans">
            {t("education")}
          </span>
          <span
            className={`text-[9px] font-sans font-bold tracking-[0.2em] uppercase ${member.accentColor}`}
          >
            {member.archetype}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   Componente principal — AboutTeam
   ══════════════════════════════════════════════════════════ */

export function AboutTeam() {
  const t = useTranslations("About.team");
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !cardsContainerRef.current) return;
    if (isMobile) {
      const ctx = gsap.context(() => {
        gsap.from(".team-card-wrapper", {
          opacity: 0,
          y: 60,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsContainerRef.current,
            start: "top 85%",
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    }

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length !== 4) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      /* ── Estado inicial: stack centrado, boca abajo, visible ── */
      cards.forEach((card, i) => {
        gsap.set(card, {
          x: 0,
          y: 0,
          scale: 1,
          rotateZ: 0,
          rotateY: 0,
          opacity: 1,
          zIndex: i,
        });
      });

      if (prefersReduced) {
        cards.forEach((card, i) => {
          gsap.set(card, {
            rotateZ: 0,
            rotateY: 180,
            x: ALIGNED_X[i],
            opacity: 1,
            zIndex: i,
          });
        });
        return;
      }

      /* ── Sin pin: sección alta (350vh) + sticky interno ──
         El contenedor sticky mantiene las cartas en el viewport
         mientras la sección scrollea. GSAP solo anima las cartas.

         Timeline normalizado 0→1, mapeado al recorrido de la sección.
         Spread: 0.00 → 0.45
         Fan:    pico a 0.20, desaparece a 0.45
         Flip:   0.35 → 0.70 (izq completa primero)
         Hold:   0.70 → 1.00 (cartas abiertas, legibles)
      */

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      /* Título se desvanece al inicio */
      tl.to(
        titleRef.current,
        {
          opacity: 0,
          y: -40,
          duration: 0.12,
          ease: "none",
        },
        0.02,
      );

      /* ── FASE 1: Spread + Fan aparece (0.00 → 0.20) ──
         Cartas se mueven de stack central a posiciones finales X.
         Fan rotateZ crece de 0 a máximo. */
      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            x: ALIGNED_X[i],
            duration: 0.45,
            ease: "expo.out",
          },
          0.0,
        );

        tl.to(
          card,
          {
            rotateZ: FAN_ANGLES[i],
            duration: 0.18,
            ease: "expo.inOut",
          },
          0.0,
        );
      });

      /* ── FASE 2: Flip secuencial izquierda → derecha (0.35 → 0.70) ──
         Todas empiezan a la vez pero izquierda completa primero. */
      const FLIP_START = 0.35;
      const FLIP_DURATIONS = [0.2, 0.24, 0.28, 0.32];

      cards.forEach((card, i) => {
        tl.set(card, { zIndex: 10 + i }, FLIP_START);
        tl.to(
          card,
          {
            rotateY: 180,
            duration: FLIP_DURATIONS[i],
            ease: "back.inOut(1.4)",
          },
          FLIP_START,
        );
      });

      /* 0.70 → 1.0 = cartas abiertas, legibles */

      /* Flotación continua — Lusion: Math.cos(time*3+i)*10px
         Cada carta oscila en Y con distinto delay, simula que flotan en el aire */
      cards.forEach((card, i) => {
        gsap.to(card, {
          y: 18,
          rotateZ: FAN_ANGLES[i] + (i % 2 === 0 ? 1.5 : -1.5),
          duration: 2.8 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.5,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      id="about-team"
      ref={sectionRef}
      className="relative bg-transparent md:h-[350vh]"
    >
      {/* Fondo parallax */}
      <div className="team-bg-drift absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-[60%] right-[15%] w-[400px] h-[250px] bg-[#FF1F2D]/[0.03] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px]" />
        <div className="absolute top-[30%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
        <div className="absolute top-[70%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
      </div>

      {/* Contenedor sticky — se queda fijo en el viewport mientras la sección scrollea */}
      <div className="relative z-10 md:sticky md:top-0 md:h-screen flex flex-col items-center justify-end pb-[10vh]">
        {/* Título flotante */}
        <div
          ref={titleRef}
          className="absolute top-[12vh] left-0 right-0 z-20 px-6 md:px-16 lg:px-24"
        >
          <div className="max-w-7xl mx-auto space-y-4">
            <div className="flex items-center gap-4">
              <span className="w-12 h-px bg-primary shrink-0" />
              <span className="text-primary font-sans text-[10px] tracking-[0.45em] uppercase font-semibold">
                {t("eyebrow")}
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-title font-black text-white tracking-tighter leading-none">
              {t("title")}
            </h2>
            <p className="text-zinc-500 font-sans text-lg max-w-md">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Área de cartas */}
        <div
          ref={cardsContainerRef}
          className="relative w-full max-w-6xl mx-auto"
          style={{ perspective: "2000px", transformStyle: "preserve-3d" }}
        >
          {/* Desktop: cartas posicionadas absolutamente para animación */}
          <div className="hidden md:flex items-center justify-center h-[600px]">
            {MEMBERS.map((member, i) => (
              <div
                key={member.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="team-card-wrapper absolute"
                style={{
                  width: `${CARD_W}px`,
                  height: `${CARD_H}px`,
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
              >
                {/* Dorso (visible a rotateY 0°) */}
                <CardBackPattern />
                {/* Frente (visible a rotateY 180°) */}
                <CardFront member={member} />
              </div>
            ))}
          </div>

          {/* Mobile */}
          <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 px-6 py-32">
            {MEMBERS.map((member) => (
              <div
                key={member.id}
                className="team-card-wrapper relative"
                style={{ height: "460px" }}
              >
                <div className="absolute inset-0 rounded-2xl bg-white/[0.04] backdrop-blur-2xl border border-white/[0.08] p-6 flex flex-col overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                  <div className="flex items-center justify-between">
                    <div className={`${member.accentColor}`}>{member.icon}</div>
                    <div className="flex gap-3">
                      {member.socials.map((social, si) => (
                        <a
                          key={si}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-600 hover:text-white transition-colors duration-200"
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="mt-auto" />
                  <div>
                    <h3 className="text-2xl font-title font-black text-white tracking-tighter leading-[0.9]">
                      {member.name}
                    </h3>
                    <div
                      className={`w-8 h-[2px] mt-3 mb-2 ${member.bgAccent}`}
                    />
                    <MobileRole member={member} />
                  </div>
                  <MobileBio memberId={member.id} />
                  <MobileFooter member={member} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Subcomponentes mobile para usar hooks de traducción ── */

function MobileRole({ member }: { member: MemberConfig }) {
  return (
    <span
      className={`font-sans text-[9px] tracking-[0.35em] uppercase font-semibold ${member.accentColor}`}
    >
      {member.role}
    </span>
  );
}

function MobileBio({ memberId }: { memberId: MemberConfig["id"] }) {
  const t = useTranslations(`About.team.members.${memberId}`);
  return (
    <p className="text-zinc-400 text-[13px] font-sans leading-relaxed flex-1">
      {t("bio")}
    </p>
  );
}

function MobileFooter({ member }: { member: MemberConfig }) {
  const t = useTranslations(`About.team.members.${member.id}`);
  return (
    <div className="pt-4 border-t border-white/[0.06] mt-4 space-y-3">
      <p className="text-[10px] text-zinc-600 font-mono tracking-wider leading-relaxed">
        {member.stack.join(" · ")}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-zinc-700 font-sans">
          {t("education")}
        </span>
        <span
          className={`text-[9px] font-sans font-bold tracking-[0.2em] uppercase ${member.accentColor}`}
        >
          {member.archetype}
        </span>
      </div>
    </div>
  );
}
