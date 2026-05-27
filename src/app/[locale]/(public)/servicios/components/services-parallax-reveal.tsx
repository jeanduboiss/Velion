"use client";

import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Service = {
  number: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
};

type ServiceMedia = { src: string; border: string };

const SERVICE_MEDIA: ServiceMedia[] = [
  { src: "/mockups/jabg-nuclear-mockup.png", border: "border-[#FF1F2D]" },
  { src: "/mockups/VelionFinanceMockup.png", border: "border-[#3b82f6]" },
  { src: "/mockups/VictoriaHighlandersMockup.png", border: "border-[#10b981]" },
  { src: "/mockups/SolugrifosMockup.png", border: "border-[#f59e0b]" },
  { src: "/mockups/SweetFranny.png", border: "border-[#ec4899]" },
];

export function ServicesParallaxReveal() {
  const t = useTranslations("servicios.showcase");
  const sectionRef = useRef<HTMLElement>(null);
  const services = t.raw("services") as Service[];
  const label = t("label");

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const rows = gsap.utils.toArray<HTMLElement>(
        ".spr-row",
        sectionRef.current,
      );
      const timelines: gsap.core.Timeline[] = [];

      if (!reduceMotion) {
        rows.forEach((row) => {
          const side = row.getAttribute("data-side");
          const imageWrap = row.querySelector<HTMLElement>(".spr-image-wrap");
          const content = row.querySelector<HTMLElement>(".spr-content");
          if (!imageWrap || !content) return;

          const imgX = side === "left" ? -320 : 320;
          const imgR = side === "left" ? -25 : 25;
          const ctxX = side === "left" ? 180 : -180;
          const ctxR = side === "left" ? 12 : -12;

          // will-change ANTES del set para que el browser promueva la capa primero
          imageWrap.style.willChange = "transform, opacity";
          content.style.willChange = "transform, opacity";

          gsap.set(imageWrap, {
            x: imgX,
            y: 100,
            rotation: imgR,
            opacity: 0,
            force3D: true,
          });
          gsap.set(content, {
            x: ctxX,
            y: 50,
            rotation: ctxR,
            opacity: 0,
            force3D: true,
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              end: "top 15%",
              scrub: 0.5,
              fastScrollEnd: true,
              onLeave: () => {
                imageWrap.style.willChange = "auto";
                content.style.willChange = "auto";
              },
              onEnterBack: () => {
                imageWrap.style.willChange = "transform, opacity";
                content.style.willChange = "transform, opacity";
              },
            },
          });

          tl.to(
            imageWrap,
            {
              keyframes: [
                { x: imgX * 0.3, y: 28, rotation: imgR * 0.35, opacity: 0.65 },
                { x: 0, y: 0, rotation: 0, opacity: 1 },
              ],
              ease: "power2.out",
              duration: 1,
              force3D: true,
            },
            0,
          );

          tl.to(
            content,
            {
              keyframes: [
                { x: ctxX * 0.3, y: 14, rotation: ctxR * 0.35, opacity: 0.65 },
                { x: 0, y: 0, rotation: 0, opacity: 1 },
              ],
              ease: "power2.out",
              duration: 1,
              force3D: true,
            },
            0.06,
          );

          timelines.push(tl);
        });
      } else {
        rows.forEach((row) => {
          const imageWrap = row.querySelector<HTMLElement>(".spr-image-wrap");
          const content = row.querySelector<HTMLElement>(".spr-content");
          if (imageWrap) gsap.set(imageWrap, { opacity: 1 });
          if (content) gsap.set(content, { opacity: 1 });
        });
      }

      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.clearTimeout(refreshId);
        timelines.forEach((tl) => {
          tl.scrollTrigger?.kill();
          tl.kill();
        });
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="services-reveal-section"
      ref={sectionRef}
      className="relative w-full py-28 md:py-40 overflow-hidden overflow-x-hidden"
    >
      <header className="relative z-10 max-w-[92rem] mx-auto px-4 md:px-8 mb-20 md:mb-32">
        <span className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.4em] uppercase text-[#FF1F2D]">
          <span className="h-px w-10 bg-[#FF1F2D]/60" />
          {label}
        </span>
      </header>

      <div className="relative z-10 max-w-[92rem] mx-auto px-4 md:px-8 flex flex-col gap-40 md:gap-64">
        {services.map((svc, i) => {
          const media = SERVICE_MEDIA[i] ?? SERVICE_MEDIA[0];
          const side: "left" | "right" = i % 2 === 0 ? "left" : "right";

          return (
            <article
              key={svc.number}
              data-side={side}
              className="spr-row grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-20"
            >
              <div
                className={[
                  "spr-image-wrap relative col-span-1 md:col-span-7",
                  "aspect-[4/3] overflow-hidden",
                  "border-[8px]",
                  media.border,
                  side === "right" ? "md:order-2" : "md:order-1",
                ].join(" ")}
              >
                <Image
                  src={media.src}
                  alt={svc.name}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 2rem), min(58vw, 860px)"
                  className="object-cover scale-[1.15] origin-top"
                  quality={90}
                  priority={i === 0}
                />
                <span className="absolute top-6 left-6 font-mono text-[11px] tracking-[0.3em] uppercase text-[#FF1F2D] z-10">
                  {svc.number}
                </span>
              </div>

              <div
                className={[
                  "spr-content col-span-1 md:col-span-5 flex flex-col gap-5",
                  side === "right" ? "md:order-1" : "md:order-2",
                ].join(" ")}
              >
                <p className="font-mono text-[11px] tracking-[0.4em] uppercase text-[#FF1F2D]">
                  {svc.tagline}
                </p>
                <h3 className="font-title text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.9] tracking-tight text-white">
                  {svc.name}
                </h3>
                <p className="text-white/50 text-base md:text-lg leading-relaxed font-light max-w-md">
                  {svc.description}
                </p>
                <ul className="flex flex-wrap gap-2 mt-2">
                  {svc.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-3 py-1 border border-white/10 rounded-full text-xs text-white/60"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
