'use client'

import { useState, useCallback, useRef, useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  Plus,
  Trash2,
  MoreVertical,
  ChevronDown,
  FileText,
  Link2,
  Type,
  MessageSquare,
  ExternalLink,
  Download,
  Loader2,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
  Pencil,
  Layers,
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
  createDocSection,
  deleteDocSection,
  toggleDocSection,
  createSectionBlock,
  updateSectionBlock,
  deleteSectionBlock,
  saveSectionFormAnswer,
} from '@/lib/actions/documentation'
import type { SectionWithBlocks, SectionBlockData } from '../types'

/* ─── Content helpers ─── */

function str(val: unknown): string {
  return typeof val === 'string' ? val : ''
}

/* ─── Save Status ─── */

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

/* ─── Props ─── */

interface SectionsTabProps {
  projectId: string
  sections: SectionWithBlocks[]
  isAdmin: boolean
  profileId: string
}

export function SectionsTab({ projectId, sections, isAdmin, profileId }: SectionsTabProps) {
  const t = useTranslations('dashboard.documentation.sections')
  const router = useRouter()
  const [newSectionTitle, setNewSectionTitle] = useState('')
  const [isAdding, startAdd] = useTransition()
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(sections.filter((s) => s.is_active).map((s) => s.id)),
  )

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleAddSection = () => {
    if (!newSectionTitle.trim()) return
    startAdd(async () => {
      await createDocSection(projectId, newSectionTitle.trim())
      setNewSectionTitle('')
      router.refresh()
    })
  }

  // Client sees only active sections
  const visibleSections = isAdmin ? sections : sections.filter((s) => s.is_active)

  if (visibleSections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
          <Layers className="size-6 text-white/30" />
        </div>
        <p className="text-white/30 text-sm">
          {isAdmin ? t('emptyAdmin') : t('empty')}
        </p>
        {isAdmin && (
          <div className="flex gap-2 mt-4">
            <Input
              value={newSectionTitle}
              onChange={(e) => setNewSectionTitle(e.target.value)}
              placeholder={t('addSection')}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 text-sm w-64"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddSection()
              }}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddSection}
              disabled={isAdding || !newSectionTitle.trim()}
              className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06]"
            >
              <Plus className="size-4" />
            </Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-white/70">{t('title')}</h2>
      </div>

      <div className="space-y-3">
        {visibleSections.map((section) => (
          <SectionAccordion
            key={section.id}
            section={section}
            isAdmin={isAdmin}
            profileId={profileId}
            isExpanded={expandedSections.has(section.id)}
            onToggle={() => toggleSection(section.id)}
          />
        ))}
      </div>

      {isAdmin && (
        <div className="flex gap-2 pt-2">
          <Input
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            placeholder={t('addSection')}
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 text-sm"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddSection()
            }}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddSection}
            disabled={isAdding || !newSectionTitle.trim()}
            className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] shrink-0"
          >
            <Plus className="size-4 mr-1" />
            {t('addSection')}
          </Button>
        </div>
      )}
    </div>
  )
}

/* ─── Section Accordion ─── */

interface SectionAccordionProps {
  section: SectionWithBlocks
  isAdmin: boolean
  profileId: string
  isExpanded: boolean
  onToggle: () => void
}

