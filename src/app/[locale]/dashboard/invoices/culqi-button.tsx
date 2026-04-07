'use client'

import { useState, useEffect } from 'react'
import { CreditCard, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface CulqiButtonProps {
  invoiceId: string
  invoiceNumber: string
  totalCents: number
  currency: string
  projectName: string
}

declare global {
  interface Window {
    Culqi?: {
      publicKey: string
      settings: (opts: Record<string, unknown>) => void
      open: () => void
      close: () => void
      token?: { id: string; email: string }
      error?: { user_message: string }
    }
    culqi?: () => void
  }
}

export function CulqiButton({
  invoiceId,
  invoiceNumber,
  totalCents,
  currency,
  projectName,
}: CulqiButtonProps) {
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const router = useRouter()

  useEffect(() => {
    let mounted = true
    // Load Culqi.js if not already loaded
    if (document.getElementById('culqi-script')) {
      setReady(true)
      return () => { mounted = false }
    }
    const script = document.createElement('script')
    script.id = 'culqi-script'
    script.src = 'https://checkout.culqi.com/js/v4'
    script.async = true
    script.onload = () => { if (mounted) setReady(true) }
    document.head.appendChild(script)
    return () => { mounted = false }
  }, [])

  const handlePay = () => {
    if (!ready || !window.Culqi) {
      toast.error('El módulo de pago no está listo, intenta de nuevo')
      return
    }

    const publicKey = process.env.NEXT_PUBLIC_CULQI_PUBLIC_KEY
    if (!publicKey) {
      toast.error('Culqi no configurado. Contacta a Velion.')
      return
    }

    window.Culqi.publicKey = publicKey

    window.Culqi.settings({
      title: 'Velion Agency',
      currency: currency.toUpperCase(),
      amount: totalCents,
      order: invoiceNumber,
      description: projectName,
    })

    // Callback when Culqi returns a token
    window.culqi = async () => {
      if (window.Culqi?.token) {
        const { id: token, email } = window.Culqi.token
        window.Culqi?.close()
        setLoading(true)
        try {
          const res = await fetch('/api/culqi/charge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, invoiceId, email }),
          })
          const data = await res.json() as { success?: boolean; error?: string }
          if (data.success) {
            toast.success('¡Pago realizado con éxito!')
            router.refresh()
          } else {
            toast.error(data.error ?? 'Error al procesar el pago')
          }
        } catch {
          toast.error('Error de conexión. Intenta de nuevo.')
        } finally {
          setLoading(false)
        }
      } else if (window.Culqi?.error) {
        toast.error(window.Culqi.error.user_message)
      }
    }

    window.Culqi.open()
  }

  return (
    <button
      onClick={handlePay}
      disabled={loading || !ready}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ff7a2e] hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed text-white text-[12px] font-semibold transition-all shadow-[0_0_16px_2px_rgba(255,122,46,0.2)]"
    >
      {loading ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <CreditCard className="size-3.5" />
      )}
      {loading ? 'Procesando…' : 'Pagar'}
    </button>
  )
}
