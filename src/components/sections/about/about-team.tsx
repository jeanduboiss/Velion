"use client"

import { useTranslations } from "next-intl"
import { use3DTilt } from "@/hooks/use-3d-tilt"
import { motion } from "framer-motion"
import { Github, Linkedin, Instagram, Code2, Palette, Megaphone, Terminal, ExternalLink } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface TeamMemberProps {
  id: string
  name: string
  role: string
  icon: React.ReactNode
  stack: string[]
  socials: { icon: React.ReactNode; href: string }[]
  index: number
}

function TeamCard({ id, name, role, icon, stack, socials, index }: TeamMemberProps) {
  const t = useTranslations(`About.team.members.${id}`)
  const { ref, style, onMouseMove, onMouseLeave } = use3DTilt()

  return (
    <div 
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="team-card relative group"
      style={style}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl p-8 flex flex-col h-full transition-all duration-500 group-hover:border-primary/30 group-hover:bg-white/[0.05]">
        {/* Liquid Glass Overlay Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-start justify-between">
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              {icon}
            </div>
            <div className="flex gap-3">
              {socials.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-cygrotesk font-bold text-white leading-none mb-2">{name}</h3>
            <span className="text-primary font-poppins text-xs tracking-widest uppercase font-semibold">{role}</span>
          </div>

          <p className="text-zinc-400 text-sm font-neue-haas leading-relaxed min-h-[4rem]">
            {t("bio")}
          </p>

          <div className="space-y-4 pt-4 border-t border-white/[0.06]">
             <div className="flex flex-wrap gap-2">
                {stack.map((item, i) => (
                  <span key={i} className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] text-zinc-300 font-mono uppercase tracking-wider">
                    {item}
                  </span>
                ))}
             </div>
             <div className="text-[10px] text-zinc-500 font-medium tracking-tighter uppercase italic">
                {t("education")}
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AboutTeam() {
  const t = useTranslations("About.team")
  const containerRef = useRef<HTMLDivElement>(null)

  const members: Omit<TeamMemberProps, "index">[] = [
    {
      id: "jean",
      name: "Jean Dubois",
      role: "Lead Engineer",
      icon: <Terminal size={32} />,
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloud Architecture"],
      socials: [
        { icon: <Github size={16} />, href: "#" },
        { icon: <Linkedin size={16} />, href: "#" }
      ]
    },
    {
      id: "lucas",
      name: "Lucas Cruz",
      role: "Frontend Engineer",
      icon: <Code2 size={32} />,
      stack: ["GSAP", "Framer Motion", "Three.js", "React Native"],
      socials: [
        { icon: <Github size={16} />, href: "#" },
        { icon: <Instagram size={16} />, href: "#" }
      ]
    },
    {
      id: "juan",
      name: "Juan Andrés",
      role: "Visual Director",
      icon: <Palette size={32} />,
      stack: ["Figma", "UI/UX", "Brand Systems", "Awwwards"],
      socials: [
        { icon: <ExternalLink size={16} />, href: "#" },
        { icon: <Instagram size={16} />, href: "#" }
      ]
    },
    {
      id: "fernando",
      name: "Fernando Benites",
      role: "Growth Strategist",
      icon: <Megaphone size={32} />,
      stack: ["Technical SEO", "Performance", "Business Strategy", "Ads"],
      socials: [
        { icon: <Linkedin size={16} />, href: "#" },
        { icon: <Instagram size={16} />, href: "#" }
      ]
    }
  ]

  useEffect(() => {
    const cards = document.querySelectorAll(".team-card")
    
    gsap.from(cards, {
      opacity: 0,
      y: 100,
      stagger: 0.2,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    })
  }, [])

  return (
    <section className="py-32 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="space-y-4 max-w-2xl">
          <span className="text-primary font-poppins text-sm tracking-[0.2em] uppercase font-semibold">
            {t("eyebrow")}
          </span>
          <h2 className="text-4xl md:text-6xl font-cygrotesk font-bold text-white tracking-tighter">
            {t("title")}
          </h2>
        </div>

        <div 
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {members.map((member, i) => (
            <TeamCard key={member.id} {...member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
