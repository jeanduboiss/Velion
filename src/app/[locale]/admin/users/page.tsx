import { requireAdmin, getAllUsers } from '@/lib/auth/permissions'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { UserRoleToggle } from '@/components/admin/user-role-toggle'
import { getTranslations, getLocale } from 'next-intl/server'

export default async function AdminUsersPage() {
  try {
    await requireAdmin()
    const users = await getAllUsers()
    const t = await getTranslations("admin")
    const locale = await getLocale()
    const dateLocale = locale === "es" ? "es-ES" : "en-US"

    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">{t("users.title")}</h1>
              <p className="text-muted-foreground">
                {t("users.totalUsers")}{users.length}
              </p>
            </div>
            <Link href="/admin">
              <Button variant="outline">{t("users.backToPanel")}</Button>
            </Link>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("users.tableHeaders.user")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("users.tableHeaders.email")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("users.tableHeaders.role")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("users.tableHeaders.registered")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t("users.tableHeaders.lastAccess")}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-background divide-y">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-primary font-medium">
                            {user.full_name?.[0]?.toUpperCase() ||
                              user.email?.[0]?.toUpperCase() ||
                              '?'}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium">
                            {user.full_name || t("users.noName")}
                          </div>
                          <div className="text-xs text-muted-foreground font-mono">
                            {user.id.slice(0, 8)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <UserRoleToggle
                        userId={user.id}
                        currentRole={user.role}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(user.created_at).toLocaleDateString(dateLocale)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {user.last_sign_in_at
                        ? new Date(user.last_sign_in_at).toLocaleDateString(
                            'es-ES'
                          )
                        : t("users.never")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {users.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              {t("users.noUsers")}
            </div>
          )}
        </div>
      </div>
    )
  } catch (error) {
    redirect('/dashboard')
  }
}
