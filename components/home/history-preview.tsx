'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const milestones = [
  { year: '1980s', event: 'Wakeboard sport megszületése az USA-ban, a vízisíből és a szörfözésből.' },
  { year: '1990s', event: 'Az első kábeles rendszerek megjelenése Európában.' },
  { year: '2000s', event: 'Magyarországon is megjelennek az első wakeboardos tavak.' },
  { year: 'Ma', event: 'Virágzó közösség, versenysorozatok és egyre több lelkes lovas.' },
]

export function HistoryPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="tortenet-preview" className="py-24 lg:py-36 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" ref={ref}>
          {/* Image */}
          <div
            className="relative h-80 lg:h-[500px] overflow-hidden clip-angle-r"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(-30px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}
          >
            <Image
              src="/images/history.png"
              alt="Wakeboard felszerelések evolúciója"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            {/* Accent overlay */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/60 via-accent/40 to-transparent" />
          </div>

          {/* Content */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(30px)',
              transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary">03</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide mb-8 text-balance">
              WAKEBOARD<br />MAGYARORSZÁGON
            </h2>

            {/* Timeline */}
            <ol className="relative border-l border-border/60 pl-6 flex flex-col gap-6 mb-10" aria-label="Történelmi mérföldkövek">
              {milestones.map((m, i) => (
                <li
                  key={m.year}
                  className="relative"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateX(10px)',
                    transition: `opacity 0.6s ease ${0.4 + i * 0.12}s, transform 0.6s ease ${0.4 + i * 0.12}s`,
                  }}
                >
                  <div
                    className="absolute -left-[1.7rem] top-0.5 w-3 h-3 rounded-full border-2 border-primary bg-background"
                    aria-hidden="true"
                  />
                  <time className="text-xs tracking-[0.25em] uppercase text-primary font-medium block mb-1">
                    {m.year}
                  </time>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.event}</p>
                </li>
              ))}
            </ol>

            <Link
              href="/tortenet"
              className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase text-primary hover:text-foreground transition-colors"
            >
              Teljes történelem
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
