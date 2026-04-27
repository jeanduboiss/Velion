"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

function shouldBypassImageOptimization(src: string) {
    return src.endsWith(".svg")
}

interface DeviceMockupProps {
    src: string
    alt: string
    className?: string
}

/**
 * Apple Studio Display Mockup
 * Diseño industrial simétrico con soporte de aluminio.
 */
interface AppleDisplayMockupProps extends DeviceMockupProps {
    children?: React.ReactNode
}

export function AppleDisplayMockup({ src, alt, className, children }: AppleDisplayMockupProps) {
    return (
        <div className={cn("relative w-full flex flex-col items-center", className)}>
            {/* The Monitor Head */}
            <div className="relative aspect-[16/9] w-full bg-[#0a0a0a] rounded-[1vw] p-[0.35vw] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_40px_100px_-20px_rgba(0,0,0,0.9)] z-10">
                {/* Internal Bezel */}
                <div className="relative w-full h-full bg-black rounded-[0.7vw] overflow-hidden border-[0.1vw] border-white/5">
                    {/* Screen Content */}
                    <div className="relative w-full h-full">
                        {children ? children : (
                            <>
                                <Image
                                    src={src}
                                    alt={alt}
                                    fill
                                    unoptimized={shouldBypassImageOptimization(src)}
                                    className="object-cover object-top brightness-[1.05] pointer-events-none select-none"
                                    sizes="(max-width: 1024px) 100vw, 80vw"
                                    draggable={false}
                                />
                                {/* Reflections */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] via-transparent to-transparent pointer-events-none" />
                            </>
                        )}
                    </div>
                </div>
            </div>
            
            {/* The Stand */}
            <div className="relative w-full flex flex-col items-center -mt-[0.1vw]">
                <div className="w-[12%] h-[4vw] bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] border-x border-white/5" />
                <div className="w-[28%] h-[0.6vw] bg-gradient-to-b from-[#2a2a2a] to-[#0a0a0a] rounded-t-[0.3vw]" />
                <div className="w-[30%] h-[0.4vw] bg-black rounded-b-[1vw] shadow-2xl" />
            </div>
        </div>
    )
}

/**
 * Browser Mockup
 * Diseño de ventana de navegador limpia con controles y bordes redondeados.
 */
interface BrowserMockupProps {
    src?: string
    alt: string
    className?: string
}

export function BrowserMockup({ src, alt, className }: BrowserMockupProps) {
    return (
        <div className={cn("relative w-full group/browser", className)}>
            {/* Window Container */}
            <div className="relative w-full aspect-[16/10] bg-[#0a0a0a] rounded-[1.2vw] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.05)] border border-white/5">
                
                {/* Header Bar - Dark Mode macOS style */}
                <div className="h-[2.2vw] w-full bg-[#1a1a1a] flex items-center px-[1vw] gap-[0.5vw] border-b border-white/[0.05]">
                    <div className="flex gap-[0.4vw]">
                        <div className="w-[0.7vw] h-[0.7vw] rounded-full bg-[#ff5f57]/90" />
                        <div className="w-[0.7vw] h-[0.7vw] rounded-full bg-[#febc2e]/90" />
                        <div className="w-[0.7vw] h-[0.7vw] rounded-full bg-[#28c840]/90" />
                    </div>
                    {/* URL Bar placeholder */}
                    <div className="mx-auto w-[60%] h-[1.1vw] bg-white/[0.03] rounded-[0.3vw] border border-white/[0.05] shadow-inner" />
                </div>

                {/* Content Area */}
                <div className="relative w-full h-[calc(100%-2.2vw)] bg-[#0f0f0f]">
                    {src ? (
                        <>
                            <Image
                                src={src}
                                alt={alt}
                                fill
                                unoptimized={shouldBypassImageOptimization(src)}
                                className="object-cover object-top transition-transform duration-700 group-hover/browser:scale-[1.01] brightness-[0.95] group-hover:brightness-100"
                                sizes="(max-width: 1024px) 100vw, 80vw"
                                draggable={false}
                            />
                            {/* Subtle Dark Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-black/20">
                            <div className="w-[10%] h-[1px] bg-white/5" />
                        </div>
                    )}
                </div>
            </div>

            {/* Sombra de contacto profunda */}
            <div className="absolute -bottom-[4%] left-1/2 -translate-x-1/2 w-[92%] h-[8%] bg-black/40 blur-[40px] rounded-full -z-10" />
        </div>
    )
}

/**
 * iPhone 15 Pro Max Mockup (Matched to Screenshot)
 * Fiel a la imagen: biseles ínfimos, curvatura ajustada y diseño de élite.
 */
export function IPhoneMockup({ src, alt, className }: DeviceMockupProps) {
    return (
        <div className={cn("relative w-full group/iphone", className)}>
            {/* Outer Frame (Titanium Black) - Tighter corners */}
            <div className="relative aspect-[9/19.5] w-full bg-[#08080a] rounded-[2.2vw] p-[0.35vw] shadow-[0_0_0_1.5px_rgba(255,255,255,0.08),0_50px_100px_-20px_rgba(0,0,0,1)] ring-[1px] ring-white/5">
                
                {/* Screen / Display Area - Tighter corners */}
                <div className="relative w-full h-full bg-black rounded-[1.8vw] overflow-hidden border-[0.5px] border-white/5 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]">
                    {/* Content */}
                    <div className="relative w-full h-full overflow-hidden">
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            unoptimized={shouldBypassImageOptimization(src)}
                            className="object-cover object-center contrast-[1.05] brightness-[1.02] pointer-events-none select-none"
                            sizes="(max-width: 768px) 40vw, 20vw"
                            draggable={false}
                        />
                        {/* Glass Reflection (Very subtle as in screenshot) */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] via-transparent to-transparent pointer-events-none" />
                    </div>
                </div>
            </div>
            
            {/* Subtle Buttons integrated into the frame profile */}
            <div className="absolute top-[16%] -left-[0.1vw] w-[0.2vw] h-[3.5%] bg-[#1a1a1b] rounded-l-sm" />
            <div className="absolute top-[24%] -left-[0.1vw] w-[0.2vw] h-[7.5%] bg-[#1a1a1b] rounded-l-sm" />
            <div className="absolute top-[34%] -left-[0.1vw] w-[0.2vw] h-[7.5%] bg-[#1a1a1b] rounded-l-sm" />
            <div className="absolute top-[28%] -right-[0.1vw] w-[0.2vw] h-[11%] bg-[#1a1a1b] rounded-r-sm" />
            
            {/* Ambient Contact Shadow */}
            <div className="absolute -bottom-[3%] left-1/2 -translate-x-1/2 w-[90%] h-[5%] bg-[#ff5500]/5 blur-2xl rounded-full -z-10" />
        </div>
    )
}
