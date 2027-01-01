import Link from "next/link"
import { setRequestLocale } from "next-intl/server"
import { PageIntro } from "@/components/site/page-intro"
import { blogPosts } from "@/data/blog-posts"
import { getSite } from "@/lib/site/content"
import { pageMetadata } from "@/lib/site/metadata"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
    const { locale } = await params
    return pageMetadata({ locale, path: "/blog", ...getSite(locale).meta.blog })
}

export default async function BlogPage({ params }: Props) {
    const { locale } = await params
    setRequestLocale(locale)
    const { blog } = getSite(locale)
    const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" })
    return (
        <>
            <PageIntro title={blog.title} intro={`${blog.intro} ${blog.langNote}`.trim()} className="lg:pb-12" />
            <ul className="wrap pb-28" lang="es">
                {blogPosts.map((post) => (
                    <li key={post.slug} className="border-t border-ink/12">
                        <Link href={`/${locale}/blog/${post.slug}`} className="group grid gap-x-10 gap-y-2 py-8 lg:grid-cols-[1.1fr_1fr_auto] lg:items-baseline">
                            <h2 className="t-item transition-colors duration-150 group-hover:text-accented">{post.title}</h2>
                            <p className="text-soft">{post.excerpt}</p>
                            <p lang={locale} className="text-sm text-soft lg:w-36 lg:text-right"><time dateTime={post.date}>{date.format(new Date(post.date))}</time><br />{post.readTime} {blog.read}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    )
}
