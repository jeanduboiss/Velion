'use client'

import { useState, forwardRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Lock, AlertTriangle, KeyRound, Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { changePassword, deleteAccount } from '@/lib/actions/settings'

const passwordSchema = z.object({
  current_password: z.string().min(6),
  new_password: z.string().min(6),
  confirm_password: z.string().min(6),
}).refine((d) => d.new_password === d.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
})

type PasswordFormValues = z.infer<typeof passwordSchema>

const PasswordInput = forwardRef<HTMLInputElement, React.ComponentProps<typeof Input>>(
  function PasswordInput({ className, ...props }, ref) {
    const [show, setShow] = useState(false)
    return (
      <div className="relative">
        <Input
          ref={ref}
          type={show ? 'text' : 'password'}
          className={className}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/40 transition-colors"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    )
  }
)

export function SecurityTab({ locale }: { locale: string }) {
  const t = useTranslations('dashboard.settings.security')
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirmation, setConfirmation] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
  })

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    setSaving(true)
    try {
      const formData = new FormData()
      formData.set('current_password', data.current_password)
      formData.set('new_password', data.new_password)
      formData.set('confirm_password', data.confirm_password)
      const result = await changePassword(formData)
      if (result.success) {
        toast.success(t('changePassword.saved'))
        reset()
      } else if (result.error === 'wrong_password') {
        toast.error(t('changePassword.wrongPassword'))
      } else {
        toast.error(result.error || t('changePassword.error'))
      }
    } catch {
      toast.error(t('changePassword.error'))
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteAccount = async () => {
    setDeleting(true)
    try {
      const formData = new FormData()
      formData.set('confirmation', confirmation)
      const result = await deleteAccount(formData)
      if (!result.success) {
        toast.error(result.error)
        setDeleting(false)
      }
    } catch {
      router.push(`/${locale}`)
    }
  }

  const confirmWord = locale === 'es' ? 'ELIMINAR' : 'DELETE'
  const canDelete = confirmation === confirmWord

  const inputClass = 'bg-white/[0.03] border-white/[0.06] text-white placeholder:text-white/20 h-10 rounded-xl focus-visible:ring-[#ff7a2e]/30 focus-visible:border-[#ff7a2e]/40'

  return (
    <div className="space-y-6">
      {/* Change Password */}
      <form onSubmit={handleSubmit(onPasswordSubmit)}>
        <div className="bg-[#13151e] border border-white/[0.06] rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/[0.04]">
              <KeyRound className="h-4 w-4 text-white/40" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-white uppercase tracking-wider">{t('changePassword.title')}</h3>
              <p className="text-xs text-white/30 mt-0.5">{t('changePassword.description')}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-medium text-white/50">{t('changePassword.currentPassword')}</Label>
              <PasswordInput
                {...register('current_password')}
                className={`${inputClass} max-w-sm`}
              />
              {errors.current_password && (
                <p className="text-xs text-red-400">{t('changePassword.minLength')}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-white/50">{t('changePassword.newPassword')}</Label>
                <PasswordInput
                  {...register('new_password')}
                  className={inputClass}
                />
                {errors.new_password && (
                  <p className="text-xs text-red-400">{t('changePassword.minLength')}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-white/50">{t('changePassword.confirmPassword')}</Label>
                <PasswordInput
                  {...register('confirm_password')}
                  className={inputClass}
                />
                {errors.confirm_password && (
                  <p className="text-xs text-red-400">{t('changePassword.passwordMismatch')}</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              disabled={saving}
              className="accent-gradient hover:brightness-110 text-white h-9 px-5 rounded-xl text-sm font-medium shadow-[0_0_20px_rgba(255,122,46,0.15)]"
            >
              {saving ? t('changePassword.saving') : t('changePassword.save')}
            </Button>
          </div>
        </div>
      </form>

      {/* Danger Zone */}
      <div className="relative overflow-hidden bg-[#13151e] rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/[0.04] to-transparent pointer-events-none" />
        <div className="relative border border-red-500/10 rounded-2xl p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-red-500/10">
              <AlertTriangle className="h-4 w-4 text-red-400" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-red-400 uppercase tracking-wider">{t('deleteAccount.title')}</h3>
              <p className="text-xs text-white/30 mt-1 leading-relaxed max-w-md">
                {t('deleteAccount.description')}
              </p>
            </div>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="border-red-500/20 text-red-400/80 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/30 h-9 rounded-xl"
              >
                <Lock className="h-3.5 w-3.5 mr-1.5" />
                {t('deleteAccount.button')}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#16181f] border-white/[0.08] rounded-2xl">
              <DialogHeader>
                <div className="mx-auto mb-3 p-3 rounded-2xl bg-red-500/10 w-fit">
                  <AlertTriangle className="h-6 w-6 text-red-400" />
                </div>
                <DialogTitle className="text-white text-center">{t('deleteAccount.dialog.title')}</DialogTitle>
                <DialogDescription className="text-white/40 text-center">
                  {t('deleteAccount.dialog.description')}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 py-2">
                <Label className="text-xs font-medium text-white/50">{t('deleteAccount.dialog.confirmLabel')}</Label>
                <Input
                  value={confirmation}
                  onChange={(e) => setConfirmation(e.target.value)}
                  placeholder={t('deleteAccount.dialog.confirmPlaceholder')}
                  className="bg-white/[0.03] border-white/[0.06] text-white rounded-xl h-10 focus-visible:ring-red-500/30 focus-visible:border-red-500/40"
                />
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button
                  variant="outline"
                  onClick={() => { setDialogOpen(false); setConfirmation('') }}
                  className="border-white/[0.08] text-white/60 hover:text-white rounded-xl h-9"
                >
                  {t('deleteAccount.dialog.cancel')}
                </Button>
                <Button
                  variant="destructive"
                  disabled={!canDelete || deleting}
                  onClick={handleDeleteAccount}
                  className="rounded-xl h-9"
                >
                  {deleting ? t('deleteAccount.dialog.deleting') : t('deleteAccount.dialog.confirm')}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  )
}
