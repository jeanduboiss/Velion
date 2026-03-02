"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useTranslations } from "next-intl"

const CODE_SNIPPET = `// Velion Codegen v1.0
const config = { misión: "DOMINAR", límite: null };

function generarMensaje() {
  const lineas = [
    "No escribimos código, escribimos destinos.",
    "Transformamos la entropía digital",
    "en sistemas que dominan mercados",
    "y perduran en el tiempo.",
    "",
    "🚀 Operaciones a máximo rendimiento."
  ];

  return lineas.join("\\n");
}`

/* ─── Syntax Highlighter ─── */
function renderHighlightedCode(code: string) {
    const lines = code.split("\n")
    const tokenRegex = /(\bconst\b|\bfunction\b|\breturn\b|\bnull\b|"(?:[^"\\]|\\.)*")/g

    return lines.map((line, lineIndex) => {
        const trimmed = line.trim()

        if (trimmed.startsWith("//")) {
            return (
                <span key={lineIndex} className="block" style={{ color: "#4ade80" }}>
                    {line}
                    {lineIndex < lines.length - 1 && "\n"}
                </span>
            )
        }

        const parts = line.split(tokenRegex).filter(Boolean)

        return (
            <span key={lineIndex} className="block">
                {parts.map((part, idx) => {
                    if (/^"(.|\\n)*"$/.test(part)) {
                        return <span key={idx} style={{ color: "#ffbe00" }}>{part}</span>
                    }
                    if (part === "const" || part === "function" || part === "return") {
                        return <span key={idx} style={{ color: "#00e5ff" }}>{part}</span>
                    }
                    if (part === "null") {
                        return <span key={idx} style={{ color: "#ff007c" }}>{part}</span>
                    }
                    return <span key={idx} className="text-white">{part}</span>
                })}
                {lineIndex < lines.length - 1 && "\n"}
            </span>
        )
    })
}

