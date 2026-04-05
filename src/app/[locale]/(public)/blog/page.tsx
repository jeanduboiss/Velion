import { AboutBackground } from "@/components/sections/about/about-background"
import { BlogHero }     from "./components/blog-hero"
import { BlogTicker }   from "./components/blog-ticker"
import { BlogFeatured } from "./components/blog-featured"
import { BlogGrid }     from "./components/blog-grid"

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
        <BlogHero />
        <BlogTicker />
        <BlogFeatured />
        <BlogGrid />
      </div>
    </main>
  )
}
