'use client'

import { useState, useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  ChevronDown,
  FileText,
  Download,
  Upload,
  Check,
  Clock,
  Loader2,
  Shield,
  ScrollText,
  Lock,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
  updateLegalContent,
  publishLegalDocument,
  acceptLegalDocument,
  uploadAdminFile,
  uploadClientFile,
  confirmContractSigned,
  rejectClientFile,
} from '@/lib/actions/documentation'
import type { LegalDocData } from '../types'

/* ─── Props ─── */

interface LegalTabProps {
  projectId: string
  documents: LegalDocData[]
  isAdmin: boolean
  profileId: string
}

const TYPE_ORDER = ['contract', 'terms', 'privacy'] as const

function getTypeIcon(type: string) {
  switch (type) {
    case 'contract':
      return ScrollText
    case 'terms':
      return Shield
    case 'privacy':
      return Lock
    default:
      return FileText
  }
}

export function LegalTab({ projectId, documents, isAdmin, profileId }: LegalTabProps) {
  const t = useTranslations('dashboard.documentation.legal')

  const [expandedTypes, setExpandedTypes] = useState<Set<string>>(new Set(['contract']))

  const toggleType = (type: string) => {
    setExpandedTypes((prev) => {
      const next = new Set(prev)
      if (next.has(type)) {
        next.delete(type)
      } else {
        next.add(type)
      }
      return next
    })
  }

  const sortedDocs = TYPE_ORDER.map((type) =>
    documents.find((d) => d.type === type),
  ).filter((d): d is LegalDocData => d !== undefined)

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-medium text-white/70">{t('title')}</h2>
      <div className="space-y-3">
        {sortedDocs.map((doc) => (
          <LegalDocBlock
            key={doc.id}
            doc={doc}
            projectId={projectId}
            isAdmin={isAdmin}
            profileId={profileId}
            isExpanded={expandedTypes.has(doc.type)}
            onToggle={() => toggleType(doc.type)}
          />
        ))}
      </div>
    </div>
  )
}

/* ─── Legal Document Block ─── */

interface LegalDocBlockProps {
  doc: LegalDocData
  projectId: string
  isAdmin: boolean
  profileId: string
  isExpanded: boolean
  onToggle: () => void
}

