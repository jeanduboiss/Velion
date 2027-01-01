import es from "../../../messages/site.es.json"
import en from "../../../messages/site.en.json"

export type SiteCopy = typeof es
export type Locale = "es" | "en"
export type ServiceItem = SiteCopy["services"]["items"][number]
export type ProjectItem = SiteCopy["projects"]["items"][number]
export type DemoItem = SiteCopy["demos"]["items"][number]

export const LOCALES: Locale[] = ["es", "en"]

// Typed assignment: the build fails if the two languages stop matching.
const COPY: Record<Locale, SiteCopy> = { es, en }

export function toLocale(value: string): Locale {
    return value === "en" ? "en" : "es"
}

export function getSite(locale: string): SiteCopy {
    return COPY[toLocale(locale)]
}

export function findService(copy: SiteCopy, slug: string) {
    return copy.services.items.find((item) => item.slug === slug)
}

export function findProject(copy: SiteCopy, slug: string) {
    return copy.projects.items.find((item) => item.slug === slug)
}

export function findDemo(copy: SiteCopy, slug: string) {
    return copy.demos.items.find((item) => item.slug === slug)
}

/** Item after `slug`, wrapping around the end of the list. */
export function nextOf<T extends { slug: string }>(items: T[], slug: string): T {
    const index = items.findIndex((item) => item.slug === slug)
    return items[(index + 1) % items.length]
}
