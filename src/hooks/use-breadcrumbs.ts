"use client"

import { usePathname, useParams } from "next/navigation"
import { useTranslations } from "next-intl"

export interface BreadcrumbSegment {
  label: string
  href: string
  isCurrentPage: boolean
}

export function useBreadcrumbs(): BreadcrumbSegment[] {
  const pathname = usePathname()
  const params = useParams()
  const t = useTranslations("dashboard.breadcrumbs")
  const locale = params.locale as string

  const prefix = `/${locale}/dashboard`

  // Strip the locale + dashboard prefix from the pathname
  const relativePath = pathname.replace(prefix, "")
  const segments = relativePath.split("/").filter(Boolean)

  // Build breadcrumb chain: always start with "Dashboard"
  const breadcrumbs: BreadcrumbSegment[] = [
    {
      label: t("dashboard"),
      href: prefix,
      isCurrentPage: segments.length === 0,
    },
  ]

  let currentPath = prefix

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    currentPath += `/${segment}`

    // Skip translation for dynamic segments (UUIDs, hex IDs)
    let label: string
    const isDynamic = /^[0-9a-f]{8}-|^[0-9a-f]{12,}$/i.test(segment)
    if (isDynamic) {
      label = segment.slice(0, 8) + '...'
    } else {
      try {
        label = t(segment as Parameters<typeof t>[0])
      } catch {
        label = segment.charAt(0).toUpperCase() + segment.slice(1)
      }
    }

    breadcrumbs.push({
      label,
      href: currentPath,
      isCurrentPage: i === segments.length - 1,
    })
  }

  return breadcrumbs
}
