"use client"

import Image from "next/image"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import {
  LayoutDashboard,
  Layers,
  Heart,
  FileText,
  Users,
  Settings,
  BarChart3,
  Package,
  FolderKanban,
  Home,
  ScrollText,
  TicketCheck,
  Milestone,
  BookOpen,
  Activity,
  Receipt,
  Mail,
  ChevronRight,
} from "lucide-react"
import type { ProfileWithRole } from "@/lib/auth/types"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { NavUser } from "./nav-user"

/* ─── Types ─── */

interface NavItem {
  titleKey: string
  icon: React.ElementType
  href: string
}

interface DashboardSidebarProps {
  profile: ProfileWithRole
}

/* ─── Shared item class ─── */

const ITEM_CLASS =
  "h-auto py-2 px-3 text-[13px] gap-2.5 text-white/60 hover:text-white hover:bg-white/[0.04] data-[active=true]:text-white [&>svg]:size-4"

/* ─── Component ─── */

export function DashboardSidebar({ profile }: DashboardSidebarProps) {
  const t = useTranslations("dashboard.sidebar")
  const params = useParams()
  const pathname = usePathname()
  const locale = params.locale as string
  const basePath = `/${locale}/dashboard`

  const isActive = (href: string): boolean => {
    if (href === basePath) {
      return pathname === basePath || pathname === `${basePath}/`
    }
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const adminIsActive = pathname.includes("/admin/")

  const principalItems: NavItem[] = [
    { titleKey: "overview", icon: LayoutDashboard, href: basePath },
    { titleKey: "demos", icon: Layers, href: `${basePath}/demos` },
    { titleKey: "myDemos", icon: Heart, href: `${basePath}/my-demos` },
  ]

  const clientItems: NavItem[] = [
    { titleKey: "changelog", icon: FileText, href: `${basePath}/changelog` },
    { titleKey: "tickets", icon: TicketCheck, href: `${basePath}/tickets` },
    { titleKey: "roadmap", icon: Milestone, href: `${basePath}/roadmap` },
    { titleKey: "docs", icon: BookOpen, href: `${basePath}/docs` },
    { titleKey: "metrics", icon: Activity, href: `${basePath}/metrics` },
    { titleKey: "invoices", icon: Receipt, href: `${basePath}/invoices` },
  ]

  const adminItems: NavItem[] = [
    { titleKey: "users", icon: Users, href: `${basePath}/admin/users` },
    { titleKey: "config", icon: Settings, href: `${basePath}/admin/config` },
    { titleKey: "stats", icon: BarChart3, href: `${basePath}/admin/stats` },
    { titleKey: "manageDemos", icon: Package, href: `${basePath}/admin/demos` },
    { titleKey: "projects", icon: FolderKanban, href: `${basePath}/admin/projects` },
    { titleKey: "adminTickets", icon: TicketCheck, href: `${basePath}/admin/tickets` },
    { titleKey: "adminRoadmap", icon: Milestone, href: `${basePath}/admin/roadmap` },
    { titleKey: "adminDocs", icon: BookOpen, href: `${basePath}/admin/docs` },
    { titleKey: "adminInvoices", icon: Receipt, href: `${basePath}/admin/invoices` },
    { titleKey: "email", icon: Mail, href: `${basePath}/admin/email` },
    { titleKey: "auditLog", icon: ScrollText, href: `${basePath}/admin/audit` },
  ]

  const showClientSection = profile.is_client || profile.role === "admin"
  const showAdminSection = profile.role === "admin"

  const renderItems = (items: NavItem[]) =>
    items.map((item) => (
      <SidebarMenuItem key={item.titleKey}>
        <SidebarMenuButton
          asChild
          isActive={isActive(item.href)}
          tooltip={t(item.titleKey as Parameters<typeof t>[0])}
          className={ITEM_CLASS}
        >
          <Link href={item.href}>
            <item.icon />
            <span>{t(item.titleKey as Parameters<typeof t>[0])}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ))

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      {/* Logo */}
      <SidebarHeader className="px-4 pt-4 pb-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="h-auto py-2">
              <Link href={`/${locale}`}>
                <div className="flex aspect-square size-8 items-center justify-center">
                  <Image
                    src="/assets/logos/Velion-03.svg"
                    alt="Velion"
                    width={32}
                    height={32}
                    className="size-8"
                  />
                </div>
                <div className="grid flex-1 text-left leading-tight">
                  <span className="truncate font-title text-sm font-bold tracking-tight text-white">
                    Velion
                  </span>
                  <span className="truncate text-[10px] text-white/30">
                    Studio
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="overflow-y-auto scrollbar-none px-2">
        {/* Principal */}
        <SidebarGroup className="py-2">
          <SidebarGroupLabel className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/30">
            {t("principal")}
          </SidebarGroupLabel>
          <SidebarMenu className="gap-px">
            {renderItems(principalItems)}
          </SidebarMenu>
        </SidebarGroup>

        {/* Client */}
        {showClientSection && (
          <SidebarGroup className="py-2 border-t border-white/[0.06]">
            <SidebarGroupLabel className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/30">
              {t("client")}
            </SidebarGroupLabel>
            <SidebarMenu className="gap-px">
              {renderItems(clientItems)}
            </SidebarMenu>
          </SidebarGroup>
        )}

        {/* Admin */}
        {showAdminSection && (
          <SidebarGroup className="py-2 border-t border-white/[0.06]">
            <SidebarGroupLabel className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/30">
              {t("admin")}
            </SidebarGroupLabel>
            <SidebarMenu className="gap-px">
              {renderItems(adminItems)}
            </SidebarMenu>
          </SidebarGroup>
        )}

        {/* Back to site — standalone */}
        <SidebarGroup className="py-2 border-t border-white/[0.06]">
          <SidebarMenu className="gap-px">
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip={t("backToSite")}
                className={ITEM_CLASS}
              >
                <Link href={`/${locale}`}>
                  <Home />
                  <span>{t("backToSite")}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* User footer */}
      <SidebarFooter className="border-t border-white/[0.06] px-3 py-3">
        <NavUser profile={profile} />
      </SidebarFooter>
    </Sidebar>
  )
}