function LegalDocBlock({ doc, projectId, isAdmin, profileId, isExpanded, onToggle }: LegalDocBlockProps) {
  const t = useTranslations('dashboard.documentation.legal')
  const router = useRouter()

  const TypeIcon = getTypeIcon(doc.type)

  const typeLabel = t(doc.type as Parameters<typeof t>[0])
  const statusBadge = getStatusBadge(doc.status, t)

  return (
    <div className="bg-[#1c1c1c] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]">
      {/* Header */}
      <button
        onClick={onToggle}
        className="flex items-center gap-3 w-full px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="bg-white/[0.04] rounded-xl p-2 shrink-0">
          <TypeIcon className="size-4 text-white/40" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-white">{typeLabel}</h3>
          {doc.title && (
            <p className="text-xs text-white/40 mt-0.5 truncate">{doc.title}</p>
          )}
        </div>
        {statusBadge}
        <ChevronDown
          className={`size-4 text-white/30 transition-transform duration-200 shrink-0 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="px-5 pb-5">
          {doc.type === 'contract' ? (
            <ContractContent
              doc={doc}
              projectId={projectId}
              isAdmin={isAdmin}
            />
          ) : (
            <TextLegalContent
              doc={doc}
              projectId={projectId}
              isAdmin={isAdmin}
            />
          )}
        </div>
      )}
    </div>
  )
}

/* ─── Status badge helper ─── */

function getStatusBadge(status: string, t: ReturnType<typeof useTranslations>) {
  switch (status) {
    case 'draft':
      return (
        <span className="bg-zinc-500/10 text-zinc-400 text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {t('draft')}
        </span>
      )
    case 'pending_client':
      return (
        <span className="bg-[#e87121]/10 text-[#e87121] text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {t('pending')}
        </span>
      )
    case 'client_uploaded':
      return (
        <span className="bg-blue-500/10 text-blue-400 text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {t('clientUploaded')}
        </span>
      )
    case 'accepted':
      return (
        <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {t('accepted')}
        </span>
      )
    case 'signed':
      return (
        <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded-full shrink-0">
          {t('signed')}
        </span>
      )
    default:
      return null
  }
}

/* ─── Contract (file-based) ─── */

interface ContractContentProps {
  doc: LegalDocData
  projectId: string
  isAdmin: boolean
}

function ContractContent({ doc, projectId, isAdmin }: ContractContentProps) {
  const t = useTranslations('dashboard.documentation.legal')
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [showRejectConfirm, setShowRejectConfirm] = useState(false)
  const [rejectReason, setRejectReason] = useState('')

  const handleAdminUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    // For now, we create a local URL. In production, this would upload to Supabase Storage.
    const url = URL.createObjectURL(file)
    startTransition(async () => {
      await uploadAdminFile(projectId, 'contract', url)
      router.refresh()
    })
  }

  const handleClientUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    startTransition(async () => {
      await uploadClientFile(projectId, 'contract', url)
      router.refresh()
    })
  }

  const handleConfirmSign = () => {
    startTransition(async () => {
      await confirmContractSigned(projectId)
      router.refresh()
    })
  }

  const handleReject = () => {
    startTransition(async () => {
      await rejectClientFile(projectId, rejectReason || undefined)
      setShowRejectConfirm(false)
      setRejectReason('')
      router.refresh()
    })
  }

  // Draft: admin uploads contract
  if (doc.status === 'draft') {
    if (isAdmin) {
      return (
        <div className="space-y-3">
          <p className="text-xs text-white/30">{t('draft')}</p>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="file"
              accept=".pdf"
              onChange={handleAdminUpload}
              className="hidden"
            />
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-white/[0.1] text-white/50 hover:text-white/70 hover:border-white/[0.2] transition-colors text-xs">
              <Upload className="size-4" />
              {t('setupContract')}
            </div>
          </label>
        </div>
      )
    }
    return <p className="text-xs text-white/30">{t('draft')}</p>
  }

  // Pending client: client downloads + uploads signed
  if (doc.status === 'pending_client') {
    if (isAdmin) {
      return (
        <div className="space-y-2">
          <p className="text-xs text-white/40 flex items-center gap-1">
            <Clock className="size-3" /> {t('waitingClient')}
          </p>
          {doc.admin_file_url && (
            <a
              href={doc.admin_file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-white/50 hover:text-white/70 transition-colors"
            >
              <Download className="size-3" /> {t('download')}
            </a>
          )}
        </div>
      )
    }

    return (
      <div className="space-y-3">
        {doc.admin_file_url && (
          <a
            href={doc.admin_file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-[#ff5500] hover:text-[#ff5500]/80 transition-colors"
          >
            <Download className="size-4" /> {t('download')}
          </a>
        )}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="file"
            accept=".pdf"
            onChange={handleClientUpload}
            className="hidden"
          />
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-white/[0.1] text-white/50 hover:text-white/70 hover:border-white/[0.2] transition-colors text-xs">
            <Upload className="size-4" />
            {t('uploadSigned')}
          </div>
        </label>
      </div>
    )
  }

  // Client uploaded: admin confirms or rejects
  if (doc.status === 'client_uploaded') {
    if (isAdmin) {
      return (
        <div className="space-y-3">
          <p className="text-xs text-white/50 flex items-center gap-1">
            <AlertCircle className="size-3" /> {t('clientUploaded')}
          </p>
          {doc.client_file_url && (
            <a
              href={doc.client_file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-white/50 hover:text-white/70 transition-colors"
            >
              <Download className="size-3" /> {t('download')}
            </a>
          )}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleConfirmSign}
              disabled={isPending}
              className="border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 text-xs"
            >
              {isPending ? <Loader2 className="size-3 animate-spin mr-1" /> : <Check className="size-3 mr-1" />}
              {t('confirmSign')}
            </Button>
            <Popover open={showRejectConfirm} onOpenChange={setShowRejectConfirm}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs"
                >
                  {t('reject')}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                side="top"
                align="end"
                className="w-64 bg-[#1e1e1e] border-white/[0.06] p-3"
              >
                <p className="text-xs text-white/70 mb-2">Reason for rejection:</p>
                <Input
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  className="bg-white/[0.03] border-white/[0.06] text-white text-xs mb-2"
                />
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowRejectConfirm(false)}
                    className="h-7 text-xs border-white/[0.08] text-white/50"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleReject}
                    disabled={isPending}
                    className="h-7 text-xs"
                  >
                    {isPending ? <Loader2 className="size-3 animate-spin" /> : t('reject')}
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      )
    }

    return (
      <p className="text-xs text-white/40 flex items-center gap-1">
        <Clock className="size-3" /> {t('inReview')}
      </p>
    )
  }

  // Signed
  if (doc.status === 'signed') {
    return (
      <div className="space-y-2">
        <p className="text-xs text-emerald-400/70 flex items-center gap-1">
          <Check className="size-3" /> {t('signed')}
        </p>
        {doc.admin_file_url && (
          <a
            href={doc.admin_file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-white/50 hover:text-white/70 transition-colors"
          >
            <Download className="size-3" /> {t('download')}
          </a>
        )}
      </div>
    )
  }

  return null
}

/* ─── Text-based legal (Terms, Privacy) ─── */

interface TextLegalContentProps {
  doc: LegalDocData
  projectId: string
  isAdmin: boolean
}

function TextLegalContent({ doc, projectId, isAdmin }: TextLegalContentProps) {
  const t = useTranslations('dashboard.documentation.legal')
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [showAcceptConfirm, setShowAcceptConfirm] = useState(false)

  const handlePublish = () => {
    startTransition(async () => {
      await publishLegalDocument(projectId, doc.type)
      router.refresh()
    })
  }

  const handleAccept = () => {
    startTransition(async () => {
      await acceptLegalDocument(projectId, doc.type)
      setShowAcceptConfirm(false)
      router.refresh()
    })
  }

  // Draft
  if (doc.status === 'draft') {
    if (isAdmin) {
      return (
        <div className="space-y-3">
          <p className="text-xs text-white/30">{t('draft')}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDrawerOpen(true)}
            className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] text-xs"
          >
            {t('setupTerms')}
          </Button>
          <LegalEditorDrawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            doc={doc}
            projectId={projectId}
          />
        </div>
      )
    }
    return <p className="text-xs text-white/30">{t('draft')}</p>
  }

  // Pending client: show markdown to client + accept button
  if (doc.status === 'pending_client') {
    if (isAdmin) {
      return (
        <div className="space-y-3">
          <p className="text-xs text-white/40 flex items-center gap-1">
            <Clock className="size-3" /> {t('waitingClient')}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDrawerOpen(true)}
            className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] text-xs"
          >
            Edit
          </Button>
          <LegalEditorDrawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            doc={doc}
            projectId={projectId}
          />
        </div>
      )
    }

    return (
      <div className="space-y-4">
        <div className="prose prose-invert prose-sm max-w-none bg-white/[0.02] rounded-xl p-4 border border-white/[0.04] max-h-80 overflow-y-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {doc.content_markdown}
          </ReactMarkdown>
        </div>
        <Popover open={showAcceptConfirm} onOpenChange={setShowAcceptConfirm}>
          <PopoverTrigger asChild>
            <Button
              className="bg-[#ff5500] text-white hover:bg-[#ff5500]/90 text-xs"
              size="sm"
            >
              <Check className="size-3 mr-1" />
              {t('accept')}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            side="top"
            align="start"
            className="w-72 bg-[#1e1e1e] border-white/[0.06] p-3"
          >
            <p className="text-xs text-white/70 mb-3">{t('acceptConfirm')}</p>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAcceptConfirm(false)}
                className="h-7 text-xs border-white/[0.08] text-white/50"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleAccept}
                disabled={isPending}
                className="h-7 text-xs bg-[#ff5500] text-white hover:bg-[#ff5500]/90"
              >
                {isPending ? <Loader2 className="size-3 animate-spin" /> : t('accept')}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    )
  }

  // Accepted
  if (doc.status === 'accepted') {
    return (
      <div className="space-y-3">
        <p className="text-xs text-emerald-400/70 flex items-center gap-1">
          <Check className="size-3" /> {t('accepted')}
          {doc.accepted_at && (
            <span className="text-white/20 ml-1">
              {new Date(doc.accepted_at).toLocaleDateString()}
            </span>
          )}
        </p>
        {doc.content_markdown && (
          <div className="prose prose-invert prose-sm max-w-none bg-white/[0.02] rounded-xl p-4 border border-white/[0.04] max-h-60 overflow-y-auto">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {doc.content_markdown}
            </ReactMarkdown>
          </div>
        )}
      </div>
    )
  }

  return null
}

/* ─── Legal Editor Drawer (Admin) ─── */

interface LegalEditorDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  doc: LegalDocData
  projectId: string
}

function LegalEditorDrawer({ open, onOpenChange, doc, projectId }: LegalEditorDrawerProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [title, setTitle] = useState(doc.title)
  const [version, setVersion] = useState(doc.version)
  const [markdown, setMarkdown] = useState(doc.content_markdown)

  const handleSave = () => {
    startTransition(async () => {
      await updateLegalContent(projectId, doc.type, {
        title,
        version,
        content_markdown: markdown,
      })
      router.refresh()
    })
  }

  const handleSaveAndPublish = () => {
    startTransition(async () => {
      await updateLegalContent(projectId, doc.type, {
        title,
        version,
        content_markdown: markdown,
      })
      await publishLegalDocument(projectId, doc.type)
      onOpenChange(false)
      router.refresh()
    })
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="sm:max-w-lg bg-[#1a1a1a] border-l border-white/[0.06]"
      >
        <SheetHeader>
          <SheetTitle className="text-white">
            Edit {doc.type === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}
          </SheetTitle>
          <SheetDescription className="text-white/40">
            Write in markdown format.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 mt-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-white/60 text-xs">Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-white/60 text-xs">Version</Label>
              <Input
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="bg-white/[0.03] border-white/[0.06] text-white text-sm"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-white/60 text-xs">Content (Markdown)</Label>
            <Textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 resize-none min-h-[300px] text-sm font-mono"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSave}
              disabled={isPending}
              className="border-white/[0.08] text-white/70 hover:text-white hover:bg-white/[0.06] text-xs flex-1"
            >
              {isPending ? <Loader2 className="size-3 animate-spin mr-1" /> : null}
              Save draft
            </Button>
            <Button
              size="sm"
              onClick={handleSaveAndPublish}
              disabled={isPending || !markdown.trim()}
              className="bg-[#ff5500] text-white hover:bg-[#ff5500]/90 text-xs flex-1"
            >
              Save & publish
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
