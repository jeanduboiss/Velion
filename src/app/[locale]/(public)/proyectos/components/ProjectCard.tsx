"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/types/project.type"

interface ProjectCardProps {
  project: Project
  index: number
  onClick: (project: Project) => void
}

export function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
      viewport={{ once: true }}
      onClick={() => onClick(project)}
      className="group relative flex flex-col gap-5 cursor-pointer"
    >
      {/* Image Container */}
  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-900 border border-white/5 transition-colors duration-500 group-hover:border-[#c2210f]/20">
    <Image
      src={project.image}
      alt={project.title}
      fill
      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:brightness-90"
      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 466px"
      draggable={false}
    />
    
    {/* Hover Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    
    {/* Link Arrow Style (Visual only now) */}
    <div className="absolute right-6 top-6 translate-x-4 translate-y-[-1rem] opacity-0 transition-all duration-500 cubic-bezier(0.21, 0.47, 0.32, 0.98) group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#c2210f] to-[#e87121] text-white shadow-xl shadow-[#c2210f]/20">
        <ArrowUpRight className="h-5 w-5" />
      </div>
    </div>

    {/* Tags on Image */}
    <div className="absolute bottom-6 left-6 flex flex-wrap gap-2 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
      {project.technologies?.slice(0, 3).map((tag) => (
        <span 
          key={tag}
          className="rounded-full border border-white/10 bg-black/60 px-3 py-1 font-sans text-[9px] uppercase tracking-widest text-zinc-300 backdrop-blur-md"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>

  {/* Content */}
  <div className="flex flex-col gap-3 px-1">
    <div className="flex items-center justify-between">
      <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-[#e87121] font-medium">
        {project.category}
      </span>
      <span className="font-sans text-[10px] text-zinc-600 font-medium tabular-nums">
        {project.year}
      </span>
    </div>
    
    <h3 className="font-title text-2xl md:text-3xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-[#e87121]">
      {project.title}
    </h3>
    
    <p className="line-clamp-2 font-sans text-[15px] leading-relaxed text-zinc-400 font-light">
      {project.description}
    </p>

    {project.metrics && (
      <div className="mt-1 flex items-center gap-3 border-t border-white/[0.03] pt-5">
        <span className="font-title text-2xl font-bold text-white tracking-tighter">
          {project.metrics.value}
        </span>
        <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#e87121] mt-1">
          {project.metrics.label}
        </span>
      </div>
    )}
  </div>
    </motion.div>
  )
}

