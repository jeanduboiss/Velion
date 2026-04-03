'use client'

import { useState, useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import {
  Plus,
  ExternalLink,
  MoreVertical,
  Pencil,
  Trash2,
  FolderOpen,
  Loader2,
  Globe,
  Video,
  FileText,
  Layout,
  Presentation,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  createResource,
  updateResource,
  deleteResource,
} from '@/lib/actions/documentation'
import { detectPlatform, PLATFORMS } from '../types'
import type { ResourceData, Platform } from '../types'

/* ─── Platform icon map ─── */

function PlatformIcon({ platform }: { platform: string }) {
  switch (platform) {
    case 'google_drive':
      return <FolderOpen className="size-5" />
    case 'youtube':
    case 'loom':
      return <Video className="size-5" />
    case 'notion':
      return <FileText className="size-5" />
    case 'figma':
      return <Layout className="size-5" />
    case 'miro':
      return <Presentation className="size-5" />
    default:
      return <Globe className="size-5" />
  }
}

/* ─── Props ─── */

interface ResourcesTabProps {
  projectId: string
  resources: ResourceData[]
  isAdmin: boolean
}

export function ResourcesTab({ projectId, resources, isAdmin }: ResourcesTabProps) {
  const t = useTranslations('dashboard.documentation.resources')
  const router = useRouter()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingResource, setEditingResource] = useState<ResourceData | null>(null)

  const openCreate = () => {
    setEditingResource(null)
    setDrawerOpen(true)
  }

  const openEdit = (resource: ResourceData) => {
    setEditingResource(resource)
    setDrawerOpen(true)
  }

  if (resources.length === 0) {
    return (
      <>
        <div className="flex flex-col items-center justify-center py-16">
          <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
            <FolderOpen className="size-6 text-white/30" />
          </div>
          <p className="text-white/30 text-sm">
            {isAdmin ? t('emptyAdmin') : t('empty')}
          </p>
          {isAdmin && (
            <Button
              variant="outline"
              size="sm"
              onClick={openCreate}
              className="mt-4 border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06]"
            >
              <Plus className="size-4 mr-1" />
              {t('addResource')}
            </Button>
          )}
        </div>
        <ResourceDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          projectId={projectId}
          resource={editingResource}
        />
      </>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-white/70">{t('title')}</h2>
        {isAdmin && (
          <Button
            variant="outline"
            size="sm"
            onClick={openCreate}
            className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06]"
          >
            <Plus className="size-4 mr-1" />
            {t('addResource')}
          </Button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {resources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            isAdmin={isAdmin}
            onEdit={() => openEdit(resource)}
          />
        ))}
      </div>

      <ResourceDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        projectId={projectId}
        resource={editingResource}
      />
    </div>
  )
}

/* ─── Resource Card ─── */

interface ResourceCardProps {
  resource: ResourceData
  isAdmin: boolean
  onEdit: () => void
}

