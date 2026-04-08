"use client"

import { useTranslations } from "next-intl"
import { use3DTilt } from "@/hooks/use-3d-tilt"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import {
  Github,
  Linkedin,
  Instagram,
  Code2,
  Palette,
  Megaphone,
  Terminal,
} from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText)
}

interface MemberConfig {
  id: "jean" | "lucas" | "juan" | "fernando"
  name: string
  role: string
  archetype: string
  icon: React.ReactNode
  stack: string[]
  socials: { icon: React.ReactNode; href: string }[]
  accentColor: string
  borderAccent: string
  bgAccent: string
  index: string
}

const MEMBERS: MemberConfig[] = [
  {
    id: "jean",
    name: "Jean Dubois",
    role: "Lead Engineer",
    archetype: "Programador",
    index: "01",
    icon: <Terminal size={28} />,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloud Architecture"],
    socials: [
      { icon: <Github size={14} />, href: "#" },
      { icon: <Linkedin size={14} />, href: "#" },
    ],
    accentColor: "text-primary",
    borderAccent: "border-primary/30 group-hover:border-primary/60",
    bgAccent: "bg-primary/10",
  },
  {
    id: "lucas",
    name: "Lucas Cruz",
    role: "Frontend Engineer",
    archetype: "Programador",
    index: "02",
    icon: <Code2 size={28} />,
    stack: ["GSAP", "Framer Motion", "Three.js", "React Native"],
    socials: [
      { icon: <Github size={14} />, href: "#" },
      { icon: <Instagram size={14} />, href: "#" },
    ],
    accentColor: "text-primary",
    borderAccent: "border-primary/30 group-hover:border-primary/60",
    bgAccent: "bg-primary/10",
  },
  {
    id: "juan",
    name: "Juan Andrés",
    role: "Visual Director",
    archetype: "Diseñador",
    index: "03",
    icon: <Palette size={28} />,
    stack: ["Figma", "UI/UX", "Brand Systems", "Motion Design"],
    socials: [
      { icon: <Instagram size={14} />, href: "#" },
      { icon: <Linkedin size={14} />, href: "#" },
    ],
    accentColor: "text-zinc-200",
    borderAccent: "border-zinc-500/30 group-hover:border-zinc-400/60",
    bgAccent: "bg-zinc-400/10",
  },
  {
    id: "fernando",
    name: "Fernando Benites",
    role: "Growth Strategist",
    archetype: "Marketing",
    index: "04",
    icon: <Megaphone size={28} />,
    stack: ["Technical SEO", "Analytics", "Performance Ads", "Strategy"],
    socials: [
      { icon: <Linkedin size={14} />, href: "#" },
      { icon: <Instagram size={14} />, href: "#" },
    ],
    accentColor: "text-[#e87121]",
    borderAccent: "border-[#e87121]/30 group-hover:border-[#e87121]/60",
    bgAccent: "bg-[#e87121]/10",
  },
]

function TeamCard({ member }: { member: MemberConfig }) {
  const t = useTranslations(`About.team.members.${member.id}`)
  const { ref, style, onMouseMove, onMouseLeave } = use3DTilt({
    max: 10,
    perspective: 1200,
    scale: 1.03,
  })

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={style}
      className="team-card group relative"
    >
      <div
        className={`relative h-full overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl p-8 flex flex-col transition-all duration-500 ${member.borderAccent}`}
      >
        {/* Hover gradient fill */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {/* Index watermark */}
        <div
          className="absolute top-4 right-6 text-7xl font-cygrotesk font-black text-white/[0.04] leading-none select-none pointer-events-none"
          aria-hidden
        >
          {member.index}
        </div>

        <div className="relative z-10 flex flex-col flex-1 gap-6">
          {/* Icon + socials */}
          <div className="flex items-start justify-between">
            <div
              className={`w-14 h-14 rounded-xl ${member.bgAccent} border border-white/[0.08] flex items-center justify-center ${member.accentColor}`}
            >
              {member.icon}
            </div>
            <div className="flex gap-2">
              {member.socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-white/[0.08] flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/25 transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Identity */}
          <div className="space-y-1">
            <h3 className="text-2xl font-cygrotesk font-bold text-white leading-tight">
              {member.name}
            </h3>
            <span
              className={`font-poppins text-[10px] tracking-[0.35em] uppercase font-semibold ${member.accentColor}`}
            >
              {member.role}
            </span>
          </div>

          {/* Bio */}
          <p className="text-zinc-400 text-sm font-neue-haas leading-relaxed flex-1">
            {t("bio")}
          </p>

          {/* Stack + education */}
          <div className="pt-5 border-t border-white/[0.05] space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {member.stack.map((item) => (
                <span
                  key={item}
                  className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[9px] text-zinc-400 font-mono uppercase tracking-wider"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-zinc-600 font-neue-haas italic tracking-tight">
                {t("education")}
              </span>
              <span
                className={`text-[9px] font-poppins font-bold tracking-[0.25em] uppercase px-2 py-0.5 rounded-full border ${member.borderAccent} ${member.accentColor}`}
              >
                {member.archetype}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AboutTeam() {
  const t = useTranslations("About.team")
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      // Title SplitText reveal
      if (titleRef.current) {
        splitInstance = new SplitText(titleRef.current, { type: "words,chars" })
        gsap.from(splitInstance.chars, {
          opacity: 0,
          yPercent: 110,
          stagger: 0.025,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }

      // Subtitle
      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: subtitleRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })

      // Cards batch reveal
      ScrollTrigger.batch(".team-card", {
        onEnter: (batch) =>
          gsap.from(batch, {
            opacity: 0,
            y: 80,
            stagger: 0.15,
            duration: 1.2,
            ease: "power4.out",
          }),
        start: "top 85%",
        once: false,
      })
    }, sectionRef)

    return () => {
      splitInstance?.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 bg-transparent overflow-hidden"
    >
      {/* Background ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Header */}
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="w-12 h-px bg-primary shrink-0" />
            <span className="text-primary font-poppins text-[10px] tracking-[0.45em] uppercase font-semibold">
              {t("eyebrow")}
            </span>
          </div>
          <div className="overflow-hidden">
            <h2
              ref={titleRef}
              className="text-4xl md:text-6xl lg:text-7xl font-cygrotesk font-black text-white tracking-tighter leading-none"
            >
              {t("title")}
            </h2>
          </div>
          <p ref={subtitleRef} className="text-zinc-500 font-neue-haas text-lg">
            {t("subtitle")}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEMBERS.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}
