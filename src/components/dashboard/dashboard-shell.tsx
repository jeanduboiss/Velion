"use client"

import type { ProfileWithRole } from "@/lib/auth/types"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./dashboard-sidebar"
import { DashboardHeader } from "./dashboard-header"
import { OnboardingDialog } from "./onboarding/onboarding-dialog"
import { PageTransition } from "@/components/motion/page-transition"

interface DashboardShellProps {
  profile: ProfileWithRole
  children: React.ReactNode
}

export function DashboardShell({ profile, children }: DashboardShellProps) {
  return (
    <SidebarProvider className="font-poppins">
      <DashboardSidebar profile={profile} />
      <SidebarInset className="min-w-0 h-svh overflow-hidden">
        <DashboardHeader isAdmin={profile.role === "admin"} />
        <main className="flex-1 overflow-auto scrollbar-none p-4 md:p-5 lg:p-6 bg-[#171717] min-h-0">
          <PageTransition>{children}</PageTransition>
        </main>
      </SidebarInset>
      <OnboardingDialog
        open={!profile.onboarding_completed}
        fullName={profile.full_name}
        isAdmin={profile.role === "admin"}
        isClient={profile.is_client || profile.role === "admin"}
      />
    </SidebarProvider>
  )
}
