'use client'

import { AuthPage } from '@/components/ui/sign-in'
import { signup, signInWithGoogle } from '@/lib/actions/auth'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

export function RegisterForm() {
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

    const result = await signup(formData)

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
      mode="register"
      error={error}
      loading={loading}
      onSubmit={handleSubmit}
      onGoogleSignIn={handleGoogleSignIn}
      onSwitchMode={() => router.push(`/${locale}/auth/login`)}
      onGoHome={() => router.push(`/${locale}`)}
    />
  )
}
