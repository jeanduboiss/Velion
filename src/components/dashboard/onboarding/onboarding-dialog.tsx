"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import {
  LayoutDashboard,
  TicketCheck,
  FileText,
  Milestone,
  BookOpen,
  Settings,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { completeOnboarding } from "@/lib/actions/onboarding"

const TOTAL_STEPS = 3

interface OnboardingDialogProps {
  open: boolean
  fullName: string | null
  isAdmin: boolean
  isClient: boolean
}

export function OnboardingDialog({
  open,
  fullName,
  isAdmin,
  isClient,
}: OnboardingDialogProps) {
  const t = useTranslations("dashboard.onboarding")
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [isPending, startTransition] = useTransition()

  function next() {
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1)
    } else {
      startTransition(async () => {
        await completeOnboarding()
        router.refresh()
      })
    }
  }

  function skip() {
    startTransition(async () => {
      await completeOnboarding()
      router.refresh()
    })
  }

  const clientFeatures = [
    { icon: FileText, label: t("featureChangelog") },
    { icon: TicketCheck, label: t("featureTickets") },
    { icon: Milestone, label: t("featureRoadmap") },
    { icon: BookOpen, label: t("featureDocs") },
  ]

  const adminFeatures = [
    { icon: LayoutDashboard, label: t("featureManageUsers") },
    { icon: Settings, label: t("featureConfig") },
    { icon: Sparkles, label: t("featureStats") },
  ]

  return (
    <Dialog open={open}>
      <DialogContent
        className="bg-[#16181f] border-white/[0.06] max-w-lg [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogTitle className="sr-only">{t("title")}</DialogTitle>

        {/* Progress */}
        <div className="flex gap-1.5 mb-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "accent-gradient" : "bg-white/[0.06]"
              }`}
            />
          ))}
        </div>

        {/* Step 0: Welcome */}
        {step === 0 && (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#ff7a2e]/10 flex items-center justify-center mx-auto">
              <Sparkles className="h-8 w-8 accent-gradient-text" />
            </div>
            <h2 className="text-xl font-title font-bold text-white">
              {t("welcomeTitle", { name: fullName || "" })}
            </h2>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mx-auto">
              {t("welcomeDescription")}
            </p>
          </div>
        )}

        {/* Step 1: Features tour */}
        {step === 1 && (
          <div className="py-4 space-y-4">
            <h2 className="text-lg font-title font-bold text-white text-center">
              {t("tourTitle")}
            </h2>

            {(isClient || isAdmin) && (
              <div className="space-y-2">
                <p className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">
                  {t("clientTools")}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {clientFeatures.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3"
                    >
                      <f.icon className="h-4 w-4 accent-gradient-text shrink-0" />
                      <span className="text-sm text-white/70">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isAdmin && (
              <div className="space-y-2">
                <p className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">
                  {t("adminTools")}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {adminFeatures.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3"
                    >
                      <f.icon className="h-4 w-4 accent-gradient-text shrink-0" />
                      <span className="text-sm text-white/70">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Ready */}
        {step === 2 && (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto">
              <Check className="h-8 w-8 text-emerald-400" />
            </div>
            <h2 className="text-xl font-title font-bold text-white">
              {t("readyTitle")}
            </h2>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mx-auto">
              {t("readyDescription")}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={skip}
            disabled={isPending}
            className="text-xs text-white/30 hover:text-white/50 transition-colors"
          >
            {t("skip")}
          </button>
          <Button
            onClick={next}
            disabled={isPending}
            className="accent-gradient hover:brightness-110"
          >
            {step < TOTAL_STEPS - 1 ? (
              <>
                {t("next")}
                <ArrowRight className="h-4 w-4 ml-1" />
              </>
            ) : isPending ? (
              t("finishing")
            ) : (
              t("getStarted")
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
