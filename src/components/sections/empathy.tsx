"use client"

import React, { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight, Sparkles, Layers, Box, Cpu } from "lucide-react"

const DEMOS = [
    {
        title: "Gourmet Experience",
        category: "Restaurantes",
        technologies: ["Reservas Online", "Menú Digital", "Delivery", "SEO Local"],
        description: "Transforma la experiencia de tus comensales. Desde un menú digital interactivo con fotografías vibrantes hasta un sistema de reservas en tiempo real y gestión de envíos. Todo optimizado para vender más.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
        icon: <Box className="w-5 h-5" />
    },
    {
        title: "E-Commerce Inteligente",
        category: "Tiendas",
        technologies: ["Pagos Seguros", "Carrito", "Inventario", "Fidelización"],
        description: "Una tienda online de alto rendimiento diseñada para convertir visitantes en compradores. Gestión de catálogo a medida, pasarelas de pago ágiles y una experiencia fluida que invita a volver.",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop",
        icon: <Layers className="w-5 h-5" />
    },
    {
        title: "Presencia Ejecutiva",
        category: "Corporativo",
        technologies: ["Identidad", "Integración CRM", "Seguridad", "Portales B2B"],
        description: "Transmite la autoridad y trayectoria de tu empresa. Un diseño institucional impecable con velocidad de carga extrema e integración de CRM para captar clientes potenciales desde el primer minuto.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        icon: <Cpu className="w-5 h-5" />
    }
]

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

// Inline noise texture to avoid external fetch on every page load
const NOISE_STYLE = {
    backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    backgroundRepeat: "repeat",
    backgroundSize: "180px 180px",
} as const

