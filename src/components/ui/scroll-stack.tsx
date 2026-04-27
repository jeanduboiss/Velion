"use client"

import React, { useLayoutEffect, useRef, useCallback } from "react"
import type { ReactNode } from "react"
import Lenis from "lenis"

export interface ScrollStackItemProps {
    itemClassName?: string
    children: ReactNode
}

// NOTE: `will-change` is NOT set here. `ScrollStack` applies it via inline
// style only when motion is enabled — keeping it off the base class means
// users with `prefers-reduced-motion` don't get GPU layers they won't use.
export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = "" }) => (
    <div
        className={`scroll-stack-card relative w-full my-8 rounded-[40px] shadow-[0_0_30px_rgba(0,0,0,0.1)] box-border origin-top ${itemClassName}`.trim()}
        style={{
            backfaceVisibility: "hidden",
            transformStyle: "preserve-3d",
        }}
    >
        {children}
    </div>
)

interface ScrollStackProps {
    className?: string
    children: ReactNode
    itemDistance?: number
    itemScale?: number
    itemStackDistance?: number
    stackPosition?: string
    scaleEndPosition?: string
    baseScale?: number
    rotationAmount?: number
    blurAmount?: number
    useWindowScroll?: boolean
    endClearance?: number
    onStackComplete?: () => void
    onActiveCardChange?: (topIndex: number) => void
}

