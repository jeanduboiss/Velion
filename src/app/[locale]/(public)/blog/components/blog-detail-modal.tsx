"use client";

import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { X, Clock, Calendar, Share2 } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { BlogPost, formatDate } from "@/data/blog-posts";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useInertSiblings } from "@/hooks/use-inert-siblings";
import { useEscapeKey } from "@/hooks/use-escape-key";

const INERT_TARGETS = ["header"];

interface BlogDetailModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}

function getAuthorByPost(category: string) {
  switch (category) {
    case "Ingeniería":
      return {
        name: "Lucas Cruz",
        role: "Jefe de Desarrollo",
        avatar: "LC",
      };
    case "Innovación":
      return {
        name: "Juan Benites",
        role: "Product Design",
        avatar: "JB",
      };
    case "Estrategia":
      return {
        name: "Fernando Benites",
        role: "Growth Marketing",
        avatar: "FB",
      };
    default:
      return {
        name: "Jean Dubois",
        role: "Jefe de Desarrollo",
        avatar: "JD",
      };
  }
}

function BlogModalContent({
  post,
  onClose,
  locale,
}: {
  post: BlogPost;
  onClose: () => void;
  locale: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("BlogPage.detail");
  const gt = useTranslations("BlogPage.grid");
  const [shareFeedback, setShareFeedback] = useState<
    "idle" | "copied" | "shared"
  >("idle");

  const author = getAuthorByPost(post.category);

  const handleShare = useCallback(async () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const title = post.title;
    const text = post.excerpt;

    try {
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function"
      ) {
        await navigator.share({ title, text, url });
        setShareFeedback("shared");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareFeedback("copied");
      }
    } catch {
      // User cancelled native share sheet — no-op
      return;
    }

    setTimeout(() => setShareFeedback("idle"), 2000);
  }, [post.title, post.excerpt]);

  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{
        duration: 0.7, // Velocidad optimizada
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-[60px] overflow-y-auto scrollbar-hide border-t border-white/10 will-change-transform"
      data-lenis-prevent="true"
    >
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-white/[0.08] via-transparent to-transparent z-[-1]" />

      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff5500] to-transparent z-[220] origin-left"
        style={{ scaleX }}
      />

      <nav className="fixed top-0 left-0 right-0 z-[210] px-6 py-8 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 hover:bg-white/10 transition-all duration-500 group text-white/70 hover:text-white"
          >
            <X className="w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-90" />
            <span className="font-sans text-[9px] uppercase tracking-[0.3em] font-medium">
              {t("close")}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            type="button"
            onClick={handleShare}
            aria-label={t("share")}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 hover:bg-white/10 transition-all duration-500 text-white/70 hover:text-white"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      <header className="relative w-full pt-40 lg:pt-56 pb-12 px-6 lg:px-16">
        <div className="max-w-screen-xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 rounded-full bg-[#ff5500]" />
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-[#ff5500]">
                  {gt(`categories.${post.category}`)}
                </span>
              </div>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
                {formatDate(post.date, locale)}
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
                {t("readTime", { minutes: post.readTime })}
              </span>
            </div>

            <h1 className="font-title text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-white leading-[1.2] uppercase max-w-4xl">
              {post.title}
            </h1>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                <span className="font-sans text-[10px] font-bold text-white/40">
                  {author.avatar}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-[8px] text-white/30 uppercase tracking-[0.2em]">
                  {t("writtenBy")}
                </span>
                <span className="font-sans text-[11px] text-white/90 font-medium uppercase tracking-[0.1em]">
                  {author.name} —{" "}
                  <span className="text-white/40">{author.role}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="relative z-10 w-full pb-32 px-6 lg:px-16 border-t border-white/5">
        <div className="max-w-screen-xl mx-auto pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="font-sans text-xl md:text-2xl text-white/90 leading-relaxed font-light mb-8 border-l border-[#ff5500]/30 pl-8 ">
                  {post.excerpt}
                </p>

                <div className="hidden lg:flex flex-col gap-6 pt-10 border-t border-white/5">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="w-fit flex items-center gap-3 text-white/30 hover:text-white transition-colors group"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="font-sans text-[8px] uppercase tracking-[0.3em]">
                      {shareFeedback === "copied"
                        ? t("shareCopied")
                        : shareFeedback === "shared"
                          ? t("shareDone")
                          : t("shareArticle")}
                    </span>
                  </button>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8 flex flex-col gap-10">
              {post.sections.map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full"
                >
                  {section.type === "heading" && (
                    <div className="mb-6">
                      <h2 className="font-title text-xl md:text-2xl text-white uppercase tracking-wider font-medium">
                        {section.content}
                      </h2>
                      <div className="w-10 h-[1px] bg-[#ff5500] mt-4" />
                    </div>
                  )}

                  {section.type === "text" && (
                    <p className="font-sans text-base md:text-lg leading-[1.8] text-white/60 font-light mb-2 last:mb-0">
                      {section.content}
                    </p>
                  )}

                  {section.type === "quote" && (
                    <div className="my-8 py-8 border-y border-white/5">
                      <p className="font-title text-xl md:text-3xl text-white leading-snug uppercase tracking-tight text-center">
                        &quot;{section.content}&quot;
                      </p>
                    </div>
                  )}

                  {section.type === "image" && section.imageUrl && (
                    <div className="my-10">
                      <div className="relative w-full aspect-video rounded-[1.5rem] overflow-hidden border border-white/5 bg-white/5 backdrop-blur-xl">
                        <Image
                          src={section.imageUrl}
                          alt={section.alt || ""}
                          fill
                          className="object-cover opacity-90"
                          sizes="(max-width: 768px) 100vw, 800px"
                          quality={80}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </article>
          </div>

          <footer className="mt-24 pt-20 border-t border-white/5 flex justify-center">
            <button
              onClick={onClose}
              className="px-12 py-5 rounded-full border border-white/10 hover:border-[#ff5500] hover:text-[#ff5500] transition-all duration-500 font-sans text-[10px] uppercase tracking-[0.3em] font-bold"
            >
              {t("backToBlog")}
            </button>
          </footer>
        </div>
      </main>
    </motion.div>
  );
}

export function BlogDetailModal({
  post,
  isOpen,
  onClose,
  locale,
}: BlogDetailModalProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useScrollLock(isOpen);
  useInertSiblings(isOpen, INERT_TARGETS);
  useEscapeKey(isOpen, onClose);

  if (!post) return null;
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <BlogModalContent post={post} onClose={onClose} locale={locale} />
      )}
    </AnimatePresence>,
    document.body,
  );
}
