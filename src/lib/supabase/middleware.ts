import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const localePrefixPattern = /^\/(en|es)(?=\/|$)/

export async function updateSession(request: NextRequest) {
  try {
    const supabaseResponse = NextResponse.next({
      request,
    })

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseAnonKey) {
      return supabaseResponse
    }

    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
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

    // Solo refrescamos la sesión. getUser() es seguro porque usa el JWT del cookie.
    const { data: { user } } = await supabase.auth.getUser()

    const pathname = request.nextUrl.pathname
    const localeMatch = pathname.match(localePrefixPattern)
    const locale = localeMatch ? localeMatch[1] : 'es'
    const pathnameWithoutLocale = pathname.replace(localePrefixPattern, '') || '/'

    // Rutas protegidas (Login requerido)
    const isProtectedRoute =
      pathnameWithoutLocale.startsWith('/dashboard') ||
      pathnameWithoutLocale.startsWith('/profile') ||
      pathnameWithoutLocale.startsWith('/admin')

    if (!user && isProtectedRoute) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/auth/login`
      return NextResponse.redirect(url)
    }

    // Si está autenticado y va a login/register -> a dashboard
    if (user && (pathnameWithoutLocale.startsWith('/auth/login') || pathnameWithoutLocale.startsWith('/auth/register'))) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/dashboard`
      return NextResponse.redirect(url)
    }

    return supabaseResponse
  } catch (_error) {
    // Si algo falla, dejamos pasar la petición para no romper la web
    return NextResponse.next({ request })
  }
}
