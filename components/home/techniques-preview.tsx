'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const skills = [
  { id: '01', title: 'Egyensúly alapjai', desc: 'A helyes testtartás és súlyelosztás elsajátítása.' },
  { id: '02', title: 'Felállás a deszkán', desc: 'Az első lépés: hogyan kelj fel a vízből deszka segítségével.' },
  { id: '03', title: 'Kanyar és irányítás', desc: 'Edge control és dinamikus irányváltás technikája.' },
  { id: '04', title: 'Kezdő ugrások', desc: 'Az első levegőbe emelkedés biztonságos módja.' },
]

export function TechniquesPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="technikak-preview" className="py-24 lg:py-36 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-60" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary">02</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide text-balance">
              TANULÁS &<br />TECHNIKÁK
            </h2>
          </div>
          <Link
            href="/technikak"
            className="group flex items-center gap-3 text-sm tracking-widest uppercase text-primary hover:text-foreground transition-colors"
            aria-label="Összes technika megtekintése"
          >
            Részletes útmutató
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <div
              key={skill.id}
              className="group p-6 border border-border/60 hover:border-primary/40 bg-card/40 hover:bg-card transition-all duration-300 clip-angle-r"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`,
              }}
            >
              <div className="font-display text-5xl text-border group-hover:text-primary/20 transition-colors mb-4 leading-none">
                {skill.id}
              </div>
              <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                {skill.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
            </div>
          ))}
        </div>

        {/* Image strip */}
        <div className="mt-10 relative h-48 lg:h-64 overflow-hidden clip-angle">
          <Image
            src="/images/techniques.png"
            alt="Wakeboardos egyensúlyoz a vizen"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Link
              href="/technikak"
              className="group bg-primary/10 border border-primary/40 hover:bg-primary/20 text-primary px-8 py-3 text-xs tracking-[0.3em] uppercase font-medium transition-all duration-300 flex items-center gap-3"
            >
              Teljes technika útmutató
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
