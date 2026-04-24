"use client"

// Re-export directly instead of `dynamic({ ssr: false })`. The CSR bailout
// was the root of the `NotFoundError: insertBefore` thrown during hydration:
// Next emits a null stub, React hydrates it, the dynamic chunk resolves and
// swaps in the real Navbar, and by then framer-motion has already begun
// reordering DOM nodes — React fails to reconcile the stale subtree.
// Navbar is already "use client" and SSR-safe.
export { Navbar as NavbarClient } from "./navbar"
