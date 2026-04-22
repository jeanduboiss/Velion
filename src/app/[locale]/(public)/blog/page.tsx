import { ShowcaseStaticBackground } from "@/components/layout/showcase-static-background"
import { BlogHero }        from "./components/blog-hero"
import { BlogFeatured }    from "./components/blog-featured"
import { BlogGrid }        from "./components/blog-grid"

export const metadata = {
  title: "Journal | Velion Studio",
  description:
    "Perspectivas sobre diseño de elite, ingeniería de alto rendimiento y la visión tecnológica de Velion.",
}

export default function BlogPage() {
  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <ShowcaseStaticBackground />

      <div className="relative z-10">
        <BlogHero />

        {/* 2. Featured — Artículo destacado "Visión" */}
        <BlogFeatured />

        {/* 3. Grid — Todos los artículos rediseñados */}
        <BlogGrid />
      </div>
    </main>
  )
}
