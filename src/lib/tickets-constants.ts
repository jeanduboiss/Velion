export const TICKET_STATUSES   = ['open', 'in_progress', 'in_review', 'closed'] as const
export const TICKET_PRIORITIES = ['urgent', 'high', 'medium', 'low'] as const
export const TICKET_CATEGORIES = ['product', 'system', 'emails', 'planner', 'integrations', 'files'] as const
export const TICKET_TYPES      = ['bug', 'feature', 'improvement', 'task', 'question'] as const

export type TicketStatus   = (typeof TICKET_STATUSES)[number]
export type TicketPriority = (typeof TICKET_PRIORITIES)[number]
export type TicketCategory = (typeof TICKET_CATEGORIES)[number]
export type TicketType     = (typeof TICKET_TYPES)[number]
