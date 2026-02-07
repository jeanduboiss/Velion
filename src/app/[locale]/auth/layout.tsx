/**
 * Layout para las rutas de auth (login, register, etc.)
 * No incluye LenisProvider para que el scroll nativo funcione correctamente.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