function PremiumCard({ demo, index: _index }: { demo: typeof DEMOS[0], index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);
    const [_isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current || !spotlightRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        // Update the gradient directly on the DOM element to avoid React re-renders
        spotlightRef.current.style.background = `radial-gradient(circle 600px at ${x}px ${y}px, rgba(255,85,0,0.12), transparent 80%)`;
    };

    return (
        <div className="relative flex-shrink-0 w-[90vw] max-w-[1200px] h-[600px] lg:h-[700px] flex items-center justify-center p-4 lg:p-12 perspective-[2000px] pointer-events-auto">
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative w-full h-full rounded-[2.5rem] border border-white/5 bg-[#0a0a0a]/80 backdrop-blur-2xl overflow-hidden group flex flex-col lg:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)] cursor-default"
                whileHover={{ scale: 0.98, rotateY: 2, rotateX: -2 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                // layout={false} previene que framer-motion intente insertar nodos
                // de layout en posiciones que React 19 strict mode ya desmontó
                layout={false}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Spotlight Background Effect */}
                <div
                    ref={spotlightRef}
                    className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                />

                {/* Noise overlay */}
                <div className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none" style={NOISE_STYLE} />

                {/* Left Content Area */}
                <div className="relative z-10 w-full lg:w-[45%] h-[50%] lg:h-full p-8 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/5">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white/70 shadow-inner">
                                {demo.icon}
                            </div>
                            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#ff5500]">
                                {demo.category}
                            </span>
                        </div>
                        <h3 className="text-4xl lg:text-5xl font-title tracking-tight text-white leading-[1.1] drop-shadow-lg">
                            {demo.title}
                        </h3>
                        <p className="text-base lg:text-lg text-white/60 font-medium leading-relaxed">
                            {demo.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-6 lg:mt-0">
                        {demo.technologies.map((tech, i) => (
                            <span key={i} className="px-4 py-2 text-xs font-semibold text-white/70 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Right Image Area */}
                <div className="relative z-10 w-full lg:w-[55%] h-[50%] lg:h-full overflow-hidden p-4 lg:p-8">
                    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/25 transition-colors duration-500 rounded-[2rem] shadow-2xl">
                        <Image
                            src={demo.image}
                            alt={demo.title}
                            fill
                            className="object-cover transform-gpu scale-100 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-[1.5s] ease-[0.16,1,0.3,1]"
                            quality={80}
                            loading="lazy"
                            sizes="(max-width: 1024px) 90vw, 660px"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />

                        {/* Interactive floating elements inside image */}
                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 ease-[0.16,1,0.3,1]">
                            <div className="flex items-center gap-3 bg-black/60 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full shadow-2xl">
                                <Sparkles className="w-4 h-4 text-[#ff5500]" />
                                <span className="text-sm font-semibold text-white tracking-wide">Casos de Éxito</span>
                            </div>
                            <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-2xl rotate-45 group-hover:rotate-0 transition-transform duration-700">
                                <ArrowUpRight className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subtle border shine effect */}
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ff5500]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </motion.div>
        </div>
    );
}


export function Empathy() {
    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const sectionRef = useRef<HTMLElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLDivElement>(null)
    const cardsContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(titleRef.current, { y: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)" })
            gsap.set(cardsContainerRef.current, { autoAlpha: 0, y: 100, x: 0, pointerEvents: "none" })

            // ─── ENFOQUE: CSS sticky + GSAP scrub ─────────────────────────────────
            // NUNCA usar pin:true con Lenis. Lenis intercepta el scroll nativo y el
            // spacer de GSAP queda desfasado → la sección no se bloquea.
            //
            // En cambio: el containerRef tiene height=600vh en CSS.
            // El sectionRef tiene position:sticky;top:0 → se queda visualmente fijo
            // mientras el usuario scrollea los 600vh del contenedor.
            // GSAP solo mapea ese progreso de scroll a las animaciones. Sin pin, sin DOM.
            // ──────────────────────────────────────────────────────────────────────
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom bottom",   // el fondo del contenedor alto = fin natural
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                }
            })

            // 1. Título desaparece y sube
            tl.to(titleRef.current, {
                y: -150,
                autoAlpha: 0,
                scale: 0.9,
                filter: "blur(15px)",
                duration: 1,
                ease: "power2.inOut"
            })

            tl.to({}, { duration: 0.2 })

            // 2. Cartas aparecen desde abajo
            tl.to(cardsContainerRef.current, {
                autoAlpha: 1,
                y: 0,
                pointerEvents: "auto",
                duration: 1.2,
                ease: "power3.out"
            })

            // 3. Scroll horizontal de las cartas
            tl.to(cardsContainerRef.current, {
                x: () => {
                    const track = cardsContainerRef.current
                    if (!track) return 0
                    const zoomStr = window.getComputedStyle(document.documentElement).zoom
                    const zoom = (zoomStr && zoomStr !== "normal") ? parseFloat(zoomStr) : 1
                    const realViewportWidth = document.documentElement.clientWidth / zoom
                    return -(track.scrollWidth - realViewportWidth)
                },
                duration: 5,
                ease: "none"
            })

            tl.to({}, { duration: 1.5 })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        // Contenedor ALTO: su height define cuánto scroll debe consumir el usuario.
        // position:sticky del hijo se ancla dentro de este espacio.
        <div ref={containerRef} style={{ height: "600vh" }} className="relative w-full">
            <section
                ref={sectionRef}
                className="relative !w-[100vw] !max-w-[100vw] h-screen z-20 bg-[#000000] flex flex-col items-center justify-center overflow-hidden"
                // sticky: se queda visualmente pegado al top mientras el padre scrollea
                style={{ position: "sticky", top: 0 }}
            >

                {/* Luces Ambientales Premium y Particulas */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-[10%] left-[20%] w-[60vw] h-[60vw] bg-[#ff5500]/[0.05] blur-[150px] rounded-full mix-blend-screen transform-gpu" />
                    <div className="absolute bottom-[20%] right-[10%] w-[50vw] h-[50vw] bg-[#ff7a2e]/[0.03] blur-[150px] rounded-full mix-blend-screen transform-gpu" />
                    <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay" style={NOISE_STYLE} />
                </div>

                {/* TITULO CENTRAL (Absolute y Centrado Absoluto) */}
                <div
                    ref={titleRef}
                    className="absolute z-40 w-full px-4 flex flex-col items-center justify-center pointer-events-none transform-gpu origin-center"
                >
                    <div className="inline-flex items-center gap-3 px-5 py-2.5 border border-[#ff5500]/20 bg-[#ff5500]/5 backdrop-blur-xl rounded-full mb-8 shadow-[0_0_30px_rgba(255,85,0,0.1)]">
                        <Sparkles className="w-3.5 h-3.5 text-[#ff5500] animate-pulse" />
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-[#ff5500]">Anatomía del éxito</span>
                    </div>

                    <h2 className="text-[clamp(3.5rem,8vw,10rem)] font-title tracking-tighter leading-[0.85] text-white text-center drop-shadow-2xl">
                        El ADN de nuestra <br />
                        <span className="relative inline-block italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-[length:200%_auto] animate-gradient">
                            confianza.
                            <svg className="absolute w-full h-[0.3em] -bottom-[0.1em] left-0 opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="100" strokeDashoffset="0">
                                    <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" fill="freeze" />
                                </path>
                            </svg>
                        </span>
                    </h2>
                </div>

                {/* CONTENEDOR DE CARTAS HOTIZONTAL (Absolute) */}
                <div
                    ref={cardsContainerRef}
                    className="absolute left-0 z-50 flex flex-row items-center h-full gap-12 lg:gap-20 will-change-transform"
                    style={{ width: "max-content", paddingLeft: 'min(10vw, 200px)', paddingRight: 'min(10vw, 200px)' }}
                >
                    {DEMOS.map((demo, i) => (
                        <PremiumCard
                            key={demo.title}
                            demo={demo}
                            index={i}
                        />
                    ))}

                    {/* BLOQUE FINAL DE LLAMADA A LA ACCIÓN */}
                    <div className="flex-shrink-0 w-[400px] h-full flex flex-col items-center justify-center gap-12 pl-10 relative pointer-events-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff5500]/5 to-transparent blur-3xl rounded-full pointer-events-none" />

                        <h3 className="text-4xl lg:text-5xl font-serif text-white text-center italic leading-tight drop-shadow-2xl z-10">
                            Descubrimos <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] to-[#ffaa33]">horizontes.</span>
                        </h3>

                        <Link href={`/${locale}/proyectos`} className="z-10 group">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                layout={false}
                                className="relative h-16 px-10 rounded-full bg-white text-black overflow-hidden flex items-center gap-6 shadow-[0_0_40px_rgba(0,0,0,0.2)] hover:shadow-[0_0_60px_rgba(255,85,0,0.4)] transition-shadow duration-500"
                            >
                                <div className="relative z-10 flex flex-col items-end overflow-hidden h-[40px] justify-center text-left">
                                    <motion.div className="flex flex-col items-start transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full">
                                        <div className="flex flex-col items-start h-[40px] justify-center">
                                            <span className="text-[14px] font-bold uppercase tracking-[0.2em]">Ver Portafolio</span>
                                        </div>
                                        <div className="absolute top-full flex flex-col items-start h-[40px] justify-center text-[#ff5500]">
                                            <span className="text-[14px] font-bold uppercase tracking-[0.2em] w-max">Explorar Ahora</span>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="relative w-10 h-10 flex items-center justify-center bg-black rounded-full group-hover:bg-[#ff5500] transition-colors duration-500">
                                    <ArrowUpRight size={20} className="text-white group-hover:rotate-45 transition-transform duration-500" />
                                </div>
                            </motion.div>
                        </Link>
                    </div>
                </div>

            </section>
        </div>
    )
}
