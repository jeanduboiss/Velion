"use client"

import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useInView } from "framer-motion"
import { cn } from "@/lib/utils"
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react"

/* ─── Magnetic Button ─── */
function MagneticButton({ children, className }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLButtonElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 200, damping: 20 })
    const springY = useSpring(y, { stiffness: 200, damping: 20 })

    function handleMouse(e: React.MouseEvent) {
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const px = e.clientX - rect.left - rect.width / 2
        const py = e.clientY - rect.top - rect.height / 2
        x.set(px * 0.3)
        y.set(py * 0.3)
    }

    function handleLeave() {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.button
            ref={ref}
            className={className}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouse}
            onMouseLeave={handleLeave}
            whileTap={{ scale: 0.96 }}
        >
            {children}
        </motion.button>
    )
}

/* ─── Animated Input ─── */
function AnimatedInput({
    label,
    type = "text",
    name,
    required = false,
    isTextarea = false,
    delay = 0,
}: {
    label: string
    type?: string
    name: string
    required?: boolean
    isTextarea?: boolean
    delay?: number
}) {
    const [isFocused, setIsFocused] = useState(false)
    const [hasValue, setHasValue] = useState(false)

    const inputProps = {
        name,
        required,
        className: cn(
            "peer w-full bg-transparent border-0 border-b-2 border-white/10 px-0 py-4 text-[15px] font-sans text-white placeholder-transparent outline-none transition-all duration-500",
            "focus:border-brand-accent",
            hasValue && !isFocused && "border-white/25"
        ),
        onFocus: () => setIsFocused(true),
        onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setIsFocused(false)
            setHasValue(e.target.value.length > 0)
        },
        placeholder: label,
    }

    return (
        <motion.div
            className="relative group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {isTextarea ? (
                <textarea {...inputProps} rows={4} className={cn(inputProps.className, "resize-none")} />
            ) : (
                <input type={type} {...inputProps} />
            )}
            <label
                className={cn(
                    "absolute left-0 text-[14px] font-sans tracking-wide text-white/40 transition-all duration-300 pointer-events-none",
                    isFocused || hasValue
                        ? "top-0 text-[11px] text-brand-accent"
                        : "top-4 text-[14px]"
                )}
            >
                {label}
            </label>

            {/* Animated underline */}
            <motion.div
                className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-brand-primary via-brand-accent to-brand-tech-light"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isFocused ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
            />
        </motion.div>
    )
}

/* ─── Contact Info Item ─── */
function ContactInfoItem({
    icon: Icon,
    label,
    value,
    href,
    delay = 0,
}: {
    icon: typeof Mail
    label: string
    value: string
    href?: string
    delay?: number
}) {
    return (
        <motion.div
            className="group flex items-start gap-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] transition-all duration-500 group-hover:bg-brand-accent/10 group-hover:border-brand-accent/20">
                <Icon className="h-5 w-5 text-white/50 transition-colors duration-500 group-hover:text-brand-accent" />
            </div>
            <div className="flex flex-col">
                <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-white/30 mb-1">{label}</span>
                {href ? (
                    <a
                        href={href}
                        className="text-[15px] font-sans text-white/80 transition-colors duration-300 hover:text-brand-accent"
                    >
                        {value}
                    </a>
                ) : (
                    <span className="text-[15px] font-sans text-white/80">{value}</span>
                )}
            </div>
        </motion.div>
    )
}

