'use client'

import { useState, useTransition } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Plus, Trash2, Pencil } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { createRoadmapItem, updateRoadmapItem, deleteRoadmapItem } from '@/lib/actions/roadmap'

interface RoadmapItemData {
  id: string
  title: string
  description: string | null
  status: string
  category: string
  start_date: string | null
  end_date: string | null
}

const STATUS_COLORS: Record<string, string> = {
  planned: 'border-zinc-500/30 text-zinc-400',
  in_progress: 'border-[#ff7a2e]/30 text-[#ff7a2e]',
  completed: 'border-emerald-500/30 text-emerald-400',
  cancelled: 'border-red-500/30 text-red-400',
}

const STATUS_LABELS: Record<string, string> = {
  planned: 'Planned',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

const CATEGORY_LABELS: Record<string, string> = {
  feature: 'Feature',
  bugfix: 'Bugfix',
  improvement: 'Improvement',
  maintenance: 'Maintenance',
}

export function ProjectRoadmapSection({
  projectId,
  items,
}: {
  projectId: string
  items: RoadmapItemData[]
}) {
  const t = useTranslations('admin.manageProjects.roadmapTab')
  const router = useRouter()
  const params = useParams()
  const locale = params.locale as string
  const [isPending, startTransition] = useTransition()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editItem, setEditItem] = useState<RoadmapItemData | null>(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'planned',
    category: 'feature',
    start_date: '',
    end_date: '',
  })

  function openCreate() {
    setEditItem(null)
    setForm({ title: '', description: '', status: 'planned', category: 'feature', start_date: '', end_date: '' })
    setDialogOpen(true)
  }

  function openEdit(item: RoadmapItemData) {
    setEditItem(item)
    setForm({
      title: item.title,
      description: item.description ?? '',
      status: item.status,
      category: item.category,
      start_date: item.start_date?.split('T')[0] ?? '',
      end_date: item.end_date?.split('T')[0] ?? '',
    })
    setDialogOpen(true)
  }

  function handleSubmit() {
    startTransition(async () => {
      if (editItem) {
        await updateRoadmapItem(editItem.id, form)
      } else {
        await createRoadmapItem({ ...form, project_id: projectId })
      }
      setDialogOpen(false)
      router.refresh()
    })
  }

  function handleDelete(id: string) {
    if (!confirm(t('confirmDelete'))) return
    startTransition(async () => {
      await deleteRoadmapItem(id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{t('title')}</h3>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="accent-gradient hover:brightness-110">
              <Plus className="h-4 w-4 mr-2" />
              {t('create')}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border-white/[0.05] max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white">
                {editItem ? t('edit') : t('create')}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label className="text-white/60">{t('titleField')}</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
              </div>
              <div className="space-y-2">
                <Label className="text-white/60">{t('descriptionField')}</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/60">{t('statusField')}</Label>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                    <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(STATUS_LABELS).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-white/60">{t('categoryField')}</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger className="bg-[#1a1a1a] border-white/[0.05]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-white/60">{t('startDate')}</Label>
                  <Input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/60">{t('endDate')}</Label>
                  <Input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} className="bg-[#1a1a1a] border-white/[0.05] text-white" />
                </div>
              </div>
              <Button onClick={handleSubmit} disabled={isPending || !form.title.trim()} className="w-full accent-gradient hover:brightness-110">
                {isPending ? '...' : t('save')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {items.length === 0 ? (
        <div className="bg-[#141414] border border-white/[0.05] rounded-xl p-12 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] text-center">
          <p className="text-white/40">{t('noItems')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="relative overflow-hidden flex items-center justify-between rounded-xl border border-white/[0.05] bg-[#141414] p-4 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-medium text-white truncate">{item.title}</p>
                  <Badge variant="outline" className={`text-[10px] ${STATUS_COLORS[item.status] ?? ''}`}>
                    {STATUS_LABELS[item.status] ?? item.status}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] border-white/[0.1] text-white/40">
                    {CATEGORY_LABELS[item.category] ?? item.category}
                  </Badge>
                </div>
                {item.description && (
                  <p className="text-xs text-white/40 mt-1 line-clamp-1">{item.description}</p>
                )}
                <p className="text-xs text-white/30 mt-1">
                  {item.start_date ? new Date(item.start_date).toLocaleDateString(locale, { month: 'short', day: '2-digit' }) : '—'}
                  {' → '}
                  {item.end_date ? new Date(item.end_date).toLocaleDateString(locale, { month: 'short', day: '2-digit' }) : '—'}
                </p>
              </div>
              <div className="flex gap-1 shrink-0">
                <Button variant="ghost" size="sm" onClick={() => openEdit(item)} className="h-7 w-7 p-0 text-white/40 hover:text-white">
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} disabled={isPending} className="h-7 w-7 p-0 text-white/40 hover:text-red-400">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
