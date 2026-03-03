import { redirect } from "next/navigation"

import { requireAdmin } from "@/lib/auth/permissions"
import { getTemplates } from "@/lib/actions/email"
import { TemplatesClient } from "./templates-client"

export default async function TemplatesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  try {
    await requireAdmin()
  } catch {
    redirect(`/${locale}/dashboard`)
  }

  const templates = await getTemplates()

  return (
    <TemplatesClient
      templates={JSON.parse(JSON.stringify(templates))}
      locale={locale}
    />
  )
}
