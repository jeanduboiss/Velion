import { getProfile, signOut } from '@/lib/actions/auth'
import { Button } from '@/components/ui/button'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ProfileForm } from './profile-form'
import { getTranslations } from 'next-intl/server'

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const profile = await getProfile()

  if (!profile) {
    redirect(`/${locale}/auth/login`)
  }

  const t = await getTranslations({ locale, namespace: 'profile' })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">{t('title')}</h1>
            <p className="text-muted-foreground">
              {t('description')}
            </p>
          </div>
          <div className="flex gap-2">
            <Link href={`/${locale}/dashboard`}>
              <Button variant="outline">{t('back')}</Button>
            </Link>
            <form action={signOut}>
              <input type="hidden" name="locale" value={locale} />
              <Button variant="outline" type="submit">
                {t('signOut')}
              </Button>
            </form>
          </div>
        </div>

        <ProfileForm profile={profile} />
      </div>
    </div>
  )
}
