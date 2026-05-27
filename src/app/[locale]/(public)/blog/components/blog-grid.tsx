"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { blogPosts, formatDate, BlogPost } from "@/data/blog-posts";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { BlogDetailModal } from "./blog-detail-modal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function BlogCard({
  post,
  locale,
  onClick,
  index,
}: {
  post: BlogPost;
  locale: string;
  onClick: () => void;
  index: number;
}) {
  const t = useTranslations("BlogPage.grid");

  return (
    <button
      onClick={onClick}
      className="blog-card group relative h-full flex flex-col text-left w-full will-change-transform"
    >
      <div className="relative flex-1 rounded-[2rem] bg-white/[0.01] backdrop-blur-md border border-white/[0.05] transition-all duration-500 group-hover:bg-white/[0.03] group-hover:border-white/10 group-hover:-translate-y-2 flex flex-col shadow-2xl overflow-hidden">
        <div className="relative w-full aspect-[16/10] overflow-hidden p-2">
          <div className="relative h-full w-full rounded-[1.6rem] overflow-hidden bg-gradient-to-br from-zinc-900 via-black to-zinc-900 border border-white/5 flex items-center justify-center">
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-1000 bg-[radial-gradient(circle_at_50%_50%,rgba(229,56,59,0.1),transparent_70%)]" />

            {post.image && (
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={index < 3} // Priorizar las primeras 3 imágenes
                quality={75}
              />
            )}

            <div className="absolute top-4 left-4">
              <span className="font-sans text-[7px] tracking-[0.4em] uppercase text-[#FF1F2D] font-bold bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
                {t(`categories.${post.category}`)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 pt-4 flex flex-col gap-5 relative z-10">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-[#FF1F2D]/60" />
              <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-widest">
                {t("readTime", { minutes: post.readTime })}
              </span>
            </div>

            <h3 className="font-title text-xl md:text-2xl font-medium tracking-tight text-white leading-[1.1] uppercase group-hover:text-primary transition-colors duration-500">
              {post.title}
            </h3>
          </div>

          <p className="line-clamp-2 font-sans text-[13px] leading-relaxed text-zinc-500 font-light group-hover:text-zinc-400 transition-colors duration-500">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between pt-5 border-t border-white/5 mt-auto">
            <span className="font-sans text-[9px] text-zinc-600 uppercase tracking-widest">
              {formatDate(post.date, locale)}
            </span>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
              <span className="font-sans text-[8px] text-[#FF1F2D] font-bold tracking-widest uppercase">
                {t("explore")}
              </span>
              <ArrowUpRight className="w-3 h-3 text-[#FF1F2D]" />
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

export function BlogGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations("BlogPage.grid");

  const ALL_KEY = "all";

  const nonFeatured = blogPosts.filter((p) => !p.featured);
  const categories = [
    ALL_KEY,
    ...Array.from(new Set(nonFeatured.map((p) => p.category))),
  ];

  const [active, setActive] = useState(ALL_KEY);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const shown =
    active === ALL_KEY
      ? nonFeatured
      : nonFeatured.filter((p) => p.category === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".blog-card", { opacity: 0, y: 30 });
      ScrollTrigger.batch(".blog-card", {
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          }),
        start: "top 90%",
        once: true,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".blog-card", { opacity: 0, y: 36 });
      gsap.to(".blog-card", {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        overwrite: true,
      });
    });
    return () => ctx.revert();
  }, [active]);

  const handleOpenPost = (post: BlogPost) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  return (
    <div
      ref={ref}
      className="w-full px-5 sm:px-8 md:px-12 lg:px-16 pb-24 md:pb-36"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 mb-16">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-px bg-[#FF1F2D]" />
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#FF1F2D] font-bold">
              {t("eyebrow")}
            </span>
          </div>
          <h2 className="font-title text-3xl md:text-5xl font-medium tracking-tighter text-white uppercase">
            {t("title")}{" "}
            <span className="font-sans bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D] bg-clip-text text-transparent capitalize">
              {t("titleAccent")}
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-sans text-[9px] tracking-[0.25em] uppercase px-6 py-2.5 rounded-full border transition-all duration-300 ${
                active === cat
                  ? "bg-[#FF1F2D] border-[#FF1F2D] text-white"
                  : "border-white/10 text-zinc-500 hover:border-white/30 hover:text-white bg-white/5"
              }`}
            >
              {cat === ALL_KEY ? t("all") : t(`categories.${cat}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {shown.map((post, index) => (
          <BlogCard
            key={post.slug}
            post={post}
            locale={locale}
            onClick={() => handleOpenPost(post)}
            index={index}
          />
        ))}
      </div>

      {shown.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-sans text-zinc-600 uppercase tracking-widest text-xs">
            {t("upcoming")}
          </p>
        </div>
      )}

      <BlogDetailModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        locale={locale}
      />
    </div>
  );
}
