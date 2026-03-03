'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ProjectForm } from '@/components/dashboard/admin/project-form'

interface ProjectCreateDialogProps {
  clients: { id: string; full_name: string | null; email: string | null }[]
}

export function ProjectCreateDialog({ clients }: ProjectCreateDialogProps) {
  const t = useTranslations('admin.manageProjects')
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="accent-gradient hover:brightness-110 text-white font-semibold">
          <Plus className="h-4 w-4 mr-2" />
          {t('create')}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#10121a] border-white/[0.06] max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white font-title font-bold text-xl">
            {t('create')}
          </DialogTitle>
        </DialogHeader>
        <ProjectForm clients={clients} />
      </DialogContent>
    </Dialog>
  )
}
