import type { ChangelogEntry as ChangelogEntryType } from '@/generated/prisma/client'
import { ChangelogEntry } from './changelog-entry'
import { FileText } from 'lucide-react'

const DOT_COLORS: Record<string, string> = {
  feature: 'bg-emerald-500',
  fix: 'bg-red-500',
  improvement: 'bg-zinc-400',
  update: 'bg-[#ff7a2e]',
}

interface ChangelogTimelineProps {
  entries: ChangelogEntryType[]
  locale: string
  typeLabels: Record<string, string>
  publishedAtLabel: string
  noEntriesLabel: string
}

export function ChangelogTimeline({
  entries,
  locale,
  typeLabels,
  publishedAtLabel,
  noEntriesLabel,
}: ChangelogTimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] mb-4">
          <FileText className="h-7 w-7 text-white/20" />
        </div>
        <p className="text-sm text-white/30">{noEntriesLabel}</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[11px] top-3 bottom-3 w-px bg-white/[0.06]" />

      <div className="space-y-6">
        {entries.map((entry) => (
          <div key={entry.id} className="relative pl-9">
            {/* Dot */}
            <div className="absolute left-0 top-7 flex h-[23px] w-[23px] items-center justify-center">
              <div className={`h-2.5 w-2.5 rounded-full ring-4 ring-[#171717] ${DOT_COLORS[entry.type] ?? 'bg-white/40'}`} />
            </div>

            <ChangelogEntry
              entry={entry}
              locale={locale}
              typeLabels={typeLabels}
              publishedAtLabel={publishedAtLabel}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
