import { AboutBackground } from "@/components/sections/about/about-background"
import { BlogHero }        from "./components/blog-hero"
import { BlogTicker }      from "./components/blog-ticker"
import { BlogPhilosophy }  from "./components/blog-philosophy"
import { BlogFeatured }    from "./components/blog-featured"
import { BlogGrid }        from "./components/blog-grid"
import { BlogCTA }         from "./components/blog-cta"

export const metadata = {
  title: "Blog | Velion Agency",
  description:
    "Ideas sobre ingeniería de alto rendimiento, diseño de producto y el futuro del software — perspectiva Velion.",
}

export default function BlogPage() {
  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <AboutBackground />

      <div className="relative z-10">
        {/* 1. Hero — SplitText + featured preview card */}
        <BlogHero />

        {/* 2. Ticker — doble fila bidireccional */}
        <BlogTicker />

        {/* 3. Philosophy — scrub word-by-word manifiesto */}
        <BlogPhilosophy />

        {/* 4. Featured — artículo destacado editorial */}
        <BlogFeatured />

        {/* 5. Grid — todos los artículos con filtros */}
        <BlogGrid />

        {/* 6. CTA — cierre editorial */}
        <BlogCTA />
      </div>
    </main>
  )
}
