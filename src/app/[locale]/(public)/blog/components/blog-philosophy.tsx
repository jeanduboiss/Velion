"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STATEMENT =
  "No publicamos para el algoritmo. Publicamos para quienes construyen el futuro digital — los que saben que detrás de cada gran producto hay una forma de pensar que vale la pena compartir.";

const PILLARS = [
  {
    icon: "01",
    title: "Sin ruido",
    desc: "Cada artículo tiene un punto de vista claro. Nada de contenido de relleno.",
  },
  {
    icon: "02",
    title: "Desde la trinchera",
    desc: "Escribimos sobre lo que vivimos: decisiones reales, errores reales, aprendizajes reales.",
  },
  {
    icon: "03",
    title: "Para construir mejor",
    desc: "El objetivo no es impresionar. Es que salgas con algo que cambie cómo haces tu trabajo.",
  },
];

export function BlogPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Eyebrow */
      gsap.from(eyebrowRef.current, {
        opacity: 0,
        x: -24,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: eyebrowRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      /* Word-by-word scrub */
      if (!textRef.current) return;
      const words = textRef.current.innerText.split(" ");
      textRef.current.innerHTML = words
        .map((w) => `<span class="inline-block whitespace-pre">${w} </span>`)
        .join("");

      const spans = textRef.current.querySelectorAll("span");

      gsap.fromTo(
        spans,
        { opacity: 0.1, filter: "blur(3px)", color: "#3f3f46" },
        {
          opacity: 1,
          filter: "blur(0px)",
          color: "#ffffff",
          stagger: 0.065,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "bottom 22%",
            scrub: 2,
          },
        },
      );

      /* Border line draw */
      gsap.from(".philo-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: pillarsRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      /* Pillars stagger */
      gsap.from(".philo-pillar", {
        opacity: 0,
        y: 48,
        stagger: 0.2,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: pillarsRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 px-5 sm:px-8 md:px-12 lg:px-16 overflow-hidden bg-transparent"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Eyebrow */}
        <div ref={eyebrowRef} className="flex items-center gap-4 mb-16">
          <span className="w-10 h-px bg-primary shrink-0" />
          <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
            Por qué existe este blog
          </span>
        </div>

        {/* Scrub statement */}
        <div ref={containerRef} className="max-w-5xl mb-24">
          <p
            ref={textRef}
            className="font-sans font-light text-zinc-600 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.6rem)" }}
          >
            {STATEMENT}
          </p>
        </div>

        {/* Three pillars */}
        <div ref={pillarsRef}>
          <div className="philo-rule h-px w-full bg-white/[0.06] mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PILLARS.map(({ icon, title, desc }) => (
              <div key={icon} className="philo-pillar space-y-5">
                <span
                  className="font-title font-black text-white/[0.06] leading-none select-none"
                  style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
                  aria-hidden
                >
                  {icon}
                </span>
                <div className="space-y-2">
                  <h3 className="font-title font-bold text-white uppercase tracking-widest text-sm">
                    {title}
                  </h3>
                  <p className="font-sans text-zinc-500 text-[14px] leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
