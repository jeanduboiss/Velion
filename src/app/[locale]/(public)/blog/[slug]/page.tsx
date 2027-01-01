import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import { NextLink } from "@/components/site/next-link"
import { PageIntro } from "@/components/site/page-intro"
import { blogPosts, type BlogSection } from "@/data/blog-posts"
import { getSite, nextOf } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
    return blogPosts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
    const { locale, slug } = await params
    const post = blogPosts.find((item) => item.slug === slug)
    if (!post) return {}
    return pageMetadata({ locale, path: `/blog/${slug}`, title: `${post.title} | Velion`, description: post.excerpt })
}

function Block({ section }: { section: BlogSection }) {
    const text = section.content ?? section.text
    if (!text) return null
    if (section.type === "heading") return <h2 className="t-item pt-6">{text}</h2>
    if (section.type === "quote") return <blockquote className="font-title text-xl font-medium leading-snug tracking-[-0.03em] text-accented">{text}</blockquote>
    return <p className="whitespace-pre-line text-lg leading-relaxed">{text}</p>
}

export default async function BlogPostPage({ params }: Props) {
    const { locale, slug } = await params
    setRequestLocale(locale)
    const post = blogPosts.find((item) => item.slug === slug)
    if (!post) notFound()
    const { blog, ui } = getSite(locale)
    const next = nextOf(blogPosts, slug)
    return (
        <>
            <article lang="es">
                <PageIntro title={post.title} intro={post.excerpt} className="lg:pb-12" parent={{ label: blog.back, href: `/${locale}/blog`, navLabel: ui.breadcrumb }} />
                <div className="wrap pb-24"><div className="flex max-w-[68ch] flex-col gap-6 border-t border-ink/12 pt-12">{post.sections.map((section, index) => <Block key={index} section={section} />)}</div></div>
            </article>
            <NextLink label={blog.next} name={next.title} href={`/${locale}/blog/${next.slug}`} />
        </>
    )
}
