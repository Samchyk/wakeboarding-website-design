'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie hozzájárulás"
      aria-live="polite"
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500',
        visible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="bg-card/95 backdrop-blur-xl border-t border-border/80 px-6 py-5 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Ez a weboldal sütiket (cookie) használ a felhasználói élmény javítása érdekében. A böngészés
            folytatásával elfogadod a{' '}
            <Link
              href="/cookie-szabalyzat"
              className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
            >
              cookie szabályzatunkat
            </Link>
            .
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={decline}
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors px-4 py-2 border border-border/60 hover:border-border"
            >
              Elutasítás
            </button>
            <button
              onClick={accept}
              className="text-xs tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-5 py-2 font-medium"
            >
              Elfogadom
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
