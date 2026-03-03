"use server"

import { prisma } from "@/lib/prisma/client"
import { getCurrentUserProfile } from "@/lib/auth/permissions"

export async function completeOnboarding() {
  const profile = await getCurrentUserProfile()
  if (!profile) throw new Error("Unauthorized")

  await prisma.profile.update({
    where: { id: profile.id },
    data: { onboarding_completed: true },
  })
}

export async function resetOnboarding() {
  const profile = await getCurrentUserProfile()
  if (!profile) throw new Error("Unauthorized")

  await prisma.profile.update({
    where: { id: profile.id },
    data: { onboarding_completed: false },
  })
}
