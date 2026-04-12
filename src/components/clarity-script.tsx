"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void
  }
}

export function ClarityScript({ projectId }: { projectId: string }) {
  const pathname = usePathname()
  const isDashboard = pathname?.includes('/dashboard')

  // If Clarity was already loaded (user navigated from public site), stop it on dashboard
  useEffect(() => {
    if (isDashboard && typeof window !== 'undefined' && window.clarity) {
      window.clarity('stop')
    }
  }, [isDashboard])

  if (!projectId || isDashboard) return null

  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${projectId}");
        `,
      }}
    />
  )
}
