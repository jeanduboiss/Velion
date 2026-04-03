"use client"

import React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { LogOut } from "lucide-react"
import { AdminViewButton } from "./admin/admin-view-button"
import { signOut } from "@/lib/actions/auth"
import { useBreadcrumbs } from "@/hooks/use-breadcrumbs"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface DashboardHeaderProps {
  isAdmin?: boolean
}

export function DashboardHeader({ isAdmin: isAdminUser }: DashboardHeaderProps) {
  const t = useTranslations("dashboard.header")
  const params = useParams()
  const locale = params.locale as string
  const breadcrumbs = useBreadcrumbs()

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-white/[0.06] px-4 bg-[#171717]">
      <SidebarTrigger className="-ml-1 text-white/60 hover:text-white hover:bg-white/[0.06]" />
      <Separator orientation="vertical" className="mr-2 h-4 bg-white/[0.06]" />

      {/* Breadcrumbs */}
      <Breadcrumb className="overflow-hidden">
        <BreadcrumbList className="flex-nowrap overflow-hidden">
          {breadcrumbs.map((segment, index) => (
            <React.Fragment key={segment.href}>
              {index > 0 && <BreadcrumbSeparator className="text-white/20" />}
              <BreadcrumbItem>
                {segment.isCurrentPage ? (
                  <BreadcrumbPage className="text-white/90 truncate max-w-[120px] sm:max-w-[200px]">
                    {segment.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link
                      href={segment.href}
                      className="text-white/40 transition-colors hover:text-white/70"
                    >
                      {segment.label}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Right side: admin + sign out */}
      <div className="ml-auto flex items-center gap-2">
        {isAdminUser && <AdminViewButton />}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <form action={signOut}>
                <input type="hidden" name="locale" value={locale} />
                <button
                  type="submit"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/70"
                >
                  <LogOut className="size-4" />
                  <span className="sr-only">{t("signOut")}</span>
                </button>
              </form>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>{t("signOut")}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </header>
  )
}
