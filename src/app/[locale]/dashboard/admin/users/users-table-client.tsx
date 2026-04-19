'use client'

import { startTransition, useState, useMemo, useCallback, memo } from 'react'
import { useTranslations } from 'next-intl'
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, Copy, ShieldCheck, ShieldOff } from 'lucide-react'
import Image from 'next/image'
import type { ProfileWithRole } from '@/lib/auth/types'
import type { UserRole } from '@/lib/auth/types'
import { updateUserRole, toggleClientStatus } from '@/lib/actions/admin'

const PAGE_SIZE = 10

function getInitials(name: string | null) {
  if (!name) return '?'
  return name.split(' ').map(p => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
}

function fmtDate(val: string | null | undefined) {
  if (!val) return null
  try {
    return new Intl.DateTimeFormat('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(val))
  } catch { return val }
}

type SortField = 'full_name' | 'email' | 'created_at'

/* ─── Memoized row ─── */
const UserRow = memo(function UserRow({
  user,
  isPending,
  onToggleClient,
  onToggleRole,
  noName,
  never,
  copyId,
  makeAdmin,
  makeUser,
}: {
  user: ProfileWithRole
  isPending: boolean
  onToggleClient: (id: string, checked: boolean) => void
  onToggleRole: (id: string, role: string) => void
  noName: string
  never: string
  copyId: string
  makeAdmin: string
  makeUser: string
}) {
  return (
    <tr className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
      {/* User */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {user.avatar_url ? (
            <div className="relative h-8 w-8 rounded-full overflow-hidden shrink-0 bg-white/5">
              <Image 
                src={user.avatar_url} 
                alt={user.full_name || "Avatar"} 
                fill 
                className="object-cover" 
              />
            </div>
          ) : (
            <div className="h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-xs font-semibold text-white/60 shrink-0">
              {getInitials(user.full_name)}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.full_name || noName}</p>
            <p className="text-[11px] text-white/30 font-mono">{user.id.slice(0, 8)}…</p>
          </div>
        </div>
      </td>

      {/* Email */}
      <td className="hidden sm:table-cell px-4 py-3 text-sm text-white/60 truncate max-w-[200px]">{user.email ?? '—'}</td>

      {/* Role badge */}
      <td className="px-4 py-3">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${
          user.role === 'admin'
            ? 'bg-[#ff7a2e]/15 text-[#ff7a2e] border-[#ff7a2e]/20'
            : 'bg-white/[0.06] text-white/50 border-white/[0.05]'
        }`}>
          {user.role === 'admin' ? 'Admin' : 'User'}
        </span>
      </td>

      {/* Client toggle */}
      <td className="px-4 py-3">
        <button
          type="button"
          onClick={() => onToggleClient(user.id, !user.is_client)}
          disabled={isPending}
          className={`relative w-10 h-5 rounded-full disabled:opacity-50 ${
            user.is_client ? 'bg-[#ff7a2e]' : 'bg-white/[0.10]'
          }`}
          aria-label="toggle client"
        >
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm ${
            user.is_client ? 'left-[22px]' : 'left-[2px]'
          }`} />
        </button>
      </td>

      {/* Registered */}
      <td className="hidden md:table-cell px-4 py-3 text-sm text-white/50">{fmtDate(user.created_at) ?? '—'}</td>

      {/* Last access */}
      <td className="hidden lg:table-cell px-4 py-3 text-sm text-white/50">{fmtDate(user.last_sign_in_at) ?? never}</td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(user.id)}
            title={copyId}
            className="h-7 w-7 flex items-center justify-center rounded-md text-white/30 hover:text-white hover:bg-white/[0.06]"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleRole(user.id, user.role)}
            disabled={isPending}
            title={user.role === 'admin' ? makeUser : makeAdmin}
            className="h-7 w-7 flex items-center justify-center rounded-md text-white/30 hover:text-white hover:bg-white/[0.06] disabled:opacity-40"
          >
            {user.role === 'admin'
              ? <ShieldOff className="h-3.5 w-3.5" />
              : <ShieldCheck className="h-3.5 w-3.5" />
            }
          </button>
        </div>
      </td>
    </tr>
  )
})

export function UsersTableClient({ users }: { users: ProfileWithRole[] }) {
  const t = useTranslations('admin.users')

  const [localUsers, setLocalUsers] = useState<ProfileWithRole[]>(users)
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<SortField>('created_at')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [page, setPage] = useState(0)
  const [pending, setPending] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    if (!q) return localUsers
    return localUsers.filter(u =>
      (u.full_name ?? '').toLowerCase().includes(q) || (u.email ?? '').toLowerCase().includes(q)
    )
  }, [localUsers, search])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = (a[sortField] ?? '') as string
      const bv = (b[sortField] ?? '') as string
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
    })
  }, [filtered, sortField, sortDir])

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const pageUsers = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  const handleSort = useCallback((field: SortField) => {
    if (field === sortField) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('asc') }
    setPage(0)
  }, [sortField])

  const handleToggleClient = useCallback((userId: string, checked: boolean) => {
    setPending(userId)
    setLocalUsers(prev => prev.map(u => u.id === userId ? { ...u, is_client: checked } : u))
    startTransition(async () => {
      const result = await toggleClientStatus(userId, checked)
      if (!result.success) {
        setLocalUsers(prev => prev.map(u => u.id === userId ? { ...u, is_client: !checked } : u))
      }
      setPending(null)
    })
  }, [])

  const handleToggleRole = useCallback((userId: string, currentRole: string) => {
    const newRole: UserRole = currentRole === 'admin' ? 'user' : 'admin'
    setPending(userId)
    setLocalUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u))
    startTransition(async () => {
      const result = await updateUserRole(userId, newRole)
      if (!result.success) {
        setLocalUsers(prev => prev.map(u => u.id === userId ? { ...u, role: currentRole as UserRole } : u))
      }
      setPending(null)
    })
  }, [])

  const noName = t('noName')
  const never = t('never')
  const copyId = t('viewProfile')
  const makeAdmin = t('makeAdmin')
  const makeUser = t('makeUser')

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/25 pointer-events-none" />
        <input
          type="text"
          placeholder={t('searchPlaceholder')}
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(0) }}
          className="w-full pl-10 pr-4 py-2.5 bg-[#141414] border border-white/[0.06] rounded-xl text-sm text-white placeholder:text-white/25 outline-none focus:border-[#ff7a2e]/40"
        />
      </div>

      <div
        className="relative bg-[#141414] border border-white/[0.06] rounded-2xl overflow-hidden shadow-[0_0_30px_6px_rgba(0,0,0,0.7)]"
        style={{ contain: 'layout style' }}
      >
        <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/40 to-[#ff7a2e]/0 pointer-events-none z-10" />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05] bg-black/20">
                <th className="px-4 py-3 text-left">
                  <button onClick={() => handleSort('full_name')} className="flex items-center gap-1 text-[11px] font-semibold text-white/35 uppercase tracking-wider hover:text-white/60">
                    {t('columns.user')}<ArrowUpDown className={`h-3 w-3 ${sortField === 'full_name' ? 'text-[#ff7a2e]' : ''}`} />
                  </button>
                </th>
                <th className="hidden sm:table-cell px-4 py-3 text-left">
                  <button onClick={() => handleSort('email')} className="flex items-center gap-1 text-[11px] font-semibold text-white/35 uppercase tracking-wider hover:text-white/60">
                    {t('columns.email')}<ArrowUpDown className={`h-3 w-3 ${sortField === 'email' ? 'text-[#ff7a2e]' : ''}`} />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-white/35 uppercase tracking-wider">{t('columns.role')}</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-white/35 uppercase tracking-wider">{t('columns.client')}</th>
                <th className="hidden md:table-cell px-4 py-3 text-left">
                  <button onClick={() => handleSort('created_at')} className="flex items-center gap-1 text-[11px] font-semibold text-white/35 uppercase tracking-wider hover:text-white/60">
                    {t('columns.registered')}<ArrowUpDown className={`h-3 w-3 ${sortField === 'created_at' ? 'text-[#ff7a2e]' : ''}`} />
                  </button>
                </th>
                <th className="hidden lg:table-cell px-4 py-3 text-left text-[11px] font-semibold text-white/35 uppercase tracking-wider">{t('columns.lastAccess')}</th>
                <th className="px-4 py-3 text-right text-[11px] font-semibold text-white/35 uppercase tracking-wider">{t('columns.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {pageUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-white/30">
                    {t('noUsers')}
                  </td>
                </tr>
              ) : pageUsers.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  isPending={pending === user.id}
                  onToggleClient={handleToggleClient}
                  onToggleRole={handleToggleRole}
                  noName={noName}
                  never={never}
                  copyId={copyId}
                  makeAdmin={makeAdmin}
                  makeUser={makeUser}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/40">
          {t('pagination.showing', { count: sorted.length, total: users.length })}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage(p => p - 1)}
            disabled={page === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border border-white/[0.06] rounded-lg text-white/50 hover:text-white hover:bg-white/[0.04] disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-4 w-4" />
            {t('pagination.previous')}
          </button>
          <span className="text-sm text-white/40 px-2">
            {t('pagination.page', { current: page + 1, total: pageCount })}
          </span>
          <button
            type="button"
            onClick={() => setPage(p => p + 1)}
            disabled={page >= pageCount - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border border-white/[0.06] rounded-lg text-white/50 hover:text-white hover:bg-white/[0.04] disabled:opacity-30 disabled:pointer-events-none"
          >
            {t('pagination.next')}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