const ScrollStack: React.FC<ScrollStackProps> = ({
    children,
    className = "",
    itemDistance = 100,
    itemScale = 0.03,
    itemStackDistance = 30,
    stackPosition = "20%",
    scaleEndPosition = "10%",
    baseScale = 0.85,
    rotationAmount = 0,
    blurAmount = 0,
    useWindowScroll = false,
    endClearance = 160,
    onStackComplete,
    onActiveCardChange,
}) => {
    const scrollerRef = useRef<HTMLDivElement>(null)
    const stackCompletedRef = useRef(false)
    const animationFrameRef = useRef<number | null>(null)
    const rafIdRef = useRef<number | null>(null)
    const lenisRef = useRef<Lenis | null>(null)
    const globalLenisRef = useRef<Lenis | null>(null)
    const cardsRef = useRef<HTMLElement[]>([])
    const lastTransformsRef = useRef(new Map<number, { translateY: number; scale: number; rotation: number; blur: number }>())
    const isUpdatingRef = useRef(false)
    // Short-circuit transform work when the section is far from the viewport.
    // Set by an IntersectionObserver with generous rootMargin so cards are
    // positioned correctly as they slide in.
    const isInViewRef = useRef(true)
    // Cached container height. Critical for mobile: iOS/Android show and hide
    // the address bar while scrolling, which mutates `window.innerHeight` —
    // since `stackPositionPx` is a % of it, live reads would make the pin
    // positions jump on every bar transition (visible bouncing). We only
    // refresh this on *real* resize events (delta > 100px).
    const containerHeightRef = useRef(0)
    // Last emitted topCardIndex. Lets us fire `onActiveCardChange` only on
    // index change, not per frame.
    const lastTopCardIndexRef = useRef(-1)
    // Once the last card crosses pinEnd, freeze its translateY. Prevents a
    // visible rebound when Lenis' eased scroll overshoots and scrollTop
    // oscillates around pinEnd for 2-3 frames at release time.
    const lastCardFrozenYRef = useRef<number | null>(null)

    const calculateProgress = useCallback((scrollTop: number, start: number, end: number) => {
        if (scrollTop < start) return 0
        if (scrollTop > end) return 1
        return (scrollTop - start) / (end - start)
    }, [])

    const parsePercentage = useCallback((value: string | number, containerHeight: number) => {
        if (typeof value === "string" && value.includes("%")) {
            return (parseFloat(value) / 100) * containerHeight
        }
        return parseFloat(value as string)
    }, [])

    const getScrollData = useCallback(() => {
        // Always use the cached containerHeight (stable across address-bar
        // transitions). Falls back to a live read only if the cache is empty
        // (first tick before useLayoutEffect has set it).
        if (useWindowScroll) {
            return {
                scrollTop: window.__lenis?.scroll ?? window.scrollY,
                containerHeight: containerHeightRef.current || window.innerHeight,
                scrollContainer: document.documentElement,
            }
        } else {
            const scroller = scrollerRef.current
            return {
                scrollTop: scroller ? scroller.scrollTop : 0,
                containerHeight: containerHeightRef.current || (scroller ? scroller.clientHeight : 0),
                scrollContainer: scroller,
            }
        }
    }, [useWindowScroll])

    const getElementOffset = useCallback(
        (element: HTMLElement) => {
            if (useWindowScroll) {
                // Walk offsetParent chain — gives the static layout offset in the
                // document regardless of CSS transforms applied to the element or
                // any ancestor. Cheap (~O(depth)) and layout-shift safe.
                let offset = 0
                let el: HTMLElement | null = element
                while (el) {
                    offset += el.offsetTop
                    el = el.offsetParent as HTMLElement | null
                }
                return offset
            }
            return element.offsetTop
        },
        [useWindowScroll],
    )

    const updateCardTransforms = useCallback(() => {
        if (!cardsRef.current.length || isUpdatingRef.current) return
        // Skip work entirely when section is far from viewport. Saves 5 × offset
        // chain walks + DOM reads/writes on every scroll event when scrolled away.
        if (useWindowScroll && !isInViewRef.current) return

        isUpdatingRef.current = true

        const { scrollTop, containerHeight } = getScrollData()
        const stackPositionPx = parsePercentage(stackPosition, containerHeight)
        const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight)

        // Always scope the end-spacer lookup to this instance's wrapper. Using
        // `document.querySelector` would break if multiple ScrollStack instances
        // coexisted (it would return the first match, not this instance's).
        const endElement = scrollerRef.current?.querySelector(".scroll-stack-end") as HTMLElement | null
        const endElementTop = endElement ? getElementOffset(endElement) : 0

        // Pre-compute each card's document offset ONCE per frame. Used both for
        // the per-card pin math AND for topCardIndex below. Avoids the previous
        // O(n²) blur pass that re-walked offsetParent chains per (i, j) pair.
        const cards = cardsRef.current
        const cardTops = cards.map((c) => getElementOffset(c))
        const lastCard = cards[cards.length - 1]
        const lastPinnedTop = stackPositionPx + itemStackDistance * Math.max(cards.length - 1, 0)
        const releaseClearance = useWindowScroll
            ? Math.max(
                containerHeight * 0.75,
                (lastCard?.offsetHeight ?? 0) + lastPinnedTop + endClearance,
            )
            : containerHeight / 2
        const pinEnd = endElementTop - releaseClearance

        // topCardIndex = the highest-indexed card that has reached its stack
        // trigger at the current scroll position. Computed once, reused below
        // for blur (if enabled) and for the onActiveCardChange callback.
        const needsTopIndex = Boolean(blurAmount) || Boolean(onActiveCardChange)
        let topCardIndex = 0
        if (needsTopIndex) {
            for (let j = 0; j < cards.length; j++) {
                const jTriggerStart = cardTops[j] - stackPositionPx - itemStackDistance * j
                if (scrollTop >= jTriggerStart) {
                    topCardIndex = j
                }
            }

            if (onActiveCardChange && topCardIndex !== lastTopCardIndexRef.current) {
                lastTopCardIndexRef.current = topCardIndex
                onActiveCardChange(topCardIndex)
            }
        }

        cards.forEach((card, i) => {
            if (!card) return

            const cardTop = cardTops[i]
            const triggerStart = cardTop - stackPositionPx - itemStackDistance * i
            const triggerEnd = cardTop - scaleEndPositionPx
            const pinStart = cardTop - stackPositionPx - itemStackDistance * i

            const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd)
            const targetScale = baseScale + i * itemScale
            const scale = 1 - scaleProgress * (1 - targetScale)
            const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0

            let blur = 0
            if (blurAmount && i < topCardIndex) {
                const depthInStack = topCardIndex - i
                blur = Math.max(0, depthInStack * blurAmount)
            }

            let translateY = 0
            const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd
            const isLast = i === cards.length - 1

            if (isPinned) {
                translateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i
                if (isLast) lastCardFrozenYRef.current = null
            } else if (scrollTop > pinEnd) {
                if (isLast && lastCardFrozenYRef.current !== null) {
                    translateY = lastCardFrozenYRef.current
                } else {
                    translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i
                    if (isLast) lastCardFrozenYRef.current = translateY
                }
            } else if (isLast) {
                lastCardFrozenYRef.current = null
            }

            const newTransform = {
                translateY: Math.round(translateY * 100) / 100,
                scale: Math.round(scale * 1000) / 1000,
                rotation: Math.round(rotation * 100) / 100,
                blur: Math.round(blur * 100) / 100,
            }

            const lastTransform = lastTransformsRef.current.get(i)
            const hasChanged =
                !lastTransform ||
                Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
                Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
                Math.abs(lastTransform.rotation - newTransform.rotation) > 0.1 ||
                Math.abs(lastTransform.blur - newTransform.blur) > 0.1

            if (hasChanged) {
                const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`
                const filter = newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : ""

                card.style.transform = transform
                card.style.filter = filter

                lastTransformsRef.current.set(i, newTransform)
            }

            if (i === cards.length - 1) {
                const isInView = scrollTop >= pinStart && scrollTop <= pinEnd
                if (isInView && !stackCompletedRef.current) {
                    stackCompletedRef.current = true
                    onStackComplete?.()
                } else if (!isInView && stackCompletedRef.current) {
                    stackCompletedRef.current = false
                }
            }
        })

        isUpdatingRef.current = false
    }, [
        itemScale,
        itemStackDistance,
        stackPosition,
        scaleEndPosition,
        baseScale,
        rotationAmount,
        blurAmount,
        useWindowScroll,
        endClearance,
        onStackComplete,
        onActiveCardChange,
        calculateProgress,
        parsePercentage,
        getScrollData,
        getElementOffset,
    ])

    // rAF-throttle scroll handler. Lenis can fire scroll events many times per
    // frame during smooth animation; coalescing prevents visual jitter.
    const handleScroll = useCallback(() => {
        if (rafIdRef.current !== null) return
        rafIdRef.current = requestAnimationFrame(() => {
            rafIdRef.current = null
            updateCardTransforms()
        })
    }, [updateCardTransforms])

    // Share the same rAF slot as handleScroll so Lenis ticks and window scroll
    // events coalesce to one update per frame. Previously Lenis ran sync while
    // window.scroll ran rAF-lagged: at scrollTop≈pinEnd that dual pass
    // alternated the pin/release branches and bounced the last card.
    const handleLenisScroll = useCallback(() => {
        if (rafIdRef.current !== null) return
        rafIdRef.current = requestAnimationFrame(() => {
            rafIdRef.current = null
            updateCardTransforms()
        })
    }, [updateCardTransforms])

    const setupLenis = useCallback(() => {
        if (useWindowScroll) {
            // Piggyback on the site's global Lenis (LenisProvider) when it's
            // ready. Fallback to native window.scroll guarantees updates even
            // if LenisProvider mounts after ScrollStack's useLayoutEffect
            // (child effects run before parent effects, so window.__lenis may
            // still be undefined on the first tick). Both listeners share
            // rafIdRef so they coalesce to one update per frame — no double
            // pass, no rebound at scrollTop≈pinEnd.
            globalLenisRef.current = window.__lenis ?? null
            globalLenisRef.current?.on("scroll", handleLenisScroll)
            window.addEventListener("scroll", handleScroll, { passive: true })
            return null
        } else {
            const scroller = scrollerRef.current
            if (!scroller) return

            const lenis = new Lenis({
                wrapper: scroller,
                content: scroller.querySelector(".scroll-stack-inner") as HTMLElement,
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                touchMultiplier: 2,
                infinite: false,
                gestureOrientation: "vertical",
                wheelMultiplier: 1,
                lerp: 0.1,
                syncTouch: true,
                syncTouchLerp: 0.075,
            })

            lenis.on("scroll", handleScroll)

            const raf = (time: number) => {
                lenis.raf(time)
                animationFrameRef.current = requestAnimationFrame(raf)
            }
            animationFrameRef.current = requestAnimationFrame(raf)

            lenisRef.current = lenis
            return lenis
        }
    }, [handleScroll, handleLenisScroll, useWindowScroll])

    useLayoutEffect(() => {
        // Always require the wrapper ref so we can scope card queries to it —
        // keeps multiple ScrollStack instances on the same page isolated.
        if (!scrollerRef.current) return

        const cards = Array.from(
            scrollerRef.current.querySelectorAll(".scroll-stack-card"),
        ) as HTMLElement[]
        cardsRef.current = cards
        const transformsCache = lastTransformsRef.current

        cards.forEach((card, i) => {
            if (i < cards.length - 1) {
                card.style.marginBottom = `${itemDistance}px`
            }
            card.style.transformOrigin = "top center"
        })

        // Accessibility: if the user prefers reduced motion, render cards as a
        // plain list — no stacking, no scale, no blur, no scroll listener.
        const reducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (reducedMotion) {
            cards.forEach((card) => {
                card.style.marginBottom = ""
            })
            return () => {
                cardsRef.current = []
                transformsCache.clear()
            }
        }

        // Cache container height ONCE at mount. Live reads would bounce on
        // mobile whenever the address bar shows/hides (it mutates innerHeight).
        containerHeightRef.current = useWindowScroll
            ? window.innerHeight
            : scrollerRef.current?.clientHeight ?? 0

        // willChange + GPU promotion only when we'll actually animate them.
        cards.forEach((card) => {
            card.style.willChange = "transform, filter"
            card.style.backfaceVisibility = "hidden"
            card.style.transform = "translateZ(0)"
            card.style.webkitTransform = "translateZ(0)"
            card.style.perspective = "1000px"
            card.style.webkitPerspective = "1000px"
        })

        // Skip scroll work when the section is far from the viewport.
        let intersectionObserver: IntersectionObserver | null = null
        if (useWindowScroll) {
            intersectionObserver = new IntersectionObserver(
                ([entry]) => {
                    isInViewRef.current = entry.isIntersecting
                    if (entry.isIntersecting) updateCardTransforms()
                },
                // Preload 1 viewport above/below so transforms are ready on enter.
                { rootMargin: "100% 0px 100% 0px" },
            )
            intersectionObserver.observe(scrollerRef.current)
        }

        const onResize = () => {
            const newHeight = useWindowScroll
                ? window.innerHeight
                : scrollerRef.current?.clientHeight ?? 0
            const heightDelta = Math.abs(newHeight - containerHeightRef.current)
            const isMobileViewport =
                useWindowScroll &&
                (window.matchMedia("(pointer: coarse)").matches || window.navigator.maxTouchPoints > 0) &&
                window.matchMedia("(max-width: 1023px)").matches

            if (!isMobileViewport || heightDelta >= 100) {
                containerHeightRef.current = newHeight
            }
            handleScroll()
        }
        if (useWindowScroll) {
            window.addEventListener("resize", onResize, { passive: true })
        }

        setupLenis()

        updateCardTransforms()

        return () => {
            if (useWindowScroll) {
                window.removeEventListener("scroll", handleScroll)
                window.removeEventListener("resize", onResize)
            }
            if (globalLenisRef.current) {
                globalLenisRef.current.off("scroll", handleLenisScroll)
                globalLenisRef.current = null
            }
            if (intersectionObserver) {
                intersectionObserver.disconnect()
            }
            if (rafIdRef.current !== null) {
                cancelAnimationFrame(rafIdRef.current)
                rafIdRef.current = null
            }
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
            if (lenisRef.current) {
                lenisRef.current.destroy()
            }
            stackCompletedRef.current = false
            cardsRef.current = []
            transformsCache.clear()
            isUpdatingRef.current = false
            lastTopCardIndexRef.current = -1
            lastCardFrozenYRef.current = null
        }
    }, [
        itemDistance,
        itemScale,
        itemStackDistance,
        stackPosition,
        scaleEndPosition,
        baseScale,
        rotationAmount,
        blurAmount,
        useWindowScroll,
        onStackComplete,
        onActiveCardChange,
        setupLenis,
        updateCardTransforms,
        handleScroll,
        handleLenisScroll,
    ])

    if (useWindowScroll) {
        return (
            <div ref={scrollerRef} className={`relative w-full ${className}`.trim()}>
                <div className="scroll-stack-inner pt-[6vh] md:pt-[10vh]">
                    {children}
                    {/* Real spacer before the end marker. releaseClearance
                        handles the actual pin-release window, so this only
                        needs to be large enough to absorb the clearance —
                        anything extra is dead scroll. */}
                    <div className="w-full h-[24rem] md:h-[32rem]" />
                    <div className="scroll-stack-end w-full h-px" />
                </div>
            </div>
        )
    }

    return (
        <div
            className={`relative w-full h-full overflow-y-auto overflow-x-visible ${className}`.trim()}
            ref={scrollerRef}
            style={{
                overscrollBehavior: "contain",
                WebkitOverflowScrolling: "touch",
                scrollBehavior: "smooth",
                WebkitTransform: "translateZ(0)",
                transform: "translateZ(0)",
                willChange: "scroll-position",
            }}
        >
            <div className="scroll-stack-inner pt-[20vh] px-20 pb-[50rem] min-h-screen">
                {children}
                {/* Spacer so the last pin can release cleanly */}
                <div className="scroll-stack-end w-full h-px" />
            </div>
        </div>
    )
}

export default ScrollStack
