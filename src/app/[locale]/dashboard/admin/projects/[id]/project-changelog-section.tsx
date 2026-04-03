'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Plus, Trash2, Pencil, ChevronDown, ChevronUp } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChangelogForm } from '@/components/dashboard/admin/changelog-form'
import { deleteChangelogEntry } from '@/lib/actions/project-admin'

interface ChangelogEntryData {
  id: string
  version: string | null
  title: string
  content: string
  type: string
  is_published: boolean
  published_at: string
}

interface ProjectChangelogSectionProps {
  projectId: string
  entries: ChangelogEntryData[]
}

export function ProjectChangelogSection({
  projectId,
  entries,
}: ProjectChangelogSectionProps) {
  const t = useTranslations('admin.manageProjects.changelog')
  const router = useRouter()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (entryId: string) => {
    if (!window.confirm('Delete this entry?')) return

    setDeletingId(entryId)
    try {
      const result = await deleteChangelogEntry(entryId)
      if (result.success) {
        router.refresh()
      } else {
        toast.error(result.error || 'Error')
      }
    } catch {
      toast.error('Error')
    } finally {
      setDeletingId(null)
    }
  }

  const typeColorMap: Record<string, string> = {
    feature: 'border-emerald-500/30 text-emerald-400',
    fix: 'border-red-400/30 text-red-400',
    improvement: 'border-zinc-400/30 text-zinc-400',
    update: 'border-amber-400/30 text-amber-400',
  }

  return (
    <div className="space-y-6">
      {/* Changelog header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-title font-bold text-white">{t('title')}</h2>
        <Button
          onClick={() => {
            setShowCreateForm(!showCreateForm)
            setEditingId(null)
          }}
          variant="outline"
          className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06]"
        >
          {showCreateForm ? (
            <ChevronUp className="h-4 w-4 mr-2" />
          ) : (
            <Plus className="h-4 w-4 mr-2" />
          )}
          {t('create')}
        </Button>
      </div>

      {/* Create form */}
      {showCreateForm && (
        <ChangelogForm
          projectId={projectId}
          onSuccess={() => setShowCreateForm(false)}
        />
      )}

      {/* Entries list */}
      {entries.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-2xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t('noEntries')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id}>
              <div className="relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-5 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
                <span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-white font-semibold">{entry.title}</h3>
                      {entry.version && (
                        <span className="text-xs font-mono text-white/30">
                          {entry.version}
                        </span>
                      )}
                      <Badge
                        variant="outline"
                        className={`text-[10px] shrink-0 ${typeColorMap[entry.type] || 'border-white/10 text-white/40'}`}
                      >
                        {entry.type}
                      </Badge>
                      {!entry.is_published && (
                        <Badge
                          variant="outline"
                          className="border-white/10 text-white/30 text-[10px]"
                        >
                          Draft
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-white/20 mt-1">
                      {new Date(entry.published_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setEditingId(editingId === entry.id ? null : entry.id)
                      }
                      className="text-white/40 hover:text-white hover:bg-white/[0.06]"
                    >
                      {editingId === entry.id ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <Pencil className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(entry.id)}
                      disabled={deletingId === entry.id}
                      className="text-red-400/60 hover:text-red-400 hover:bg-red-400/[0.08]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Inline edit form */}
                {editingId === entry.id && (
                  <div className="mt-4 pt-4 border-t border-white/[0.05]">
                    <ChangelogForm
                      projectId={projectId}
                      initialData={{
                        id: entry.id,
                        version: entry.version,
                        title: entry.title,
                        content: entry.content,
                        type: entry.type,
                        is_published: entry.is_published,
                      }}
                      onSuccess={() => setEditingId(null)}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
