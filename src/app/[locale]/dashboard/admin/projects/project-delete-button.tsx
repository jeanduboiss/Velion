'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { deleteProject } from '@/lib/actions/project-admin'

interface ProjectDeleteButtonProps {
  projectId: string
  confirmMessage: string
}

export function ProjectDeleteButton({
  projectId,
  confirmMessage,
}: ProjectDeleteButtonProps) {
  const [deleting, setDeleting] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!window.confirm(confirmMessage)) return

    setDeleting(true)
    try {
      const result = await deleteProject(projectId)
      if (result.success) {
        router.refresh()
      } else {
        toast.error(result.error || 'Error')
      }
    } catch {
      toast.error('Error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleDelete}
      disabled={deleting}
      className="text-red-400/60 hover:text-red-400 hover:bg-red-400/[0.08]"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}
