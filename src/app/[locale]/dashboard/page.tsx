import { getUser } from '@/lib/actions/auth'
import { signOut } from '@/lib/actions/auth'
import { isAdmin } from '@/lib/auth/permissions'
import { Button } from '@/components/ui/button'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const user = await getUser()

  if (!user) {
    redirect(`/${locale}/auth/login`)
  }

  const userIsAdmin = await isAdmin()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Bienvenido, {user.email}
            </p>
          </div>
          <form action={signOut}>
            <input type="hidden" name="locale" value={locale} />
            <Button variant="outline" type="submit">
              Cerrar Sesión
            </Button>
          </form>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="border rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-semibold">Información de Usuario</h2>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">ID de Usuario</p>
              <p className="font-mono text-sm">{user.id}</p>
            </div>
            <Link href={`/${locale}/profile`}>
              <Button className="w-full mt-4">Ver Perfil</Button>
            </Link>
          </div>

          <div className="border rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-semibold">Acciones Rápidas</h2>
            <div className="space-y-2">
              {userIsAdmin && (
                <Link href={`/${locale}/admin`}>
                  <Button variant="default" className="w-full justify-start">
                    Panel de Administración
                  </Button>
                </Link>
              )}
              <Button variant="outline" className="w-full justify-start">
                Ver Proyectos
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Configuración
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Mensajes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
