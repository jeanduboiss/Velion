import createMiddleware from 'next-intl/middleware';
import { updateSession } from '@/lib/supabase/middleware';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware({
    locales: ['en', 'es'],
    defaultLocale: 'es'
});

export async function middleware(request: NextRequest) {
    // Primero ejecutar el middleware de Supabase para auth
    const supabaseResponse = await updateSession(request);

    // Si Supabase devuelve una redirección, usarla
    if (supabaseResponse.status === 307 || supabaseResponse.status === 308) {
        return supabaseResponse;
    }

    // Luego ejecutar el middleware de internacionalización
    return intlMiddleware(request);
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
