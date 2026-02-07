import { getProfile, updateProfile, signOut } from '@/lib/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function ProfilePage() {
  const profile = await getProfile()

  if (!profile) {
    redirect('/auth/login')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Mi Perfil</h1>
            <p className="text-muted-foreground">
              Gestiona tu información personal
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard">
              <Button variant="outline">Volver</Button>
            </Link>
            <form action={() => signOut()}>
              <Button variant="outline" type="submit">
                Cerrar Sesión
              </Button>
            </form>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <form action={updateProfile} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                defaultValue={profile.email || ''}
                disabled
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground">
                El email no se puede cambiar
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="full_name" className="text-sm font-medium">
                Nombre Completo
              </label>
              <Input
                id="full_name"
                name="full_name"
                type="text"
                defaultValue={profile.full_name || ''}
                placeholder="Tu nombre completo"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="bio" className="text-sm font-medium">
                Biografía
              </label>
              <textarea
                id="bio"
                name="bio"
                rows={4}
                defaultValue={profile.bio || ''}
                placeholder="Cuéntanos sobre ti..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="website" className="text-sm font-medium">
                Sitio Web
              </label>
              <Input
                id="website"
                name="website"
                type="url"
                defaultValue={profile.website || ''}
                placeholder="https://tusitio.com"
              />
            </div>

            <Button type="submit" className="w-full">
              Guardar Cambios
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t">
            <p className="text-sm text-muted-foreground mb-2">
              Cuenta creada: {new Date(profile.created_at).toLocaleDateString('es-ES')}
            </p>
            <p className="text-sm text-muted-foreground">
              Última actualización: {new Date(profile.updated_at).toLocaleDateString('es-ES')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
