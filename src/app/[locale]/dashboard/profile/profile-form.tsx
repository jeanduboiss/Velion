"use client"

import { useFormState } from "react-dom"
import { updateProfileWithState } from "@/lib/actions/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTranslations, useLocale } from "next-intl"

type Profile = {
  email: string | null
  full_name: string | null
  bio: string | null
  website: string | null
  created_at: string
  updated_at: string
}

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction] = useFormState(updateProfileWithState, {})
  const t = useTranslations("profile")
  const locale = useLocale()

  return (
    <div className="border rounded-lg p-6">
      <form action={formAction} className="space-y-6">
        {state?.error && (
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md text-sm">
            {state.error}
          </div>
        )}
        {state?.success && (
          <div className="bg-green-50 text-green-800 px-4 py-3 rounded-md text-sm">
            {t("form.success")}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            {t("form.email")}
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={profile.email || ""}
            disabled
            className="bg-muted"
          />
          <p className="text-xs text-muted-foreground">
            {t("form.emailHint")}
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="full_name" className="text-sm font-medium">
            {t("form.fullName")}
          </label>
          <Input
            id="full_name"
            name="full_name"
            type="text"
            defaultValue={profile.full_name || ""}
            placeholder={t("form.fullNamePlaceholder")}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="bio" className="text-sm font-medium">
            {t("form.bio")}
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            defaultValue={profile.bio || ""}
            placeholder={t("form.bioPlaceholder")}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="website" className="text-sm font-medium">
            {t("form.website")}
          </label>
          <Input
            id="website"
            name="website"
            type="url"
            defaultValue={profile.website || ""}
            placeholder={t("form.websitePlaceholder")}
          />
        </div>

        <Button type="submit" className="w-full">
          {t("form.save")}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t">
        <p className="text-sm text-muted-foreground mb-2">
          {t("form.createdAt")}
          {new Date(profile.created_at).toLocaleDateString(locale === "es" ? "es-ES" : "en-US")}
        </p>
        <p className="text-sm text-muted-foreground">
          {t("form.updatedAt")}
          {new Date(profile.updated_at).toLocaleDateString(locale === "es" ? "es-ES" : "en-US")}
        </p>
      </div>
    </div>
  )
}
