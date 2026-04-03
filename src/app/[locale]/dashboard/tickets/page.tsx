import { redirect } from "next/navigation"

import { getCurrentUserProfile } from "@/lib/auth/permissions"
import {
  getClientProjectsForTickets,
  getProjectTickets,
  getAllTickets,
  getAdminUsers,
  type TicketFilters,
  type TicketSort,
  type TicketPage,
} from "@/lib/actions/tickets"
import { TicketsClient } from "./tickets-client"

interface SearchParams {
  page?:       string
  pageSize?:   string
  sort?:       string
  dir?:        string
  status?:     string
  priority?:   string
  category?:   string
  type?:       string
  assigneeId?: string
  search?:     string
  dateFrom?:   string
  dateTo?:     string
}

export default async function TicketsPage({
  params,
  searchParams,
}: {
  params:       Promise<{ locale: string }>
  searchParams: Promise<SearchParams>
}) {
  const [{ locale }, sp] = await Promise.all([params, searchParams])

  const profile = await getCurrentUserProfile()
  if (!profile || (!profile.is_client && profile.role !== "admin")) {
    redirect(`/${locale}/dashboard`)
  }

  const isAdmin = profile.role === "admin"

  // Parse pagination
  const pagination: TicketPage = {
    page:     Math.max(1, parseInt(sp.page ?? "1", 10)),
    pageSize: [10, 25, 50].includes(Number(sp.pageSize)) ? Number(sp.pageSize) : 25,
  }

  // Parse sort
  const validSortFields = ["created_at", "title", "priority", "status"] as const
  type SortField = (typeof validSortFields)[number]
  const sortField = (validSortFields as readonly string[]).includes(sp.sort ?? "")
    ? (sp.sort as SortField)
    : "created_at"
  const sort: TicketSort = {
    field: sortField,
    dir:   sp.dir === "asc" ? "asc" : "desc",
  }

  // Parse filters
  const filters: TicketFilters = {}
  if (sp.status)     filters.status     = sp.status
  if (sp.priority)   filters.priority   = sp.priority
  if (sp.category)   filters.category   = sp.category
  if (sp.type)       filters.type       = sp.type
  if (sp.assigneeId) filters.assigneeId = sp.assigneeId
  if (sp.search)     filters.search     = sp.search
  if (sp.dateFrom)   filters.dateFrom   = sp.dateFrom
  if (sp.dateTo)     filters.dateTo     = sp.dateTo

  // Fetch data
  const [projects, assignableUsers, ticketResult] = await Promise.all([
    getClientProjectsForTickets(),
    isAdmin ? getAdminUsers() : Promise.resolve([]),
    isAdmin
      ? getAllTickets(filters, sort, pagination)
      : (async () => {
          const ps = await getClientProjectsForTickets()
          if (ps.length === 0) return { items: [], total: 0, page: 1, pageSize: 25, totalPages: 0 }
          // For clients, merge tickets from all their projects
          const allResults = await Promise.all(
            ps.map((p) => getProjectTickets(p.id, filters, sort, pagination))
          )
          const items = allResults.flatMap((r) => r.items)
          const total = allResults.reduce((acc, r) => acc + r.total, 0)
          return { items, total, page: pagination.page, pageSize: pagination.pageSize, totalPages: Math.ceil(total / pagination.pageSize) }
        })(),
  ])

  return (
    <TicketsClient
      tickets={JSON.parse(JSON.stringify(ticketResult.items))}
      total={ticketResult.total}
      page={ticketResult.page}
      pageSize={ticketResult.pageSize}
      totalPages={ticketResult.totalPages}
      projects={JSON.parse(JSON.stringify(projects))}
      assignableUsers={JSON.parse(JSON.stringify(assignableUsers))}
      locale={locale}
      isAdmin={isAdmin}
      currentUserId={profile.id}
    />
  )
}
