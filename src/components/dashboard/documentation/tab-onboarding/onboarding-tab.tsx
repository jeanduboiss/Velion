'use client'

import { useState, useCallback, useRef, useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import {
  Plus,
  Trash2,
  GripVertical,
  ChevronDown,
  FileText,
  Loader2,
  Check,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  saveOnboardingAnswer,
  createOnboardingSection,
  deleteOnboardingSection,
  createOnboardingQuestion,
  deleteOnboardingQuestion,
} from '@/lib/actions/documentation'
import type { OnboardingSectionWithQuestions } from '../types'

/* ─── Save status ─── */

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

/* ─── Props ─── */

interface OnboardingTabProps {
  projectId: string
  sections: OnboardingSectionWithQuestions[]
  isAdmin: boolean
}

export function OnboardingTab({ projectId, sections, isAdmin }: OnboardingTabProps) {
  const t = useTranslations('dashboard.documentation.onboarding')
  const router = useRouter()

  // Count progress
  const totalQuestions = sections.reduce((acc, s) => acc + s.questions.length, 0)
  const answeredQuestions = sections.reduce(
    (acc, s) =>
      acc +
      s.questions.filter(
        (q) => q.answers.length > 0 && q.answers[0].content.trim().length > 0,
      ).length,
    0,
  )
  const progressPercent = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0

  // Expanded sections
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(sections.map((s) => s.id)),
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

  // Admin: add section
  const [newSectionTitle, setNewSectionTitle] = useState('')
  const [isAddingSection, startAddSection] = useTransition()

  const handleAddSection = () => {
    if (!newSectionTitle.trim()) return
    startAddSection(async () => {
      await createOnboardingSection(projectId, newSectionTitle.trim())
      setNewSectionTitle('')
      router.refresh()
    })
  }

  // Empty state
  if (sections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="bg-white/[0.04] rounded-2xl p-3 mb-3">
          <FileText className="size-6 text-white/30" />
        </div>
        <p className="text-white/30 text-sm">
          {isAdmin ? t('noSections') : t('noSectionsClient')}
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
              disabled={isAddingSection || !newSectionTitle.trim()}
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
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-white/40">
          <span>{t('title')}</span>
          <span>{t('progress', { count: progressPercent })}</span>
        </div>
        <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#ff5500] rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-3">
        {sections.map((section) => (
          <SectionAccordion
            key={section.id}
            section={section}
            projectId={projectId}
            isAdmin={isAdmin}
            isExpanded={expandedSections.has(section.id)}
            onToggle={() => toggleSection(section.id)}
          />
        ))}
      </div>

      {/* Admin: add section */}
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
            disabled={isAddingSection || !newSectionTitle.trim()}
            className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06]"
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
  section: OnboardingSectionWithQuestions
  projectId: string
  isAdmin: boolean
  isExpanded: boolean
  onToggle: () => void
}

function SectionAccordion({
  section,
  projectId,
  isAdmin,
  isExpanded,
  onToggle,
}: SectionAccordionProps) {
  const t = useTranslations('dashboard.documentation.onboarding')
  const router = useRouter()
  const [isDeleting, startDelete] = useTransition()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [newQuestionText, setNewQuestionText] = useState('')
  const [isAddingQuestion, startAddQuestion] = useTransition()

  const handleDeleteSection = () => {
    startDelete(async () => {
      await deleteOnboardingSection(section.id)
      setShowDeleteConfirm(false)
      router.refresh()
    })
  }

  const handleAddQuestion = () => {
    if (!newQuestionText.trim()) return
    startAddQuestion(async () => {
      await createOnboardingQuestion(section.id, newQuestionText.trim(), false)
      setNewQuestionText('')
      router.refresh()
    })
  }

  return (
    <div className="bg-[#1c1c1c] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      {/* Header */}
      <button
        onClick={onToggle}
        className="flex items-center gap-3 w-full px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        {isAdmin && (
          <GripVertical className="size-4 text-white/20 shrink-0" />
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-white truncate">{section.title}</h3>
          {section.description && (
            <p className="text-xs text-white/40 mt-0.5 truncate">{section.description}</p>
          )}
        </div>
        <span className="bg-[#e87121]/10 text-[#e87121] text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {section.questions.length}
        </span>
        {isAdmin && (
          <Popover open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
            <PopoverTrigger asChild>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setShowDeleteConfirm(true)
                }}
                className="p-1 text-white/20 hover:text-red-400 transition-colors shrink-0"
              >
                <Trash2 className="size-3.5" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              side="top"
              align="end"
              className="w-56 bg-[#1e1e1e] border-white/[0.06] p-3"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs text-white/70 mb-3">Delete this section?</p>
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
                  onClick={handleDeleteSection}
                  disabled={isDeleting}
                  className="h-7 text-xs"
                >
                  {isDeleting ? <Loader2 className="size-3 animate-spin" /> : 'Delete'}
                </Button>
              </div>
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
          {section.questions.map((question) => (
            <QuestionField
              key={question.id}
              question={question}
              projectId={projectId}
              isAdmin={isAdmin}
            />
          ))}

          {/* Admin: add question */}
          {isAdmin && (
            <div className="flex gap-2 pt-1">
              <Input
                value={newQuestionText}
                onChange={(e) => setNewQuestionText(e.target.value)}
                placeholder={t('addQuestion')}
                className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 text-sm"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddQuestion()
                }}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddQuestion}
                disabled={isAddingQuestion || !newQuestionText.trim()}
                className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] shrink-0"
              >
                <Plus className="size-4" />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ─── Question Field ─── */

interface QuestionFieldProps {
  question: OnboardingSectionWithQuestions['questions'][number]
  projectId: string
  isAdmin: boolean
}

function QuestionField({ question, projectId, isAdmin }: QuestionFieldProps) {
  const t = useTranslations('dashboard.documentation.onboarding')
  const router = useRouter()
  const existingAnswer = question.answers[0]?.content ?? ''
  const [value, setValue] = useState(existingAnswer)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isDeleting, startDelete] = useTransition()

  const debouncedSave = useCallback(
    (newValue: string) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      setSaveStatus('saving')
      timerRef.current = setTimeout(async () => {
        const result = await saveOnboardingAnswer(question.id, projectId, newValue)
        if (result.success) {
          setSaveStatus('saved')
          setTimeout(() => setSaveStatus('idle'), 2000)
        } else {
          setSaveStatus('error')
        }
      }, 800)
    },
    [question.id, projectId],
  )

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value
    setValue(newVal)
    debouncedSave(newVal)
  }

  const handleDeleteQuestion = () => {
    startDelete(async () => {
      await deleteOnboardingQuestion(question.id)
      router.refresh()
    })
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        {isAdmin && (
          <GripVertical className="size-3.5 text-white/15 shrink-0" />
        )}
        <label className="text-sm text-white/70 flex-1">
          {question.text}
          {question.is_required && (
            <span className="text-[#ff5500] ml-1 text-xs">*</span>
          )}
        </label>
        {isAdmin && (
          <button
            onClick={handleDeleteQuestion}
            disabled={isDeleting}
            className="p-1 text-white/15 hover:text-red-400 transition-colors shrink-0"
          >
            <Trash2 className="size-3" />
          </button>
        )}
      </div>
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
