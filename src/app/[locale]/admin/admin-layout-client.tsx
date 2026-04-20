"use client"

import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar-aceternity"
import { LayoutDashboard, Users, Settings, LogOut, Home } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import Image from "next/image"

type SignOutAction = (localeOrFormData?: string | FormData) => Promise<void>

export function AdminLayoutClient({
  signOut,
  children,
}: {
  signOut: SignOutAction
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const params = useParams()
  const locale = (params?.locale as string) || "es"
  const t = useTranslations("admin")

  const links = [
    {
      label: t("sidebar.dashboard"),
      href: `/${locale}/admin`,
      icon: (
        <LayoutDashboard className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: t("sidebar.users"),
      href: `/${locale}/admin/users`,
      icon: (
        <Users className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: t("sidebar.settings"),
      href: `/${locale}/admin/settings`,
      icon: (
        <Settings className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: t("sidebar.backToSite"),
      href: `/${locale}`,
      icon: (
        <Home className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
  ]

  return (
    <div className="flex flex-col md:flex-row bg-gray-100 dark:bg-neutral-900 w-full flex-1 min-h-screen overflow-hidden">
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            {open ? <Logo /> : <LogoIcon />}
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
            </div>
          </div>
          <div>
            <form action={signOut}>
              <input type="hidden" name="locale" value={locale} />
              <button
                type="submit"
                className="flex items-center justify-start gap-2 group/sidebar py-2 w-full text-left"
              >
                <LogOut className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
                <motion.span
                  animate={{
                    display: open ? "inline-block" : "none",
                    opacity: open ? 1 : 0,
                  }}
                  className="text-neutral-700 dark:text-neutral-200 text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block !p-0 !m-0"
                >
                  {t("sidebar.signOut")}
                </motion.span>
              </button>
            </form>
          </div>
        </SidebarBody>
      </Sidebar>
      <div className="flex flex-1 overflow-auto">
        <div className="p-4 md:p-8 w-full bg-white dark:bg-neutral-900">
          {children}
        </div>
      </div>
    </div>
  )
}

const Logo = () => {
  return (
    <Link
      href="/admin"
      className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="relative h-8 w-24 flex-shrink-0">
        <Image
          src="/assets/logos/Velion-03.svg"
          alt="Velion Logo"
          fill
          className="object-contain brightness-0 dark:invert"
        />
      </div>
    </Link>
  )
}

const LogoIcon = () => {
  return (
    <Link
      href="/admin"
      className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="relative h-8 w-8 flex-shrink-0">
        <Image
          src="/assets/logos/Velion-03.svg"
          alt="Velion"
          fill
          className="object-contain brightness-0 dark:invert"
        />
      </div>
    </Link>
  )
}
