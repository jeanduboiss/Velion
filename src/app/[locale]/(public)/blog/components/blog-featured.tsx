"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { blogPosts, BlogPost } from "@/data/blog-posts";
import { useLocale } from "next-intl";
import { Zap } from "lucide-react";
import { BlogDetailModal } from "./blog-detail-modal";

export function BlogFeatured() {
  const locale = useLocale();
  const featuredPosts = blogPosts.filter((p) => p.featured).slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const activePost = featuredPosts[activeIndex] ?? featuredPosts[0];

  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenPost = (post: BlogPost) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  return (
    <section className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 py-32 bg-transparent overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#FF1F2D]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-center">
          {/* ── Left Column: Velion Style List ── */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-3 mb-10">
              <div className="flex h-5 w-5 items-center justify-center rounded-sm bg-[#FF1F2D]/10 border border-[#FF1F2D]/20">
                <Zap className="h-3 w-3 text-[#FF1F2D]" />
              </div>
              <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#FF1F2D] font-bold">
                Destacados
              </span>
            </div>

            <h2 className="font-title text-4xl md:text-5xl font-medium tracking-[-0.04em] text-white uppercase mb-16 leading-[0.9]">
              Artículos{" "}
              <span className="font-sans font-normal bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D] bg-clip-text text-transparent normal-case">
                Destacados
              </span>
            </h2>

            <div className="flex flex-col relative">
              {featuredPosts.map((post, index) => (
                <button
                  type="button"
                  key={post.slug}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => handleOpenPost(post)}
                  className="group relative py-8 cursor-pointer border-b border-white/5 text-left w-full"
                >
                  <div className="relative z-10 flex items-center gap-8 pl-4">
                    <span
                      className={`font-title text-4xl transition-all duration-500 ${
                        activeIndex === index
                          ? "text-[#FF1F2D] scale-110"
                          : "text-white/5 group-hover:text-white/10"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <div className="flex flex-col gap-1.5 flex-1">
                      <h3
                        className={`font-sans text-lg md:text-xl font-light tracking-tight transition-all duration-500 ${
                          activeIndex === index
                            ? "text-white translate-x-2"
                            : "text-zinc-500 group-hover:text-zinc-300"
                        }`}
                      >
                        {post.title}
                      </h3>
                      <div
                        className={`flex items-center gap-3 transition-opacity duration-500 ${activeIndex === index ? "opacity-100" : "opacity-0"}`}
                      >
                        <span className="font-sans text-[8px] tracking-[0.2em] uppercase text-[#FF1F2D]">
                          {post.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Right Column: Centered Card ── */}
          <div className="lg:col-span-5 relative hidden lg:block h-full flex items-center">
            <motion.div className="w-full max-w-[380px] mt-24">
              <button
                onClick={() => handleOpenPost(activePost)}
                className="block relative aspect-[4/5] group w-full text-left"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePost.slug}
                    initial={{ opacity: 0, scale: 0.95, x: 10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 1.05, x: -10 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative h-full w-full rounded-[2rem] overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl"
                  >
                    {/* Image takes most of the space */}
                    <div className="absolute inset-0 z-0">
                      <Image
                        src={activePost.image || "/projects/nuclear-new.png"}
                        alt={activePost.title}
                        fill
                        className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000"
                      />
                      {/* Gradient overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    </div>

                    {/* Content overlay */}
                    <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                      <div className="flex flex-col gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="font-sans text-[8px] tracking-[0.4em] uppercase text-[#FF1F2D] font-bold">
                          {activePost.category}
                        </span>
                        <h4 className="font-title text-2xl md:text-3xl font-medium text-white leading-tight uppercase">
                          {activePost.title}
                        </h4>
                        <div className="w-12 h-px bg-[#FF1F2D] group-hover:w-24 transition-all duration-700" />
                      </div>
                    </div>

                    {/* Floating Corner Details */}
                    <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-6 right-6 w-3 h-3 border-t border-r border-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </AnimatePresence>

                {/* Ambient Shadow/Glow following the card */}
                <div className="absolute -inset-4 bg-[#FF1F2D]/5 blur-3xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Integration */}
      <BlogDetailModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        locale={locale}
      />
    </section>
  );
}
