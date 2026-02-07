'use client'

import { AuthPage } from '@/components/ui/sign-in'
import { login, signInWithGoogle } from '@/lib/actions/auth'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

export function LoginForm() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const params = useParams()
  const router = useRouter()
  const locale = (params?.locale as string) || 'es'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)
    formData.append('locale', locale)

    const result = await login(formData)

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  async function handleGoogleSignIn() {
    setLoading(true)
    setError(null)

    const result = await signInWithGoogle(locale)

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <AuthPage
      mode="login"
      error={error}
      loading={loading}
      onSubmit={handleSubmit}
      onGoogleSignIn={handleGoogleSignIn}
      onResetPassword={() => router.push(`/${locale}/auth/reset-password`)}
      onSwitchMode={() => router.push(`/${locale}/auth/register`)}
      onGoHome={() => router.push(`/${locale}`)}
    />
  )
}
