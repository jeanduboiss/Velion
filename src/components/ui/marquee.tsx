import { ComponentPropsWithoutRef } from "react"

import { cn } from "@/lib/utils"

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  children: React.ReactNode
  vertical?: boolean
  repeat?: number
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className
      )}
      style={{
        gap: "var(--gap, 1rem)",
        ["--duration" as string]: "40s",
        ["--gap" as string]: "1rem",
        ...(props.style || {}),
      }}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={cn("flex shrink-0 justify-around marquee-track", {
              "flex-row": !vertical,
              "flex-col": vertical,
            })}
            style={{
              gap: "var(--gap, 1rem)",
              animation: vertical
                ? "marquee-vertical var(--duration, 40s) linear infinite"
                : "marquee var(--duration, 40s) linear infinite",
              animationDirection: reverse ? "reverse" : "normal",
            }}
          >
            {children}
          </div>
        ))}
    </div>
  )
}
