import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
            supabaseResponse.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  // Refrescar la sesión si existe
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Extraer pathname sin prefijo de locale para matching correcto
  const pathname = request.nextUrl.pathname
  const pathnameWithoutLocale = pathname.replace(/^\/(en|es)/, '')

  // Proteger rutas que requieren autenticación
  if (
    !user &&
    (pathnameWithoutLocale.startsWith('/dashboard') ||
      pathnameWithoutLocale.startsWith('/profile') ||
      pathnameWithoutLocale.startsWith('/admin'))
  ) {
    const url = request.nextUrl.clone()
    // Preservar locale del pathname actual
    const locale = pathname.match(/^\/(en|es)/)?.[1] || 'es'
    url.pathname = `/${locale}/auth/login`
    return NextResponse.redirect(url)
  }

  // Proteger rutas de admin (verificar rol)
  if (user && pathnameWithoutLocale.startsWith('/admin')) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      const url = request.nextUrl.clone()
      const locale = pathname.match(/^\/(en|es)/)?.[1] || 'es'
      url.pathname = `/${locale}/dashboard`
      return NextResponse.redirect(url)
    }
  }

  // Redirigir usuarios autenticados fuera de páginas de auth
  if (
    user &&
    (pathnameWithoutLocale.startsWith('/auth/login') ||
      pathnameWithoutLocale.startsWith('/auth/register'))
  ) {
    const url = request.nextUrl.clone()
    const locale = pathname.match(/^\/(en|es)/)?.[1] || 'es'
    url.pathname = `/${locale}/dashboard`
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
