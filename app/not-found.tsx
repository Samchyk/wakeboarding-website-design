import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: '404 – Az oldal nem található | Hungary Wakeboardozás',
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-grid">
      <div className="max-w-lg text-center">
        <div
          className="font-display text-[12rem] leading-none text-border/20 select-none"
          aria-hidden="true"
        >
          404
        </div>
        <h1 className="font-display text-4xl tracking-wide text-foreground mb-4 -mt-6">
          OLDAL NEM TALÁLHATÓ
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-10 text-sm">
          A keresett oldal nem létezik, vagy áthelyezésre került. Visszatérhetsz a főoldalra, ahol megtalálod
          a wakeboardozásról szóló összes tartalmunkat.
        </p>
        <Link
          href="/"
          className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-primary/90 transition-all duration-300 clip-angle"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
          Vissza a főoldalra
        </Link>
      </div>
    </div>
  )
}