/* ─── Code Editor con re-escritura en Entry ─── */
function CodeMotivation({ isVisible }: { isVisible: boolean }) {
    const t = useTranslations("home.credo")
    const codeLines = useMemo(() => CODE_SNIPPET.split("\n"), [])
    const [visibleChars, setVisibleChars] = useState(0)
    const [isTyping, setIsTyping] = useState(false)

    // Se reinicia y comienza a tippear cada vez que 'isVisible' (entra en vista)
    useEffect(() => {
        if (isVisible) {
            setVisibleChars(0)
            const startDelay = setTimeout(() => { setIsTyping(true) }, 600)
            return () => clearTimeout(startDelay)
        } else {
            setIsTyping(false)
            setVisibleChars(0)
        }
    }, [isVisible])

    useEffect(() => {
        if (!isTyping) return
        const interval = setInterval(() => {
            setVisibleChars((prev) => {
                if (prev >= CODE_SNIPPET.length) {
                    clearInterval(interval)
                    return prev
                }
                return prev + 1
            })
        }, 18) // Velocidad de escritura
        return () => clearInterval(interval)
    }, [isTyping])

    const displayText = isTyping ? CODE_SNIPPET.slice(0, visibleChars || 1) : ""

    return (
        <motion.div
            className="w-full max-w-[650px] rounded-2xl border border-white/[0.08] overflow-hidden relative z-10 mx-auto"
            style={{
                background: "linear-gradient(145deg, rgba(8,12,20,0.9) 0%, rgba(13,18,30,0.85) 50%, rgba(8,12,20,0.95) 100%)",
                boxShadow: "0 40px 100px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 0 rgba(255,255,255,0.05)",
                backdropFilter: "blur(20px)"
            }}
            whileHover={{ scale: 1.03, rotateX: 3, rotateY: -3, z: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5 bg-black/40 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57] shadow-[0_0_8px_rgba(255,95,87,0.4)]" />
                    <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-[0_0_8px_rgba(255,189,46,0.4)]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-[0_0_8px_rgba(40,200,64,0.4)]" />
                </div>
                <div className="flex-1 text-center font-mono text-[11px] uppercase tracking-widest text-[#ff5500]/80 font-medium flex items-center justify-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500] animate-pulse shadow-[0_0_10px_#ff5500]" />
                    {t("code.title", { fallback: "vision_script.ts" })}
                </div>
                <div className="h-3 w-3" />
            </div>

            <div className="relative overflow-hidden w-full h-[380px] sm:h-[420px]">
                <div
                    className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen"
                    style={{ background: "radial-gradient(circle at 50% 100%, rgba(255,85,0,0.15), transparent 70%)" }}
                />
                <div className="relative flex gap-5 px-6 py-6 sm:px-8 sm:py-8 h-full">
                    {/* Líneas numeradas */}
                    <div className="select-none border-r border-white/[0.06] pr-4 font-mono text-xs leading-[2] text-white/20 h-full">
                        {codeLines.map((_, index) => (
                            <div key={index}>{index + 1}</div>
                        ))}
                    </div>

                    <pre className="flex-1 overflow-hidden whitespace-pre-wrap break-words font-mono text-[14px] leading-[2] text-white sm:text-[15px]">
                        {isTyping ? (
                            <>
                                {renderHighlightedCode(displayText)}
                                {visibleChars < CODE_SNIPPET.length && (
                                    <span className="inline-block w-[2px] h-[1em] align-middle bg-[#ff5500] ml-[2px] shadow-[0_0_8px_#ff5500] animate-pulse" />
                                )}
                            </>
                        ) : (
                            <span className="text-white/5">_</span>
                        )}
                    </pre>
                </div>
            </div>
        </motion.div>
    )
}

/* ─── Main Credo Section Premium ─── */
export function CredoSection() {
    const t = useTranslations("home.credo")
    const containerRef = useRef<HTMLElement>(null)
    const stickyRef = useRef<HTMLDivElement>(null)
    const codeViewRef = useRef<HTMLDivElement>(null)

    // El monitor de vista del cuadro de código
    const isCodeInView = useInView(codeViewRef, { margin: "-20%" })

    // Para difuminar el fondo levemente basado en el progreso
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] })

    return (
        <section
            ref={containerRef}
            className="relative bg-transparent border-t border-white/5 h-[120vh]" // Reducido de 150vh a 120vh para menos espacio muerto
        >
            {/* Ambient background removido para consistencia global */}

            {/* Contenedor que se vuelve pegajoso al llegar arriba */}
            <div ref={stickyRef} className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-16">
                <div className="container mx-auto max-w-7xl px-6 relative z-10 w-full">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                        {/* Izquierda: Textos */}
                        <div className="w-full space-y-8 lg:space-y-12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-white/[0.05] to-transparent border border-white/5 rounded-full shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] mb-8">
                                    <div className="h-1.5 w-1.5 rounded-full bg-[#ff5500] animate-pulse shadow-[0_0_10px_#ff5500]" />
                                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[#ff5500]/90">
                                        {t("eyebrow")}
                                    </span>
                                </div>

                                <h2 className="font-title text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-tighter text-white">
                                    Código de <br />
                                    <span className="italic font-serif font-light text-white/40 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/30 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                                        honor.
                                    </span>
                                </h2>
                            </motion.div>

                            <motion.div
                                className="space-y-6 max-w-md relative"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-[#ff5500] to-transparent" />

                                <p className="font-sans text-xl md:text-2xl text-white/90 leading-tight font-medium tracking-tight pl-8 pt-1">
                                    Arquitectamos legados digitales que trascienden la pantalla.
                                </p>

                                <p className="font-sans text-base md:text-lg text-white/40 leading-relaxed font-light pl-8">
                                    {t("subtitle")} Construimos infraestructuras maestras para los que exigen dominar su categoría. No dejamos nada al azar.
                                </p>
                            </motion.div>
                        </div>

                        {/* Derecha: Editor de Código Magnético */}
                        <div className="relative w-full h-full flex items-center justify-center transform-gpu perspective-1000" ref={codeViewRef}>
                            {/* Glow detrás del código */}
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-[#ff5500]/15 to-transparent blur-[80px] rounded-full z-0 pointer-events-none"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.5 }}
                            />

                            <motion.div
                                className="w-full relative z-10"
                                initial={{ opacity: 0, scale: 0.9, y: 50, rotateX: 10 }}
                                whileInView={{ opacity: 1, scale: 1.05, y: 0, rotateX: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <CodeMotivation isVisible={isCodeInView} />
                            </motion.div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
