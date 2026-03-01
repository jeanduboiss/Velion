import createMiddleware from 'next-intl/middleware'
import { updateSession } from '@/lib/supabase/middleware'
import { NextRequest, NextResponse } from 'next/server'

const intlMiddleware = createMiddleware({
    locales: ['en', 'es'],
    defaultLocale: 'es',
})

export async function middleware(request: NextRequest) {
    try {
        // 1. Ejecutar el middleware de Supabase para manejar la sesión
        const supabaseResponse = await updateSession(request)

        // 2. Si es una redirección de auth, retornarla inmediatamente
        if (supabaseResponse.status === 307 || supabaseResponse.status === 308) {
            return supabaseResponse
        }

        // 3. Ejecutar el middleware de internacionalización
        const response = intlMiddleware(request)

        // 4. IMPORTANTE: Transferir las cookies de sesión de Supabase a la respuesta de intl
        // Esto asegura que el token refrescado se guarde en el navegador
        supabaseResponse.cookies.getAll().forEach((cookie) => {
            response.cookies.set(cookie)
        })

        return response
    } catch (error) {
        if (process.env.NODE_ENV === 'development') {
            console.error('Critical middleware error:', error)
        }
        // Devolver una respuesta básica de intl en caso de error crítico para evitar el 500
        return intlMiddleware(request)
    }
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
