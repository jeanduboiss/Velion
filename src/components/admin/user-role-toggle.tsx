'use client'

import { updateUserRole } from '@/lib/actions/admin'
import type { UserRole } from '@/lib/auth/types'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

interface UserRoleToggleProps {
  userId: string
  currentRole: UserRole
}

export function UserRoleToggle({ userId, currentRole }: UserRoleToggleProps) {
  const [role, setRole] = useState<UserRole>(currentRole)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const t = useTranslations("admin")

  async function handleRoleChange(newRole: UserRole) {
    if (newRole === role) return

    setLoading(true)

    const result = await updateUserRole(userId, newRole)

    if (result.success) {
      setRole(newRole)
      router.refresh()
    } else {
      alert(result.error || t("roleToggle.error"))
    }

    setLoading(false)
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleRoleChange('user')}
        disabled={loading}
        className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors ${
          role === 'user'
            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400'
        } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {t("roleToggle.user")}
      </button>
      <button
        onClick={() => handleRoleChange('admin')}
        disabled={loading}
        className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors ${
          role === 'admin'
            ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400'
        } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {t("roleToggle.admin")}
      </button>
    </div>
  )
}
