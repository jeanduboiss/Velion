import createMiddleware from 'next-intl/middleware'
import { updateSession } from '@/lib/supabase/middleware'
import { NextRequest } from 'next/server'

const intlMiddleware = createMiddleware({
    locales: ['en', 'es'],
    defaultLocale: 'es',
})

const localePrefixPattern = /^\/(en|es)(?=\/|$)/

function getPathnameWithoutLocale(pathname: string) {
    return pathname.replace(localePrefixPattern, '') || '/'
}

function needsSessionCheck(pathnameWithoutLocale: string) {
    return (
        pathnameWithoutLocale.startsWith('/dashboard') ||
        pathnameWithoutLocale.startsWith('/profile') ||
        pathnameWithoutLocale.startsWith('/admin') ||
        pathnameWithoutLocale.startsWith('/auth/login') ||
        pathnameWithoutLocale.startsWith('/auth/register')
    )
}

export async function middleware(request: NextRequest) {
    try {
        const pathnameWithoutLocale = getPathnameWithoutLocale(request.nextUrl.pathname)

        if (!needsSessionCheck(pathnameWithoutLocale)) {
            return intlMiddleware(request)
        }

        const supabaseResponse = await updateSession(request)

        if (supabaseResponse.status === 307 || supabaseResponse.status === 308) {
            return supabaseResponse
        }

        const response = intlMiddleware(request)

        supabaseResponse.cookies.getAll().forEach((cookie) => {
            response.cookies.set(cookie)
        })

        return response
    } catch (error) {
        if (process.env.NODE_ENV === 'development') {
            console.error('Critical middleware error:', error)
        }
        return intlMiddleware(request)
    }
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
