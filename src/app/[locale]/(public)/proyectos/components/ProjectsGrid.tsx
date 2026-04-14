"use client"

import { useState, useMemo } from "react"
import { projects } from "@/data/projects"
import { ProjectCard } from "./ProjectCard"
import { ProjectFilters } from "./ProjectFilters"
import { motion, AnimatePresence } from "framer-motion"
import { ProjectModal } from "@/components/sections/project-modal"
import { useParams } from "next/navigation"
import type { Project } from "@/types/project.type"
import { cn } from "@/lib/utils"

export function ProjectsGrid() {
  const params = useParams()
  const locale = params.locale as string
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const categories = useMemo(() => {
    const allCats = projects.map(p => p.category || "General")
    return Array.from(new Set(allCats))
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects
    return projects.filter(p => p.category === activeCategory)
  }, [activeCategory])

  if (!projects || projects.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="font-sans text-zinc-500 uppercase tracking-widest text-xs">
          No hay proyectos disponibles
        </p>
      </div>
    )
  }

  const isFiltered = activeCategory !== "all"
  const showCentered = isFiltered && filteredProjects.length === 1

  return (
    <section className="py-20 relative">
      <ProjectFilters 
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div 
        id="projects-grid"
        className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16"
      >
        <motion.div 
          layout
          className={cn(
            "grid grid-cols-1 gap-x-8 gap-y-16",
            showCentered ? "md:grid-cols-1 md:flex md:justify-center" : "md:grid-cols-2 lg:grid-cols-2"
          )}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.5,
                  ease: [0.21, 0.47, 0.32, 0.98]
                }}
                className={cn(showCentered && "w-full max-w-[700px]")}
              >
                <ProjectCard 
                  project={project} 
                  index={index}
                  onClick={(p) => setSelectedProject(p)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal 
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        locale={locale}
      />
    </section>
  )
}

