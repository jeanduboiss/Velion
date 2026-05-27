"use client";

import { motion } from "framer-motion";

interface ProjectFiltersProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function ProjectFilters({
  categories,
  activeCategory,
  onCategoryChange,
}: ProjectFiltersProps) {
  return (
    <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16 mb-20 text-center">
      <div
        role="tablist"
        aria-label="Filtrar proyectos por categoría"
        className="flex flex-wrap items-center justify-center gap-6 sm:gap-12"
      >
        <button
          role="tab"
          aria-selected={activeCategory === "all"}
          aria-controls="projects-grid"
          onClick={() => onCategoryChange("all")}
          className="relative py-4 group outline-none"
        >
          <span
            className={`font-title text-sm md:text-lg uppercase tracking-[0.4em] transition-all duration-500 ${
              activeCategory === "all"
                ? "text-white opacity-100"
                : "text-white/20 group-hover:text-white/60 group-hover:tracking-[0.5em]"
            }`}
          >
            Todos
          </span>
          {activeCategory === "all" && (
            <motion.div
              layoutId="activeFilter"
              className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#FF1F2D] shadow-[0_0_10px_#FF1F2D]"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>

        {categories.map((category) => (
          <button
            key={category}
            role="tab"
            aria-selected={activeCategory === category}
            aria-controls="projects-grid"
            onClick={() => onCategoryChange(category)}
            className="relative py-4 group outline-none"
          >
            <span
              className={`font-title text-sm md:text-lg uppercase tracking-[0.4em] transition-all duration-500 ${
                activeCategory === category
                  ? "text-white opacity-100"
                  : "text-white/20 group-hover:text-white/60 group-hover:tracking-[0.5em]"
              }`}
            >
              {category}
            </span>
            {activeCategory === category && (
              <motion.div
                layoutId="activeFilter"
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#FF1F2D] shadow-[0_0_10px_#FF1F2D]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