/* ─── Main Contact Section ─── */
export function Contact() {
    const sectionRef = useRef<HTMLElement>(null)
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

    return (
        <section
            ref={sectionRef}
            id="contact-section"
            className="relative w-full bg-transparent overflow-hidden"
        >
            {/* Ambient background effects */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Gradient orbs */}
                <motion.div
                    className="absolute -top-[30%] -right-[20%] w-[60vw] h-[60vw] rounded-full opacity-[0.04]"
                    style={{
                        background: "radial-gradient(circle, #e87121 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.04, 0.06, 0.04],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute -bottom-[20%] -left-[15%] w-[50vw] h-[50vw] rounded-full opacity-[0.03]"
                    style={{
                        background: "radial-gradient(circle, #4968a9 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.03, 0.05, 0.03],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                />

                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: "80px 80px",
                    }}
                />
            </div>

            <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20 py-28 md:py-40">
                {/* Section header */}
                <div className="mb-20 md:mb-28">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center gap-3 mb-8"
                    >
                        <motion.div
                            className="h-[1px] bg-gradient-to-r from-brand-accent to-transparent"
                            initial={{ width: 0 }}
                            whileInView={{ width: 48 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        />
                        <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-brand-accent">
                            Contacto
                        </span>
                    </motion.div>

                    <motion.h2
                        className="font-title text-5xl md:text-6xl lg:text-8xl text-white leading-[0.95]"
                        style={{ letterSpacing: "-0.04em" }}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Hablemos de{" "}
                        <motion.span
                            className="bg-gradient-to-r from-brand-primary via-brand-accent to-brand-tech-light bg-clip-text text-transparent"
                            initial={{ backgroundPosition: "0% 50%" }}
                            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            style={{ backgroundSize: "200% 200%" }}
                        >
                            tu proyecto
                        </motion.span>
                    </motion.h2>

                    <motion.p
                        className="font-sans text-lg md:text-xl text-white/40 max-w-xl mt-6 leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Transformamos ideas en experiencias digitales excepcionales. Comencemos a construir algo extraordinario juntos.
                    </motion.p>
                </div>

                {/* Content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
                    {/* Form — 3 cols */}
                    <div className="lg:col-span-3">
                        <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                <AnimatedInput label="Nombre" name="name" required delay={0.1} />
                                <AnimatedInput label="Email" type="email" name="email" required delay={0.2} />
                            </div>
                            <AnimatedInput label="Empresa / Organización" name="company" delay={0.3} />
                            <AnimatedInput label="Cuéntanos sobre tu proyecto..." name="message" isTextarea required delay={0.4} />

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                className="pt-4"
                            >
                                <MagneticButton
                                    className={cn(
                                        "group relative inline-flex items-center gap-3 overflow-hidden rounded-full",
                                        "bg-white text-black px-10 py-4 text-[14px] font-sans font-medium tracking-wide",
                                        "transition-all duration-500 hover:shadow-[0_0_40px_rgba(232,113,33,0.15)]"
                                    )}
                                >
                                    {/* Hover gradient overlay */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    />
                                    <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                                        Enviar mensaje
                                    </span>
                                    <motion.div
                                        className="relative z-10"
                                        animate={{ x: [0, 4, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <ArrowRight className="h-4 w-4 group-hover:text-white transition-colors duration-500" />
                                    </motion.div>
                                </MagneticButton>
                            </motion.div>
                        </form>
                    </div>

                    {/* Contact info — 2 cols */}
                    <div className="lg:col-span-2 flex flex-col justify-between">
                        <div className="space-y-8">
                            <ContactInfoItem
                                icon={Mail}
                                label="Email"
                                value="hello@velion.dev"
                                href="mailto:hello@velion.dev"
                                delay={0.2}
                            />
                            <ContactInfoItem
                                icon={Phone}
                                label="Teléfono"
                                value="+56 9 1234 5678"
                                href="tel:+56912345678"
                                delay={0.3}
                            />
                            <ContactInfoItem
                                icon={MapPin}
                                label="Ubicación"
                                value="Santiago, Chile"
                                delay={0.4}
                            />
                        </div>

                        {/* Decorative element */}
                        <motion.div
                            className="mt-16 hidden lg:block"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.6 }}
                        >
                            <div className="relative border border-white/[0.06] rounded-2xl p-8 overflow-hidden">
                                {/* Animated border beam */}
                                <motion.div
                                    className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-accent to-transparent"
                                    animate={{ x: ["-100%", "100%"] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                />
                                <p className="font-sans text-[13px] text-white/30 leading-relaxed italic">
                                    &ldquo;Cada gran proyecto comienza con una conversación. La nuestra podría ser el inicio de algo extraordinario.&rdquo;
                                </p>
                                <div className="mt-4 flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent" />
                                    <div>
                                        <p className="font-sans text-[12px] text-white/50 font-medium">Equipo Velion</p>
                                        <p className="font-sans text-[11px] text-white/25">Diseño & Desarrollo</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Bottom decorative line */}
            <motion.div
                className="absolute bottom-0 left-0 w-full h-[1px]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    background: "linear-gradient(90deg, transparent, rgba(232,113,33,0.2), transparent)",
                    transformOrigin: "center",
                }}
            />
        </section>
    )
}
