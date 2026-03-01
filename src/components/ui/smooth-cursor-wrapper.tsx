"use client"

import { useEffect, useState } from "react"
import { SmoothCursor } from "@/components/ui/smooth-cursor"

export function SmoothCursorWrapper() {
    const [isDesktop, setIsDesktop] = useState(false)

    useEffect(() => {
        const mq = window.matchMedia("(pointer: fine)")
        setIsDesktop(mq.matches)
        const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
        mq.addEventListener("change", handler)
        return () => mq.removeEventListener("change", handler)
    }, [])

    useEffect(() => {
        if (!isDesktop) return
        document.documentElement.classList.add("custom-cursor-active")
        return () => document.documentElement.classList.remove("custom-cursor-active")
    }, [isDesktop])

    if (!isDesktop) return null

    return (
        <SmoothCursor
            cursor={
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={50}
                    height={54}
                    viewBox="0 0 50 54"
                    fill="none"
                    style={{ scale: 0.45 }}
                >
                    <g filter="url(#cursor_shadow)">
                        <path
                            d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
                            fill="#ff5500"
                        />
                        <path
                            d="M43.7146 40.6933L28.5431 6.34306C27.3556 3.65428 23.5772 3.69516 22.3668 6.32755L6.57226 40.6778C5.3134 43.4156 7.97238 46.298 10.803 45.2549L24.7662 40.109C25.0221 40.0147 25.2999 40.0156 25.5494 40.1082L39.4193 45.254C42.2261 46.2953 44.9254 43.4347 43.7146 40.6933Z"
                            stroke="white"
                            strokeOpacity={0.3}
                            strokeWidth={1.5}
                        />
                    </g>
                    <defs>
                        <filter
                            id="cursor_shadow"
                            x={0}
                            y={0}
                            width={50}
                            height={54}
                            filterUnits="userSpaceOnUse"
                            colorInterpolationFilters="sRGB"
                        >
                            <feFlood floodOpacity={0} result="BackgroundImageFix" />
                            <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                            />
                            <feOffset dy={2} />
                            <feGaussianBlur stdDeviation={2.5} />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 1 0 0 0 0 0.33 0 0 0 0 0 0 0 0 0.3 0"
                            />
                            <feBlend
                                mode="normal"
                                in2="BackgroundImageFix"
                                result="effect1"
                            />
                            <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="effect1"
                                result="shape"
                            />
                        </filter>
                    </defs>
                </svg>
            }
        />
    )
}
