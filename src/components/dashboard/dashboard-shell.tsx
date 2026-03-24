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
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 overflow-auto scrollbar-none p-6 md:p-8 lg:p-10 bg-[#0c0c0e]">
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
