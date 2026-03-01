"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const TESTIMONIALS = [
    {
        name: "Martina Ruiz",
        role: "CEO, StartupHub",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 5,
        text: "El equipo de Velion transformó nuestra presencia digital completamente. Entregaron más de lo que prometieron y en tiempo récord.",
    },
    {
        name: "Diego Fernández",
        role: "Fundador, EcoVentures",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
        text: "Profesionales de primer nivel. Entendieron nuestra visión desde el primer día y la ejecutaron con una precisión impresionante.",
    },
    {
        name: "Alejandra Torres",
        role: "Directora de Marketing",
        avatar: "https://randomuser.me/api/portraits/women/67.jpg",
        rating: 5,
        text: "Nuestro sitio web pasó de ser una página básica a una herramienta de ventas real. Los resultados hablan por sí solos.",
    },
    {
        name: "Carlos Méndez",
        role: "CTO, TechFlow",
        avatar: "https://randomuser.me/api/portraits/men/12.jpg",
        rating: 5,
        text: "La calidad del código y del diseño es excepcional. Velion no solo construye sitios, construye experiencias que convierten.",
    },
]

export function Testimonials() {
    return (
        <section className="relative w-full bg-[#fafafa] py-20 lg:py-28 overflow-hidden">
            {/* Subtle top border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14"
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#ff5500]">
                            Testimonios
                        </span>
                    </div>
                    <h2 className="font-title font-black text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-zinc-900">
                        ¿Qué tal lo{" "}
                        <span className="font-serif italic font-normal text-[#ff5500]">
                            hicimos?
                        </span>
                    </h2>
                </motion.div>

                {/* Testimonials grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {TESTIMONIALS.map((testimonial, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: testimonial.rating }).map((_, j) => (
                                    <Star key={j} size={13} className="fill-[#ff5500] text-[#ff5500]" />
                                ))}
                            </div>

                            {/* Text */}
                            <p className="text-zinc-500 text-sm leading-relaxed flex-1 mb-5">
                                &ldquo;{testimonial.text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-9 h-9 rounded-full object-cover"
                                />
                                <div>
                                    <p className="text-zinc-900 text-sm font-semibold leading-tight">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-zinc-400 text-xs mt-0.5">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
