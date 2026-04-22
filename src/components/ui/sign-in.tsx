'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { BorderBeam } from '@/components/ui/border-beam'

// --- HELPER COMPONENTS (ICONS) ---

const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
  </svg>
)

// --- TYPE DEFINITIONS ---

type AuthMode = 'login' | 'register'

interface AuthPageProps {
  mode?: AuthMode
  title?: React.ReactNode
  description?: React.ReactNode
  error?: string | null
  loading?: boolean
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void
  onGoogleSignIn?: () => void
  onResetPassword?: () => void
  onSwitchMode?: () => void
  onGoHome?: () => void
}

// --- SUB-COMPONENTS ---

const BEAM_PROPS = { color: '#e87121', length: 80, thickness: 1.5, duration: 12 }

const GlassInputWrapper = ({
  children,
  borderBeam,
}: {
  children: React.ReactNode
  borderBeam?: boolean
}) => (
  <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-brand-accent/70 focus-within:bg-brand-accent/10">
    {borderBeam && (
      <BorderBeam {...BEAM_PROPS} />
    )}
    {children}
  </div>
)

// --- MAIN COMPONENT ---

export function AuthPage({
  mode = 'login',
  title,
  description,
  error,
  loading = false,
  onSubmit,
  onGoogleSignIn,
  onResetPassword,
  onSwitchMode,
  onGoHome,
}: AuthPageProps) {
  const t = useTranslations('Auth')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [enableNotifications, setEnableNotifications] = useState(false)
  const isLogin = mode === 'login'
  const titleKey = isLogin ? 'login.title' : 'register.title'
  const descriptionKey = isLogin ? 'login.description' : 'register.description'
  const submitKey = isLogin ? 'login.submit' : 'register.submit'
  const loadingKey = isLogin ? 'login.loading' : 'register.loading'
  const switchTextKey = isLogin ? 'login.switchText' : 'register.switchText'
  const switchLinkKey = isLogin ? 'login.switchLink' : 'register.switchLink'

  return (
    <div className="fixed inset-0 flex flex-col md:flex-row bg-background">
      {/* Left column: auth form — scroll container */}
      <div className="md:w-1/2 h-[100dvh] overflow-y-auto scrollbar-none relative" data-lenis-prevent>
        {/* Back to home — glass pill */}
        <button
          onClick={onGoHome}
          className="animate-element sticky top-0 z-20 ml-8 mt-6 mb-0 group inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.06] bg-black/80 backdrop-blur-md text-sm text-zinc-500 hover:text-white hover:border-white/15 hover:bg-white/[0.07] transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span>{t('home')}</span>
        </button>

        <div className="px-8 py-6 flex justify-center">
        <div className="w-full max-w-md">
          <div className={`flex flex-col ${isLogin ? 'gap-6' : 'gap-4'}`}>
            <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-medium leading-tight font-title">
              {title ?? <span className="font-light text-white tracking-tighter">{t(titleKey)}</span>}
            </h1>
            <p className="animate-element animate-delay-200 text-zinc-400">
              {description ?? t(descriptionKey)}
            </p>

            {error && (
              <div role="alert" aria-live="polite" className="animate-element bg-red-500/10 text-red-400 px-4 py-3 rounded-2xl text-sm border border-red-500/20">
                {error}
              </div>
            )}

            <form className={isLogin ? 'space-y-5' : 'space-y-4'} onSubmit={onSubmit}>
              {/* Full Name — solo en register */}
              {!isLogin && (
                <div className="animate-element animate-delay-250">
                  <label htmlFor="full_name" className="text-sm font-medium text-zinc-400">{t('labels.fullName')}</label>
                  <GlassInputWrapper borderBeam>
                    <input
                      id="full_name"
                      name="full_name"
                      type="text"
                      placeholder={t('placeholders.fullName')}
                      required
                      disabled={loading}
                      autoComplete="name"
                      className="w-full bg-transparent text-sm text-white p-4 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60 placeholder:text-zinc-500 disabled:opacity-50"
                    />
                  </GlassInputWrapper>
                </div>
              )}

              <div className="animate-element animate-delay-300">
                <label htmlFor="email" className="text-sm font-medium text-zinc-400">{t('labels.email')}</label>
                <GlassInputWrapper borderBeam>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t('placeholders.email')}
                    required
                    disabled={loading}
                    autoComplete="email"
                    className="w-full bg-transparent text-sm text-white p-4 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60 placeholder:text-zinc-500 disabled:opacity-50"
                  />
                </GlassInputWrapper>
              </div>

              <div className="animate-element animate-delay-400">
                <label htmlFor="password" className="text-sm font-medium text-zinc-400">{t('labels.password')}</label>
                <GlassInputWrapper borderBeam>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t('placeholders.password')}
                      required
                      minLength={isLogin ? undefined : 6}
                      disabled={loading}
                      autoComplete={isLogin ? 'current-password' : 'new-password'}
                      className="w-full bg-transparent text-sm text-white p-4 pr-12 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60 placeholder:text-zinc-500 disabled:opacity-50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-3 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60 rounded-lg"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5 text-zinc-500 hover:text-white transition-colors" />
                      ) : (
                        <Eye className="w-5 h-5 text-zinc-500 hover:text-white transition-colors" />
                      )}
                    </button>
                  </div>
                </GlassInputWrapper>
              </div>

              {/* Checkboxes — solo en register */}
              {!isLogin && (
                <>
                  <input type="hidden" name="accept_terms" value={acceptTerms ? 'true' : 'false'} />
                  <input type="hidden" name="enable_notifications" value={enableNotifications ? 'true' : 'false'} />
                  <div className="animate-element animate-delay-450 space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <Checkbox
                        checked={acceptTerms}
                        onCheckedChange={(v) => setAcceptTerms(v === true)}
                        disabled={loading}
                        className="mt-0.5 border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <span className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-white group-hover:text-white/95">
                          {t('acceptTerms')}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {t('acceptTermsDescription')}
                        </span>
                      </span>
                    </label>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 transition-colors focus-within:border-white/20">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <Checkbox
                          checked={enableNotifications}
                          onCheckedChange={(v) => setEnableNotifications(v === true)}
                          disabled={loading}
                          className="mt-0.5 border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <span className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium text-white group-hover:text-white/95">
                            {t('enableNotifications')}
                          </span>
                          <span className="text-xs text-zinc-500">
                            {t('enableNotificationsDescription')}
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>
                </>
              )}

              {/* Remember me + Reset — solo en login */}
              {isLogin && (
                <div className="animate-element animate-delay-500 flex items-center justify-between text-sm">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" name="rememberMe" className="custom-checkbox" />
                    <span className="text-white/90">{t('rememberMe')}</span>
                  </label>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      onResetPassword?.()
                    }}
                    className="hover:underline text-brand-accent transition-colors"
                  >
                    {t('resetPassword')}
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (!isLogin && !acceptTerms)}
                className="animate-element animate-delay-600 w-full rounded-2xl bg-gradient-to-r from-brand-accent to-primary py-4 font-medium text-white shadow-lg shadow-brand-accent/20 hover:shadow-brand-accent/40 hover:brightness-110 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
              >
                {loading ? t(loadingKey) : t(submitKey)}
              </button>
            </form>

            <div className="animate-element animate-delay-700 relative flex items-center justify-center">
              <span className="w-full border-t border-white/10"></span>
              <span className="px-4 text-sm text-zinc-500 absolute bg-background">
                {t('orContinueWith')}
              </span>
            </div>

            <button
              onClick={onGoogleSignIn}
              disabled={loading}
              className="animate-element animate-delay-800 w-full flex items-center justify-center gap-3 border border-white/10 rounded-2xl py-4 text-white hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <GoogleIcon />
              {t('continueWithGoogle')}
            </button>

            <p className="animate-element animate-delay-900 text-center text-sm text-zinc-500">
              {t(switchTextKey)}{' '}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  onSwitchMode?.()
                }}
                className="text-brand-accent hover:underline transition-colors"
              >
                {t(switchLinkKey)}
              </a>
            </p>
          </div>
        </div>
        </div>
      </div>

      {/* Right column: brand background + logo */}
      <div className="hidden md:flex md:w-1/2 h-[100dvh] items-center justify-center p-4">
        <div className="animate-slide-right animate-delay-300 relative w-full h-full rounded-3xl overflow-hidden border border-white/[0.04]">
          {/* Background image */}
          <Image
            src="/assets/images/Fondo.png"
            alt=""
            fill
            className="object-cover select-none"
            aria-hidden="true"
            priority
          />
          {/* Centered logo: Velion-03 in white */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="/assets/logos/Velion-03.svg"
              alt="Velion"
              width={400}
              height={400}
              className="relative z-10 w-[55%] max-w-[400px] h-auto select-none"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
