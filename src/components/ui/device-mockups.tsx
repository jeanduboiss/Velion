"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

interface DeviceMockupProps {
    src: string
    alt: string
    className?: string
}

/**
 * Apple Studio Display Mockup
 * Diseño industrial simétrico con soporte de aluminio.
 */
export function AppleDisplayMockup({ src, alt, className }: DeviceMockupProps) {
    return (
        <div className={cn("relative w-full flex flex-col items-center", className)}>
            {/* The Monitor Head */}
            <div className="relative aspect-[16/9] w-full bg-[#0a0a0a] rounded-[1vw] p-[0.35vw] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_40px_100px_-20px_rgba(0,0,0,0.9)] z-10">
                {/* Internal Bezel */}
                <div className="relative w-full h-full bg-black rounded-[0.7vw] overflow-hidden border-[0.1vw] border-white/5">
                    {/* Screen Content */}
                    <div className="relative w-full h-full">
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            className="object-cover object-top brightness-[1.05] pointer-events-none select-none"
                            sizes="(max-width: 1024px) 100vw, 80vw"
                            priority
                            draggable={false}
                        />
                        {/* Reflections */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] via-transparent to-transparent pointer-events-none" />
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
