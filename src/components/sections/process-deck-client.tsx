"use client"

// Re-export directly instead of wrapping in `dynamic({ ssr: false })`.
// The bailout-to-CSR branch caused React to throw
// `NotFoundError: insertBefore` during hydration in Next 15.5 + React 19:
// the server emits a stub, the client hydrates it, then the dynamic import
// resolves and swaps subtree while Lenis has already mutated transforms
// on <html>, breaking reconciliation. ProcessDeck is "use client" and
// already SSR-safe (gsap.registerPlugin is gated on `typeof window`).
export { ProcessDeck as ProcessDeckClient } from "@/components/sections/process-deck"
