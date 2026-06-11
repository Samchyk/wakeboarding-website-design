'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    const t = setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      aria-label="Főoldal héró szekció"
    >
      {/* Background image with parallax-like overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-wakeboard.png"
          alt="Wakeboardos repül a víz felett"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
      </div>

      {/* Animated scan lines */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-noise opacity-40" aria-hidden="true" />

      {/* Diagonal accent line */}
      <div
        className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent z-10"
        aria-hidden="true"
        style={{ right: '12%' }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 pb-20 pt-36 w-full">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-6" aria-hidden="true">
            <div className="h-px w-12 bg-primary" />
            <span className="text-xs tracking-[0.35em] uppercase text-primary font-medium">
              Hungary Wakeboardozás
            </span>
          </div>

          {/* Main headline */}
          <h1
            ref={titleRef}
            className="font-display text-[clamp(4rem,12vw,10rem)] leading-[0.9] tracking-wide text-foreground mb-6"
          >
            <span className="block">SZABD</span>
            <span className="block text-glow" style={{ color: 'var(--turquoise)' }}>
              SZABADON
            </span>
            <span className="block">A VIZET</span>
          </h1>

          <p className="text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed mb-10 font-light">
            A wakeboardozás több mint sport — szabadság, sebesség és egyensúly a vízen. Fedezd fel a Magyar tavak
            felett szárnyaló érzést, a technikákat és a kultúrát.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/#mi-a-wakeboard"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-primary/90 transition-all duration-300 clip-angle"
            >
              Fedezd fel
              <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform duration-300" aria-hidden="true" />
            </Link>
            <Link
              href="/technikak"
              className="inline-flex items-center gap-3 border border-border/80 hover:border-primary/60 text-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-medium hover:text-primary transition-all duration-300"
            >
              Technikák
            </Link>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div className="mt-16 pt-8 border-t border-border/40 grid grid-cols-3 gap-4 max-w-lg">
          {[
            { value: '10+', label: 'Éve a vizen' },
            { value: '∞', label: 'Lehetőség' },
            { value: '1', label: 'Szenvedély' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl lg:text-3xl text-primary leading-none mb-1">{stat.value}</div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        aria-hidden="true"
      >
        <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent animate-pulse" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground rotate-90 origin-center mt-6 block">
          Scroll
        </span>
      </div>
    </section>
  )
}
