'use client'

import { useState, type KeyboardEvent } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'sonner'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  createProject,
  updateProject,
  type ProjectInput,
} from '@/lib/actions/project-admin'
import { X } from 'lucide-react'

interface ProjectFormProps {
  initialData?: {
    id: string
    client_id: string
    project_name: string
    project_slug: string
    project_url: string | null
    description: string | null
    is_active: boolean
    budget_estimated: string | number | null
    budget_currency: string
    start_date: string | null
    end_date: string | null
    technologies: string[]
    repo_url: string | null
    status: string
    logo_url: string | null
    internal_notes: string | null
    priority: string
    progress: number
  }
  clients: { id: string; full_name: string | null; email: string | null }[]
}

const inputClass = 'bg-[#1a1a1a] border-white/[0.08] text-white placeholder:text-white/20 focus-visible:ring-[#ff7a2e]/50 focus-visible:border-[#ff7a2e]/50'
const cardClass = 'relative overflow-hidden bg-[#141414] border border-white/[0.05] rounded-2xl p-6 shadow-[0_0_30px_6px_rgba(0,0,0,0.7)] space-y-4'

export function ProjectForm({ initialData, clients }: ProjectFormProps) {
  const t = useTranslations('admin.manageProjects')
  const router = useRouter()
  const params = useParams()
  const locale = params.locale as string
  const [saving, setSaving] = useState(false)
  const isEdit = !!initialData

  // Form state
  const [clientId, setClientId] = useState(initialData?.client_id ?? '')
  const [projectName, setProjectName] = useState(initialData?.project_name ?? '')
  const [projectSlug, setProjectSlug] = useState(initialData?.project_slug ?? '')
  const [projectUrl, setProjectUrl] = useState(initialData?.project_url ?? '')
  const [description, setDescription] = useState(initialData?.description ?? '')
  const [isActive, setIsActive] = useState(initialData?.is_active ?? true)
  const [status, setStatus] = useState(initialData?.status ?? 'planning')
  const [priority, setPriority] = useState(initialData?.priority ?? 'medium')
  const [progress, setProgress] = useState(initialData?.progress ?? 0)
  const [technologies, setTechnologies] = useState<string[]>(initialData?.technologies ?? [])
  const [techInput, setTechInput] = useState('')
  const [repoUrl, setRepoUrl] = useState(initialData?.repo_url ?? '')
  const [logoUrl, setLogoUrl] = useState(initialData?.logo_url ?? '')
  const [budgetEstimated, setBudgetEstimated] = useState(
    initialData?.budget_estimated != null ? String(initialData.budget_estimated) : ''
  )
  const [budgetCurrency, setBudgetCurrency] = useState(initialData?.budget_currency ?? 'USD')
  const [startDate, setStartDate] = useState(initialData?.start_date ?? '')
  const [endDate, setEndDate] = useState(initialData?.end_date ?? '')
  const [internalNotes, setInternalNotes] = useState(initialData?.internal_notes ?? '')
  const [clarityApiToken, setClarityApiToken] = useState((initialData as { clarity_api_token?: string | null } | undefined)?.clarity_api_token ?? '')

  const handleTechKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && techInput.trim()) {
      e.preventDefault()
      const tag = techInput.trim().replace(/,$/,'')
      if (tag && !technologies.includes(tag)) {
        setTechnologies([...technologies, tag])
      }
      setTechInput('')
    }
  }

  const removeTech = (tag: string) => {
    setTechnologies(technologies.filter((t) => t !== tag))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload: ProjectInput = {
        client_id: clientId,
        project_name: projectName,
        project_slug: projectSlug,
        project_url: projectUrl || '',
        description: description || '',
        is_active: isActive,
        budget_estimated: budgetEstimated ? parseFloat(budgetEstimated) : null,
        budget_currency: budgetCurrency,
        start_date: startDate || null,
        end_date: endDate || null,
        technologies,
        repo_url: repoUrl || '',
        status,
        logo_url: logoUrl || '',
        internal_notes: internalNotes || '',
        priority,
        progress,
        clarity_api_token: clarityApiToken || undefined,
      }

      const result = isEdit
        ? await updateProject(initialData.id, payload)
        : await createProject(payload)

      if (result.success) {
        toast.success(t('form.saved'))
        router.push(`/${locale}/dashboard/admin/projects`)
        router.refresh()
      } else {
        toast.error(result.error || t('form.error'))
      }
    } catch {
      toast.error(t('form.error'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Section 1: Basic */}
      <div className={cardClass}><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">
          {t('form.sectionBasic')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="project_name" className="text-white/70">{t('form.projectName')}</Label>
            <Input id="project_name" value={projectName} onChange={(e) => setProjectName(e.target.value)} className={inputClass} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="project_slug" className="text-white/70">{t('form.projectSlug')}</Label>
            <Input id="project_slug" value={projectSlug} onChange={(e) => setProjectSlug(e.target.value)} placeholder="my-project" className={inputClass} required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-white/70">{t('form.clientId')}</Label>
            <Select value={clientId} onValueChange={setClientId}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/[0.08] text-white focus:ring-[#ff7a2e]">
                <SelectValue placeholder={t('form.selectClient')} />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/[0.08]">
                {clients.map((client) => (
                  <SelectItem key={client.id} value={client.id} className="text-white/80 focus:bg-white/[0.06] focus:text-white">
                    {client.full_name || client.email || client.id}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="project_url" className="text-white/70">{t('form.projectUrl')}</Label>
            <Input id="project_url" value={projectUrl} onChange={(e) => setProjectUrl(e.target.value)} placeholder="https://..." className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-white/70">{t('form.status')}</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/[0.08] text-white focus:ring-[#ff7a2e]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/[0.08]">
                {['planning','development','review','live','maintenance','archived'].map((s) => (
                  <SelectItem key={s} value={s} className="text-white/80 focus:bg-white/[0.06] focus:text-white">
                    {t(`form.status${s.charAt(0).toUpperCase() + s.slice(1)}` as 'form.statusPlanning')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-white/70">{t('form.priority')}</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/[0.08] text-white focus:ring-[#ff7a2e]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/[0.08]">
                {['low','medium','high','urgent'].map((p) => (
                  <SelectItem key={p} value={p} className="text-white/80 focus:bg-white/[0.06] focus:text-white">
                    {t(`form.priority${p.charAt(0).toUpperCase() + p.slice(1)}` as 'form.priorityLow')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-white/70">{t('form.progress')} — {progress}%</Label>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-[#ff7a2e] h-2 bg-white/[0.06] rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Details */}
      <div className={cardClass}><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">
          {t('form.sectionDetails')}
        </h3>

        <div className="space-y-2">
          <Label htmlFor="description" className="text-white/70">{t('form.description')}</Label>
          <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={`${inputClass} resize-none`} />
        </div>

        <div className="space-y-2">
          <Label className="text-white/70">{t('form.technologies')}</Label>
          <p className="text-xs text-white/30">{t('form.technologiesHint')}</p>
          <div className="flex flex-wrap gap-2 mb-2">
            {technologies.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-white/[0.08] text-white/80 hover:bg-white/[0.12] gap-1">
                {tag}
                <button type="button" onClick={() => removeTech(tag)} className="hover:text-red-400">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <Input
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={handleTechKeyDown}
            placeholder="Next.js, React, Tailwind..."
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="repo_url" className="text-white/70">{t('form.repoUrl')}</Label>
            <Input id="repo_url" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} placeholder="https://github.com/..." className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo_url" className="text-white/70">{t('form.logoUrl')}</Label>
            <Input id="logo_url" value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} placeholder="https://..." className={inputClass} />
          </div>
        </div>
      </div>

      {/* Section 3: Schedule & Budget */}
      <div className={cardClass}><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">
          {t('form.sectionSchedule')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="start_date" className="text-white/70">{t('form.startDate')}</Label>
            <Input id="start_date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end_date" className="text-white/70">{t('form.endDate')}</Label>
            <Input id="end_date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="budget_estimated" className="text-white/70">{t('form.budgetEstimated')}</Label>
            <Input id="budget_estimated" type="number" step="0.01" value={budgetEstimated} onChange={(e) => setBudgetEstimated(e.target.value)} placeholder="0.00" className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label className="text-white/70">{t('form.budgetCurrency')}</Label>
            <Select value={budgetCurrency} onValueChange={setBudgetCurrency}>
              <SelectTrigger className="bg-[#1a1a1a] border-white/[0.08] text-white focus:ring-[#ff7a2e]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/[0.08]">
                {['USD','EUR','MXN'].map((c) => (
                  <SelectItem key={c} value={c} className="text-white/80 focus:bg-white/[0.06] focus:text-white">{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Section 4: Internal */}
      <div className={cardClass}><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">
          {t('form.sectionInternal')}
        </h3>

        <div className="space-y-2">
          <Label htmlFor="internal_notes" className="text-white/70">{t('form.internalNotes')}</Label>
          <Textarea id="internal_notes" value={internalNotes} onChange={(e) => setInternalNotes(e.target.value)} rows={6} className={`${inputClass} resize-none`} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="is_active" className="text-white/70">{t('form.isActive')}</Label>
          <Switch id="is_active" checked={isActive} onCheckedChange={setIsActive} className="accent-gradient-state" />
        </div>
      </div>

      {/* Section 5: Analytics */}
      <div className={cardClass}><span className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">
          Analytics
        </h3>

        <div className="space-y-2">
          <Label htmlFor="clarity_api_token" className="text-white/70">Clarity API Token</Label>
          <Input
            id="clarity_api_token"
            value={clarityApiToken}
            onChange={(e) => setClarityApiToken(e.target.value)}
            placeholder="eyJhbGci..."
            className={inputClass}
          />
          <p className="text-[11px] text-white/30">
            Token de API de Microsoft Clarity. Generado en Configuración → Exportar datos del proyecto.
          </p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button type="submit" disabled={saving} className="accent-gradient hover:brightness-110 text-white font-semibold px-8">
          {saving ? t('form.saving') : t('form.save')}
        </Button>
      </div>
    </form>
  )
}