function ResourceCard({ resource, isAdmin, onEdit }: ResourceCardProps) {
  const t = useTranslations('dashboard.documentation.resources')
  const router = useRouter()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, startDelete] = useTransition()

  const handleDelete = () => {
    startDelete(async () => {
      await deleteResource(resource.id)
      setShowDeleteConfirm(false)
      router.refresh()
    })
  }

  const platformKey = resource.platform as Platform
  const platformLabel = PLATFORMS.includes(platformKey)
    ? t(`platforms.${platformKey}` as Parameters<typeof t>[0])
    : resource.platform

  return (
    <div className="bg-[#1c1c1c] border border-white/[0.06] rounded-2xl p-4 flex items-start gap-3 group shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      <div className="bg-white/[0.04] rounded-xl p-2.5 text-white/40 shrink-0">
        <PlatformIcon platform={resource.platform} />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-white truncate">{resource.title}</h3>
        {resource.description && (
          <p className="text-xs text-white/40 mt-0.5 line-clamp-2">{resource.description}</p>
        )}
        <span className="text-[10px] text-white/20 mt-1 block">{platformLabel}</span>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors"
        >
          <ExternalLink className="size-4" />
        </a>
        {isAdmin && (
          <Popover>
            <PopoverTrigger asChild>
              <button className="p-1.5 rounded-lg text-white/20 hover:text-white/60 transition-colors">
                <MoreVertical className="size-4" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              side="bottom"
              align="end"
              className="w-36 bg-[#1e1e1e] border-white/[0.06] p-1"
            >
              <button
                onClick={() => {
                  onEdit()
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-white/60 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors"
              >
                <Pencil className="size-3" /> Edit
              </button>
              <Popover open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-400/60 hover:text-red-400 hover:bg-red-500/[0.06] rounded-md transition-colors">
                    <Trash2 className="size-3" /> Delete
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  side="top"
                  align="end"
                  className="w-56 bg-[#1e1e1e] border-white/[0.06] p-3"
                >
                  <p className="text-xs text-white/70 mb-3">Delete this resource?</p>
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowDeleteConfirm(false)}
                      className="h-7 text-xs border-white/[0.08] text-white/50"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="h-7 text-xs"
                    >
                      {isDeleting ? <Loader2 className="size-3 animate-spin" /> : 'Delete'}
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </div>
  )
}

/* ─── Resource Drawer ─── */

interface ResourceDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  projectId: string
  resource: ResourceData | null
}

function ResourceDrawer({ open, onOpenChange, projectId, resource }: ResourceDrawerProps) {
  const t = useTranslations('dashboard.documentation.resources')
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [title, setTitle] = useState(resource?.title ?? '')
  const [description, setDescription] = useState(resource?.description ?? '')
  const [url, setUrl] = useState(resource?.url ?? '')
  const [platform, setPlatform] = useState(resource?.platform ?? 'link')

  // Reset form when resource changes
  const prevResourceId = useState(resource?.id)[0]
  if (resource?.id !== prevResourceId) {
    // We handle this via key on the Sheet instead
  }

  const handleUrlChange = (newUrl: string) => {
    setUrl(newUrl)
    const detected = detectPlatform(newUrl)
    setPlatform(detected)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!title.trim() || !url.trim()) return

    startTransition(async () => {
      if (resource) {
        await updateResource(resource.id, {
          title: title.trim(),
          description: description.trim() || undefined,
          url: url.trim(),
          platform,
        })
      } else {
        await createResource(projectId, {
          title: title.trim(),
          description: description.trim() || undefined,
          url: url.trim(),
          platform,
        })
      }
      onOpenChange(false)
      setTitle('')
      setDescription('')
      setUrl('')
      setPlatform('link')
      router.refresh()
    })
  }

  return (
    <Sheet
      key={resource?.id ?? 'new'}
      open={open}
      onOpenChange={(val) => {
        onOpenChange(val)
        if (!val) {
          setTitle(resource?.title ?? '')
          setDescription(resource?.description ?? '')
          setUrl(resource?.url ?? '')
          setPlatform(resource?.platform ?? 'link')
        }
      }}
    >
      <SheetContent
        side="right"
        className="sm:max-w-md bg-[#1a1a1a] border-l border-white/[0.06]"
      >
        <SheetHeader>
          <SheetTitle className="text-white">
            {resource ? 'Edit resource' : t('addResource')}
          </SheetTitle>
          <SheetDescription className="text-white/40">
            {resource ? 'Update the resource details.' : 'Add a new multimedia resource.'}
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <Label className="text-white/60 text-xs">Title</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 text-sm"
              required
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/60 text-xs">URL</Label>
            <Input
              value={url}
              onChange={(e) => handleUrlChange(e.target.value)}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 text-sm"
              required
              type="url"
            />
            {platform !== 'link' && (
              <span className="bg-[#e87121]/10 text-[#e87121] text-[10px] px-1.5 py-0.5 rounded-full">
                {t(`platforms.${platform}` as Parameters<typeof t>[0])}
              </span>
            )}
          </div>
          <div className="space-y-2">
            <Label className="text-white/60 text-xs">Platform</Label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full rounded-md bg-white/[0.03] border border-white/[0.06] text-white text-sm px-3 py-2"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p} className="bg-[#1a1a1a]">
                  {t(`platforms.${p}` as Parameters<typeof t>[0])}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label className="text-white/60 text-xs">Description (optional)</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 resize-none min-h-[80px] text-sm"
            />
          </div>
          <Button
            type="submit"
            disabled={isPending || !title.trim() || !url.trim()}
            className="w-full bg-[#ff5500] text-white hover:bg-[#ff5500]/90"
          >
            {isPending ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
            {resource ? 'Save' : t('addResource')}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  )
}
