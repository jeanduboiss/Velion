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
  UserCircle,
  SlidersHorizontal,
  Home,
  ScrollText,
  TicketCheck,
  Milestone,
  BookOpen,
  Activity,
  Receipt,
  Mail,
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
import { NavUser } from "./nav-user"

interface NavItem {
  titleKey: string
  icon: React.ElementType
  href: string
}

interface DashboardSidebarProps {
  profile: ProfileWithRole
}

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

  const accountItems: NavItem[] = [
    { titleKey: "settings", icon: SlidersHorizontal, href: `${basePath}/settings` },
  ]

  const showClientSection = profile.is_client || profile.role === "admin"
  const showAdminSection = profile.role === "admin"

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      {/* Logo */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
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
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-title font-bold tracking-tight">
                    Velion
                  </span>
                  <span className="truncate text-xs text-sidebar-foreground/60">
                    Studio
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* Principal */}
        <SidebarGroup>
          <SidebarGroupLabel>{t("principal")}</SidebarGroupLabel>
          <SidebarMenu>
            {principalItems.map((item) => (
              <SidebarMenuItem key={item.titleKey}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.href)}
                  tooltip={t(item.titleKey as Parameters<typeof t>[0])}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{t(item.titleKey as Parameters<typeof t>[0])}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* Client */}
        {showClientSection && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("client")}</SidebarGroupLabel>
            <SidebarMenu>
              {clientItems.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={t(item.titleKey as Parameters<typeof t>[0])}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{t(item.titleKey as Parameters<typeof t>[0])}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}

        {/* Admin */}
        {showAdminSection && (
          <SidebarGroup>
            <SidebarGroupLabel>{t("admin")}</SidebarGroupLabel>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={t(item.titleKey as Parameters<typeof t>[0])}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{t(item.titleKey as Parameters<typeof t>[0])}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}

        {/* Account */}
        <SidebarGroup>
          <SidebarGroupLabel>{t("account")}</SidebarGroupLabel>
          <SidebarMenu>
            {accountItems.map((item) => (
              <SidebarMenuItem key={item.titleKey}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.href)}
                  tooltip={t(item.titleKey as Parameters<typeof t>[0])}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{t(item.titleKey as Parameters<typeof t>[0])}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            {/* Back to site */}
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip={t("backToSite")}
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
      <SidebarFooter>
        <NavUser profile={profile} />
      </SidebarFooter>

    </Sidebar>
  )
}
