"use client"

import { useState, useRef, useEffect } from "react"

export function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // If user has already seen the intro this session, skip
    if (sessionStorage.getItem("velion_intro_seen")) {
      setVisible(false)
      return
    }

    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      setFading(true)
      setTimeout(() => {
        setVisible(false)
        sessionStorage.setItem("velion_intro_seen", "1")
      }, 600)
    }

    video.addEventListener("ended", handleEnded)

    // Fallback: if video fails to load or takes too long, dismiss after 4s
    const fallback = setTimeout(() => {
      if (!fading) {
        setFading(true)
        setTimeout(() => {
          setVisible(false)
          sessionStorage.setItem("velion_intro_seen", "1")
        }, 600)
      }
    }, 4000)

    return () => {
      video.removeEventListener("ended", handleEnded)
      clearTimeout(fallback)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-600 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      suppressHydrationWarning
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-[280px] sm:w-[360px] md:w-[440px]"
      >
        <source src="/assets/video/logo-intro.mp4" type="video/mp4" />
      </video>
    </div>
  )
}
