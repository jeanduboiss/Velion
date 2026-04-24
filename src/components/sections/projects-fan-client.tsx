"use client"

// See navbar-client.tsx / process-deck-client.tsx for rationale: the
// `dynamic({ ssr: false })` CSR bailout triggers a `NotFoundError: insertBefore`
// in Next 15.5 + React 19 whenever framer-motion reorders nodes between the
// stub hydration and the real chunk swap. Re-exporting keeps the public API
// the same while letting React stream the "use client" component normally.
export { ProjectsFan as ProjectsFanClient } from "@/components/sections/projects-fan"
