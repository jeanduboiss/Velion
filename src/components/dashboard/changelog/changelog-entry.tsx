import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChangelogEntry as ChangelogEntryType } from "@/generated/prisma/client";
import { Badge } from "@/components/ui/badge";

const TYPE_STYLES: Record<string, string> = {
  feature: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  fix: "bg-red-500/10 text-red-400 border-red-500/20",
  improvement: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  update: "bg-[#ff7a2e]/10 accent-gradient-text border-[#ff7a2e]/20",
};

interface ChangelogEntryProps {
  entry: ChangelogEntryType;
  locale: string;
  typeLabels: Record<string, string>;
  publishedAtLabel: string;
}

function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-CL" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function ChangelogEntry({
  entry,
  locale,
  typeLabels,
  publishedAtLabel,
}: ChangelogEntryProps) {
  const typeStyle = TYPE_STYLES[entry.type] ?? TYPE_STYLES.update;

  return (
    <div className="bg-[#1c1c1c] border border-white/[0.06] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Badge className={typeStyle}>
          {typeLabels[entry.type] ?? entry.type}
        </Badge>
        {entry.version && (
          <span className="text-xs font-mono text-white/30">
            v{entry.version}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white mb-2">{entry.title}</h3>

      {/* Date */}
      <p className="text-xs text-white/30 mb-4">
        {publishedAtLabel} {formatDate(entry.published_at, locale)}
      </p>

      {/* Markdown content */}
      <div className="changelog-prose">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className="text-xl font-bold text-white mt-6 mb-3 first:mt-0">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-lg font-semibold text-white mt-5 mb-2">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-base font-semibold text-white mt-4 mb-2">
                {children}
              </h3>
            ),
            p: ({ children }) => (
              <p className="text-sm text-white/70 leading-relaxed mb-3">
                {children}
              </p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc list-inside text-sm text-white/70 space-y-1.5 mb-3 ml-1">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside text-sm text-white/70 space-y-1.5 mb-3 ml-1">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="text-sm text-white/70 leading-relaxed">
                {children}
              </li>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-gradient-text hover:text-[#ffaa33]/80 underline underline-offset-2 transition-colors"
              >
                {children}
              </a>
            ),
            code: ({ className, children }) => {
              const isBlock = className?.includes("language-");
              if (isBlock) {
                return (
                  <code className="block bg-[#242424] rounded-lg p-4 text-sm text-white/80 font-mono overflow-x-auto mb-3">
                    {children}
                  </code>
                );
              }
              return (
                <code className="bg-[#242424] rounded px-1.5 py-0.5 text-sm text-white/80 font-mono">
                  {children}
                </code>
              );
            },
            pre: ({ children }) => (
              <pre className="bg-[#242424] rounded-lg p-4 overflow-x-auto mb-3">
                {children}
              </pre>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-[#ff7a2e]/40 pl-4 text-white/50 mb-3">
                {children}
              </blockquote>
            ),
            hr: () => <hr className="border-white/[0.06] my-4" />,
            table: ({ children }) => (
              <div className="overflow-x-auto mb-3">
                <table className="w-full text-sm text-white/70">
                  {children}
                </table>
              </div>
            ),
            th: ({ children }) => (
              <th className="text-left font-semibold text-white px-3 py-2 border-b border-white/[0.06]">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="px-3 py-2 border-b border-white/[0.04]">
                {children}
              </td>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-white">{children}</strong>
            ),
            em: ({ children }) => (
              <span className=" text-white/60">{children}</span>
            ),
          }}
        >
          {entry.content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
