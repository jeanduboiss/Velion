"use client"

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <html lang="es">
            <body className="antialiased bg-[#1c171e] text-white flex min-h-screen flex-col items-center justify-center gap-4 px-4">
                <h1 className="font-title text-2xl font-medium">Error inesperado</h1>
                <p className="max-w-md text-center text-white/70 text-sm">{error.message}</p>
                <button
                    type="button"
                    onClick={reset}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#1c171e] hover:bg-white/90 transition-colors"
                >
                    Reintentar
                </button>
            </body>
        </html>
    )
}
