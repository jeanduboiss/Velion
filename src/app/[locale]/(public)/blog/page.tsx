import { AboutBackground }    from "@/components/sections/about/about-background"
import { BlogPortfolioHero } from "./components/blog-portfolio-hero"
import { BlogFeatured }      from "./components/blog-featured"
import { BlogGrid }          from "./components/blog-grid"

export const metadata = {
  title: "Journal | Velion Agency",
  description:
    "Perspectivas sobre diseño de elite, ingeniería de alto rendimiento y la visión tecnológica de Velion.",
}

export default function BlogPage() {
  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <AboutBackground />

      <div className="relative z-10">
        {/* 1. Hero — Ahora con cartas de blog */}
        <BlogPortfolioHero namespace="BlogPage.hero" />

        {/* 2. Featured — Artículo destacado "Visión" */}
        <BlogFeatured />

        {/* 3. Grid — Todos los artículos rediseñados */}
        <BlogGrid />
      </div>
    </main>
  )
}
