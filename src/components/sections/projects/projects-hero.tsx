"use client"

import React from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { projects } from "@/data/projects"

export const ProjectsHero = () => {
  const t = useTranslations("ProjectsPage.hero")
  
  // Duplicate projects to fill the screen space and ensure a "full" look
  const doubledProjects = [...projects, ...projects, ...projects]
  
  // Use two rows instead of three, with repeated projects
  const firstRow = doubledProjects.slice(0, 6)
  const secondRow = doubledProjects.slice(3, 9)

  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 }

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 800]),
    springConfig
  )
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -800]),
    springConfig
  )
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  )
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  )
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  )
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-500, 200]),
    springConfig
  )

  return (
    <div
      ref={ref}
      className="h-[250vh] py-40 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((project, idx) => (
            <ProductCard
              project={project}
              translate={translateX}
              key={project.id + "-row1-" + idx}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row space-x-20 mb-20">
          {secondRow.map((project, idx) => (
            <ProductCard
              project={project}
              translate={translateXReverse}
              key={project.id + "-row2-" + idx}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export const Header = () => {
  const t = useTranslations("ProjectsPage.hero")
  return (
    <div className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full left-0 top-0">
      <h1 className="text-2xl md:text-7xl font-bold dark:text-white font-cygrotesk uppercase tracking-tighter">
        {t("title")}
      </h1>
      <p className="max-w-2xl text-base md:text-xl mt-8 dark:text-neutral-200 font-poppins">
        {t("subtitle")} <span className="text-primary italic font-serif">{t("subtitleHighlight")}</span>
        <br />
        <span className="text-zinc-500 mt-4 block">
          {t("description")}
        </span>
      </p>
    </div>
  )
}

export const ProductCard = ({
  project,
  translate,
}: {
  project: any
  translate: MotionValue<number>
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={project.title}
      className="group/product h-96 w-[30rem] relative flex-shrink-0"
    >
      <div
        className="block group-hover/product:shadow-2xl"
      >
        <Image
          src={project.image}
          height="600"
          width="600"
          className="object-cover object-left-top absolute h-full w-full inset-0 rounded-2xl"
          alt={project.title}
        />
      </div>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none transition-opacity duration-500 rounded-2xl"></div>
      <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white font-neue-haas uppercase tracking-widest text-sm transition-opacity duration-500">
        {project.title}
      </h2>
    </motion.div>
  )
}
