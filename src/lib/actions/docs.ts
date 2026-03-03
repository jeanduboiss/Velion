"use server"

import { prisma } from "@/lib/prisma/client"
import { getCurrentUserProfile, requireAdmin } from "@/lib/auth/permissions"
import { logAudit } from "@/lib/audit"

// ─── Client: get docs for a project (must be client of that project or admin) ───

export async function getProjectDocs(projectId: string) {
  const profile = await getCurrentUserProfile()
  if (!profile) throw new Error("Unauthorized")

  if (profile.role !== "admin") {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error("Forbidden")
  }

  return prisma.projectDocument.findMany({
    where: { project_id: projectId, is_published: profile.role === "admin" ? undefined : true },
    orderBy: [{ sort_order: "asc" }, { created_at: "asc" }],
  })
}

export async function getDoc(projectId: string, slug: string) {
  const profile = await getCurrentUserProfile()
  if (!profile) throw new Error("Unauthorized")

  if (profile.role !== "admin") {
    const project = await prisma.clientProject.findFirst({
      where: { id: projectId, client_id: profile.id },
    })
    if (!project) throw new Error("Forbidden")
  }

  return prisma.projectDocument.findFirst({
    where: {
      project_id: projectId,
      slug,
      ...(profile.role !== "admin" ? { is_published: true } : {}),
    },
  })
}

// ─── Admin: full CRUD ───

export async function getAdminProjectDocs(projectId: string) {
  await requireAdmin()
  return prisma.projectDocument.findMany({
    where: { project_id: projectId },
    orderBy: [{ sort_order: "asc" }, { created_at: "asc" }],
  })
}

export async function createDoc(data: {
  project_id: string
  parent_id?: string | null
  title: string
  slug: string
  content?: string
  is_published?: boolean
}) {
  const admin = await requireAdmin()

  const maxOrder = await prisma.projectDocument.aggregate({
    where: { project_id: data.project_id, parent_id: data.parent_id ?? null },
    _max: { sort_order: true },
  })

  const doc = await prisma.projectDocument.create({
    data: {
      project_id: data.project_id,
      parent_id: data.parent_id ?? null,
      title: data.title,
      slug: data.slug,
      content: data.content ?? "",
      is_published: data.is_published ?? true,
      sort_order: (maxOrder._max.sort_order ?? 0) + 1,
    },
  })

  await logAudit({
    userId: admin.id,
    action: "create",
    entityType: "document",
    entityId: doc.id,
    metadata: { title: data.title, slug: data.slug },
  })

  return doc
}

export async function updateDoc(
  id: string,
  data: {
    title?: string
    slug?: string
    content?: string
    is_published?: boolean
    parent_id?: string | null
  }
) {
  const admin = await requireAdmin()

  const doc = await prisma.projectDocument.update({
    where: { id },
    data: {
      ...(data.title !== undefined ? { title: data.title } : {}),
      ...(data.slug !== undefined ? { slug: data.slug } : {}),
      ...(data.content !== undefined ? { content: data.content } : {}),
      ...(data.is_published !== undefined ? { is_published: data.is_published } : {}),
      ...(data.parent_id !== undefined ? { parent_id: data.parent_id } : {}),
    },
  })

  await logAudit({
    userId: admin.id,
    action: "update",
    entityType: "document",
    entityId: doc.id,
    metadata: { title: doc.title },
  })

  return doc
}

export async function deleteDoc(id: string) {
  const admin = await requireAdmin()

  const doc = await prisma.projectDocument.delete({ where: { id } })

  await logAudit({
    userId: admin.id,
    action: "delete",
    entityType: "document",
    entityId: id,
    metadata: { title: doc.title },
  })
}

export async function reorderDocs(items: { id: string; sort_order: number }[]) {
  await requireAdmin()

  await prisma.$transaction(
    items.map((item) =>
      prisma.projectDocument.update({
        where: { id: item.id },
        data: { sort_order: item.sort_order },
      })
    )
  )
}