function SectionAccordion({ section, isAdmin, profileId, isExpanded, onToggle }: SectionAccordionProps) {
  const t = useTranslations('dashboard.documentation.sections')
  const router = useRouter()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, startDelete] = useTransition()
  const [showBlockTypeMenu, setShowBlockTypeMenu] = useState(false)
  const [isToggling, startToggle] = useTransition()
  const [editBlockDrawer, setEditBlockDrawer] = useState<SectionBlockData | null>(null)
  const [newBlockDrawerType, setNewBlockDrawerType] = useState<string | null>(null)

  const handleDelete = () => {
    startDelete(async () => {
      await deleteDocSection(section.id)
      setShowDeleteConfirm(false)
      router.refresh()
    })
  }

  const handleToggleActive = () => {
    startToggle(async () => {
      await toggleDocSection(section.id, !section.is_active)
      router.refresh()
    })
  }

  const handleAddBlock = (type: string) => {
    setShowBlockTypeMenu(false)
    setNewBlockDrawerType(type)
  }

  return (
    <div className={`bg-[#1c1c1c] border border-white/[0.06] rounded-2xl overflow-hidden ${!section.is_active ? 'opacity-50' : ''}`}>
      {/* Header */}
      <button
        onClick={onToggle}
        className="flex items-center gap-3 w-full px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-white truncate">{section.title}</h3>
            {!section.is_active && (
              <span className="bg-zinc-500/10 text-zinc-400 text-[10px] px-1.5 py-0.5 rounded-full">
                {t('inactive')}
              </span>
            )}
          </div>
        </div>
        <span className="bg-[#e87121]/10 text-[#e87121] text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {section.blocks.length}
        </span>
        {isAdmin && (
          <Popover>
            <PopoverTrigger asChild>
              <button
                onClick={(e) => e.stopPropagation()}
                className="p-1 text-white/20 hover:text-white/60 transition-colors shrink-0"
              >
                <MoreVertical className="size-4" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              side="bottom"
              align="end"
              className="w-40 bg-[#1e1e1e] border-white/[0.06] p-1"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleToggleActive}
                disabled={isToggling}
                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-white/60 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors"
              >
                {section.is_active ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                {section.is_active ? 'Deactivate' : 'Activate'}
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
                  <p className="text-xs text-white/70 mb-3">Delete this section and all its blocks?</p>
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
        <ChevronDown
          className={`size-4 text-white/30 transition-transform duration-200 shrink-0 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="px-5 pb-5 space-y-4">
          {section.blocks.length === 0 && (
            <p className="text-xs text-white/20 text-center py-4">No blocks yet.</p>
          )}

          {section.blocks.map((block) => (
            <BlockRenderer
              key={block.id}
              block={block}
              isAdmin={isAdmin}
              profileId={profileId}
              onEdit={() => setEditBlockDrawer(block)}
            />
          ))}

          {/* Admin: add block */}
          {isAdmin && (
            <Popover open={showBlockTypeMenu} onOpenChange={setShowBlockTypeMenu}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] text-xs w-full border-dashed"
                >
                  <Plus className="size-3 mr-1" />
                  {t('addBlock')}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                side="bottom"
                className="w-48 bg-[#1e1e1e] border-white/[0.06] p-1"
              >
                {(['text', 'file', 'link', 'form'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => handleAddBlock(type)}
                    className="flex items-center gap-2 w-full px-3 py-2 text-xs text-white/60 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors"
                  >
                    {type === 'text' && <Type className="size-3" />}
                    {type === 'file' && <FileText className="size-3" />}
                    {type === 'link' && <Link2 className="size-3" />}
                    {type === 'form' && <MessageSquare className="size-3" />}
                    {t(`blockTypes.${type}` as Parameters<typeof t>[0])}
                  </button>
                ))}
              </PopoverContent>
            </Popover>
          )}
        </div>
      )}

      {/* Drawers */}
      {editBlockDrawer && (
        <BlockEditorDrawer
          open={!!editBlockDrawer}
          onOpenChange={(val) => {
            if (!val) setEditBlockDrawer(null)
          }}
          block={editBlockDrawer}
          sectionId={section.id}
        />
      )}
      {newBlockDrawerType && (
        <NewBlockDrawer
          open={!!newBlockDrawerType}
          onOpenChange={(val) => {
            if (!val) setNewBlockDrawerType(null)
          }}
          type={newBlockDrawerType}
          sectionId={section.id}
        />
      )}
    </div>
  )
}

/* ─── Block Renderer ─── */

interface BlockRendererProps {
  block: SectionBlockData
  isAdmin: boolean
  profileId: string
  onEdit: () => void
}

function BlockRenderer({ block, isAdmin, profileId, onEdit }: BlockRendererProps) {
  const t = useTranslations('dashboard.documentation.sections')
  const router = useRouter()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, startDelete] = useTransition()

  const handleDelete = () => {
    startDelete(async () => {
      await deleteSectionBlock(block.id)
      setShowDeleteConfirm(false)
      router.refresh()
    })
  }

  const content = block.content as Record<string, unknown>

  return (
    <div className="relative group">
      {/* Admin controls */}
      {isAdmin && (
        <div className="absolute -top-2 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 z-10">
          <button
            onClick={onEdit}
            className="p-1 rounded bg-[#1e1e1e] border border-white/[0.06] text-white/40 hover:text-white transition-colors"
          >
            <Pencil className="size-3" />
          </button>
          <Popover open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
            <PopoverTrigger asChild>
              <button className="p-1 rounded bg-[#1e1e1e] border border-white/[0.06] text-white/40 hover:text-red-400 transition-colors">
                <Trash2 className="size-3" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              side="top"
              align="end"
              className="w-56 bg-[#1e1e1e] border-white/[0.06] p-3"
            >
              <p className="text-xs text-white/70 mb-3">Delete this block?</p>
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
        </div>
      )}

      {/* Block content by type */}
      {block.type === 'text' && (
        <div className="prose prose-invert prose-sm max-w-none bg-white/[0.02] rounded-xl p-4 border border-white/[0.04]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {str(content.markdown)}
          </ReactMarkdown>
        </div>
      )}

      {block.type === 'file' && (
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/[0.04] flex items-center gap-3">
          <div className="bg-white/[0.04] rounded-lg p-2">
            <FileText className="size-4 text-white/40" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{str(content.fileName) || 'File'}</p>
            {str(content.description) && (
              <p className="text-xs text-white/30 truncate">{str(content.description)}</p>
            )}
          </div>
          {str(content.url) && (
            <a
              href={str(content.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0"
            >
              <Download className="size-4" />
            </a>
          )}
        </div>
      )}

      {block.type === 'link' && (
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/[0.04] flex items-center gap-3">
          <div className="bg-white/[0.04] rounded-lg p-2">
            <Link2 className="size-4 text-white/40" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{str(content.title) || 'Link'}</p>
            {str(content.description) && (
              <p className="text-xs text-white/30 truncate">{str(content.description)}</p>
            )}
          </div>
          {str(content.url) && (
            <a
              href={str(content.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0"
            >
              <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      )}

      {block.type === 'form' && (
        <FormBlock block={block} profileId={profileId} />
      )}
    </div>
  )
}

/* ─── Form Block ─── */

interface FormBlockProps {
  block: SectionBlockData
  profileId: string
}

function FormBlock({ block, profileId }: FormBlockProps) {
  const content = block.content as Record<string, unknown>
  const raw = Array.isArray(content.questions) ? content.questions : []
  const questions = raw as Array<{ id: string; text: string; required?: boolean }>

  if (questions.length === 0) {
    return (
      <div className="bg-white/[0.02] rounded-xl p-4 border border-white/[0.04]">
        <p className="text-xs text-white/20">No questions in this form.</p>
      </div>
    )
  }

  return (
    <div className="bg-white/[0.02] rounded-xl p-4 border border-white/[0.04] space-y-4">
      {questions.map((q) => (
        <FormQuestionField
          key={q.id}
          blockId={block.id}
          profileId={profileId}
          question={q}
          existingAnswer={
            block.formAnswers.find(
              (a) => a.question_id === q.id && a.client_id === profileId,
            )?.content ?? ''
          }
        />
      ))}
    </div>
  )
}

/* ─── Form Question Field ─── */

interface FormQuestionFieldProps {
  blockId: string
  profileId: string
  question: { id: string; text: string; required?: boolean }
  existingAnswer: string
}

function FormQuestionField({ blockId, profileId, question, existingAnswer }: FormQuestionFieldProps) {
  const t = useTranslations('dashboard.documentation.onboarding')
  const [value, setValue] = useState(existingAnswer)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const debouncedSave = useCallback(
    (newValue: string) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      setSaveStatus('saving')
      timerRef.current = setTimeout(async () => {
        const result = await saveSectionFormAnswer(blockId, profileId, question.id, newValue)
        if (result.success) {
          setSaveStatus('saved')
          setTimeout(() => setSaveStatus('idle'), 2000)
        } else {
          setSaveStatus('error')
        }
      }, 800)
    },
    [blockId, profileId, question.id],
  )

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value
    setValue(newVal)
    debouncedSave(newVal)
  }

  return (
    <div className="space-y-1.5">
      <label className="text-sm text-white/70">
        {question.text}
        {question.required && (
          <span className="text-[#ff5500] ml-1 text-xs">*</span>
        )}
      </label>
      <Textarea
        value={value}
        onChange={handleChange}
        placeholder="..."
        className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 focus:border-white/20 focus:bg-white/[0.05] resize-none min-h-[80px] text-sm"
      />
      <div className="h-4 flex items-center">
        {saveStatus === 'saving' && (
          <span className="text-[10px] text-white/30 flex items-center gap-1">
            <Loader2 className="size-3 animate-spin" /> {t('saving')}
          </span>
        )}
        {saveStatus === 'saved' && (
          <span className="text-[10px] text-emerald-400/70 flex items-center gap-1">
            <Check className="size-3" /> {t('saved')}
          </span>
        )}
        {saveStatus === 'error' && (
          <span className="text-[10px] text-red-400/70 flex items-center gap-1">
            <AlertCircle className="size-3" /> {t('saveError')}
          </span>
        )}
      </div>
    </div>
  )
}

/* ─── Block Editor Drawer ─── */

interface BlockEditorDrawerProps {
  open: boolean
  onOpenChange: (val: boolean) => void
  block: SectionBlockData
  sectionId: string
}

function BlockEditorDrawer({ open, onOpenChange, block, sectionId }: BlockEditorDrawerProps) {
  const t = useTranslations('dashboard.documentation.sections')
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const content = block.content as Record<string, unknown>

  // State depends on type
  const [markdown, setMarkdown] = useState(str(content.markdown))
  const [title, setTitle] = useState(str(content.title) || str(content.fileName))
  const [url, setUrl] = useState(str(content.url))
  const [description, setDescription] = useState(str(content.description))
  const [questions, setQuestions] = useState<Array<{ id: string; text: string; required: boolean }>>(() => {
    const raw = Array.isArray(content.questions) ? content.questions : []
    return (raw as Array<{ id: string; text: string; required?: boolean }>).map((q) => ({
      ...q,
      required: q.required ?? false,
    }))
  })

  const handleSave = () => {
    startTransition(async () => {
      let newContent: Record<string, unknown> = {}

      switch (block.type) {
        case 'text':
          newContent = { markdown }
          break
        case 'file':
          newContent = { fileName: title, url, description }
          break
        case 'link':
          newContent = { title, url, description }
          break
        case 'form':
          newContent = { questions }
          break
      }

      await updateSectionBlock(block.id, newContent)
      onOpenChange(false)
      router.refresh()
    })
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="sm:max-w-md bg-[#1a1a1a] border-l border-white/[0.06]"
      >
        <SheetHeader>
          <SheetTitle className="text-white">
            Edit {t(`blockTypes.${block.type}` as Parameters<typeof t>[0])} block
          </SheetTitle>
          <SheetDescription className="text-white/40">
            Update the block content.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 mt-6">
          {block.type === 'text' && (
            <div className="space-y-1.5">
              <Label className="text-white/60 text-xs">Markdown content</Label>
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 resize-none min-h-[250px] text-sm font-mono"
              />
            </div>
          )}

          {block.type === 'file' && (
            <>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">File name</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">File URL</Label>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                  type="url"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">Description (optional)</Label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
            </>
          )}

          {block.type === 'link' && (
            <>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">Link title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">URL</Label>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                  type="url"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">Description (optional)</Label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
            </>
          )}

          {block.type === 'form' && (
            <FormQuestionsEditor
              questions={questions}
              onChange={setQuestions}
            />
          )}

          <Button
            onClick={handleSave}
            disabled={isPending}
            className="w-full bg-[#ff5500] text-white hover:bg-[#ff5500]/90"
          >
            {isPending ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
            Save
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

/* ─── New Block Drawer ─── */

interface NewBlockDrawerProps {
  open: boolean
  onOpenChange: (val: boolean) => void
  type: string
  sectionId: string
}

function NewBlockDrawer({ open, onOpenChange, type, sectionId }: NewBlockDrawerProps) {
  const t = useTranslations('dashboard.documentation.sections')
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [markdown, setMarkdown] = useState('')
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState<Array<{ id: string; text: string; required: boolean }>>([])

  const handleCreate = () => {
    startTransition(async () => {
      let content: Record<string, unknown> = {}

      switch (type) {
        case 'text':
          content = { markdown }
          break
        case 'file':
          content = { fileName: title, url, description }
          break
        case 'link':
          content = { title, url, description }
          break
        case 'form':
          content = { questions }
          break
      }

      await createSectionBlock(sectionId, type, content)
      onOpenChange(false)
      router.refresh()
    })
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="sm:max-w-md bg-[#1a1a1a] border-l border-white/[0.06]"
      >
        <SheetHeader>
          <SheetTitle className="text-white">
            New {t(`blockTypes.${type}` as Parameters<typeof t>[0])} block
          </SheetTitle>
          <SheetDescription className="text-white/40">
            Add a new block to this section.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 mt-6">
          {type === 'text' && (
            <div className="space-y-1.5">
              <Label className="text-white/60 text-xs">Markdown content</Label>
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 resize-none min-h-[250px] text-sm font-mono"
              />
            </div>
          )}

          {type === 'file' && (
            <>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">File name</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">File URL</Label>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                  type="url"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">Description (optional)</Label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
            </>
          )}

          {type === 'link' && (
            <>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">Link title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">URL</Label>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                  type="url"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/60 text-xs">Description (optional)</Label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
                />
              </div>
            </>
          )}

          {type === 'form' && (
            <FormQuestionsEditor
              questions={questions}
              onChange={setQuestions}
            />
          )}

          <Button
            onClick={handleCreate}
            disabled={isPending}
            className="w-full bg-[#ff5500] text-white hover:bg-[#ff5500]/90"
          >
            {isPending ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
            Create
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

/* ─── Form Questions Editor (for admin) ─── */

interface FormQuestionsEditorProps {
  questions: Array<{ id: string; text: string; required: boolean }>
  onChange: (questions: Array<{ id: string; text: string; required: boolean }>) => void
}

function FormQuestionsEditor({ questions, onChange }: FormQuestionsEditorProps) {
  const [newText, setNewText] = useState('')

  const addQuestion = () => {
    if (!newText.trim()) return
    const newQ = {
      id: crypto.randomUUID(),
      text: newText.trim(),
      required: false,
    }
    onChange([...questions, newQ])
    setNewText('')
  }

  const removeQuestion = (id: string) => {
    onChange(questions.filter((q) => q.id !== id))
  }

  const updateQuestion = (id: string, text: string) => {
    onChange(questions.map((q) => (q.id === id ? { ...q, text } : q)))
  }

  const toggleRequired = (id: string) => {
    onChange(questions.map((q) => (q.id === id ? { ...q, required: !q.required } : q)))
  }

  return (
    <div className="space-y-3">
      <Label className="text-white/60 text-xs">Questions</Label>
      {questions.map((q, i) => (
        <div key={q.id} className="flex items-start gap-2">
          <span className="text-[10px] text-white/20 mt-2.5 shrink-0">{i + 1}.</span>
          <Input
            value={q.text}
            onChange={(e) => updateQuestion(q.id, e.target.value)}
            className="bg-white/[0.03] border-white/[0.06] text-white text-sm flex-1"
          />
          <button
            onClick={() => toggleRequired(q.id)}
            className={`p-1.5 rounded text-xs shrink-0 transition-colors ${
              q.required ? 'text-[#ff5500]' : 'text-white/20 hover:text-white/40'
            }`}
            title="Toggle required"
          >
            *
          </button>
          <button
            onClick={() => removeQuestion(q.id)}
            className="p-1.5 text-white/20 hover:text-red-400 transition-colors shrink-0"
          >
            <Trash2 className="size-3" />
          </button>
        </div>
      ))}
      <div className="flex gap-2">
        <Input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="New question..."
          className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 text-sm"
          onKeyDown={(e) => {
            if (e.key === 'Enter') addQuestion()
          }}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={addQuestion}
          disabled={!newText.trim()}
          className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] shrink-0"
        >
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  )
}
