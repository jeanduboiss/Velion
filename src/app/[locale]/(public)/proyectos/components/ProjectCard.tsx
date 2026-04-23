"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { BrowserMockup } from "@/components/ui/device-mockups"
import type { Project } from "@/types/project.type"

interface ProjectCardProps {
  project: Project
  index: number
  onClick: (project: Project) => void
}

export function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      viewport={{ once: true }}
      onClick={() => onClick(project)}
      aria-label={`${project.title} — ${project.category}`}
      className="group relative flex flex-col gap-6 cursor-pointer text-left w-full bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5500] rounded-xl"
    >
      {/* Image Container with Browser Mockup */}
      <div className="relative w-full transition-transform duration-500 ease-out group-hover:scale-[1.01]">
        <BrowserMockup src={project.image} alt={project.title} />
        
        {/* Link Arrow Style (Visual overlay on hover) */}
        <div className="absolute right-4 top-12 translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 z-20">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff5500] to-[#e87121] text-white shadow-xl shadow-[#ff5500]/20">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col gap-3 px-1">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-[#ff5500] font-medium">
            {project.category}
          </span>
          <span className="font-sans text-[10px] text-zinc-600 font-medium tabular-nums">
            {project.year}
          </span>
        </div>
        
        <h3 className="font-title text-2xl md:text-3xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-[#ff5500]">
          {project.title}
        </h3>
        
        <p className="line-clamp-2 font-sans text-[15px] leading-relaxed text-zinc-400 font-light">
          {project.description}
        </p>
      </div>
    </motion.button>
  )
}

