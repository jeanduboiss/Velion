import type { MetadataRoute } from "next"
import { blogPosts } from "@/data/blog-posts"
import { getSite, LOCALES } from "@/lib/site/content"
import { SITE_URL } from "@/lib/site/metadata"

export default function sitemap(): MetadataRoute.Sitemap {
    const copy = getSite("es")
    const paths = [
        "", "/servicios", "/proyectos", "/demos", "/nosotros", "/proceso", "/blog", "/contacto",
        ...copy.services.items.map(({ slug }) => `/servicios/${slug}`),
        ...copy.projects.items.map(({ slug }) => `/proyectos/${slug}`),
        ...copy.demos.items.map(({ slug }) => `/demos/${slug}`),
        ...blogPosts.map(({ slug }) => `/blog/${slug}`),
    ]
    return paths.flatMap((path) => LOCALES.map((locale) => ({ url: `${SITE_URL}/${locale}${path}` })))
}
