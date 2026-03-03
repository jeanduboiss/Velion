"use client"

import { useState } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { FileText, ChevronRight, ArrowLeft } from "lucide-react"

interface DocItem {
  id: string
  title: string
  slug: string
  content: string
  parent_id: string | null
  sort_order: number
}

function buildTree(docs: DocItem[]): (DocItem & { children: DocItem[] })[] {
  const map = new Map<string | null, DocItem[]>()
  for (const doc of docs) {
    const parentKey = doc.parent_id ?? null
    if (!map.has(parentKey)) map.set(parentKey, [])
    map.get(parentKey)!.push(doc)
  }
  return (map.get(null) ?? []).map((doc) => ({
    ...doc,
    children: map.get(doc.id) ?? [],
  }))
}

export function DocsViewer({
  docs,
  projectSlug,
  locale,
}: {
  docs: DocItem[]
  projectSlug: string
  locale: string
}) {
  const t = useTranslations("dashboard.docs")
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    docs[0]?.slug ?? null
  )

  const tree = buildTree(docs)
  const selectedDoc = docs.find((d) => d.slug === selectedSlug)

  if (docs.length === 0) {
    return (
      <div className="bg-[#16181f] border border-white/[0.06] rounded-xl p-12 text-center">
        <p className="text-white/40">{t("noDocs")}</p>
      </div>
    )
  }

  return (
    <div className="flex gap-6 min-h-[500px]">
      {/* Sidebar tree */}
      <div className="w-[220px] shrink-0">
        <Link
          href={`/${locale}/dashboard/docs`}
          className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white mb-4 transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          {t("backToProjects")}
        </Link>
        <nav className="space-y-0.5">
          {tree.map((doc) => (
            <div key={doc.id}>
              <button
                onClick={() => setSelectedSlug(doc.slug)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                  selectedSlug === doc.slug
                    ? "bg-[#ff7a2e]/10 accent-gradient-text"
                    : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{doc.title}</span>
              </button>
              {doc.children.length > 0 && (
                <div className="ml-4 border-l border-white/[0.06] pl-2 mt-0.5 space-y-0.5">
                  {doc.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => setSelectedSlug(child.slug)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 ${
                        selectedSlug === child.slug
                          ? "bg-[#ff7a2e]/10 accent-gradient-text"
                          : "text-white/50 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <ChevronRight className="h-3 w-3 shrink-0" />
                      <span className="truncate">{child.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 bg-[#16181f] border border-white/[0.06] rounded-xl p-6 overflow-auto">
        {selectedDoc ? (
          <article className="prose prose-invert prose-sm max-w-none prose-headings:font-title prose-headings:font-bold prose-a:text-[#ff7a2e] prose-code:text-[#ff7a2e]/80 prose-pre:bg-[#10121a] prose-pre:border prose-pre:border-white/[0.06]">
            <h1>{selectedDoc.title}</h1>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {selectedDoc.content}
            </ReactMarkdown>
          </article>
        ) : (
          <p className="text-white/40 text-center py-12">{t("selectDoc")}</p>
        )}
      </div>
    </div>
  )
}
