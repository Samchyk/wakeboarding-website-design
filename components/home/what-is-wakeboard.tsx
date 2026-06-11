'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'

const items = [
  {
    title: 'Kábeles Wakeboard',
    desc: 'A kábeles rendszer egy rögzített pályán húzza a wakeboardost — nincs szükség hajóra. Kiválóan alkalmas a technikák csiszolására és a trükkök begyakorlására.',
  },
  {
    title: 'Hajós Wakeboard',
    desc: 'A motorcsónak húzza a lovagot, hatalmas hullámot generálva. A „wake" maga a hullám — ebből ered a sport neve.',
  },
  {
    title: 'Lovagló Stílusok',
    desc: 'Természetes, Goofy, Jib, Rails — minden lovas megtalálja a saját stílusát a vizen, a gördeszkától a snowboardig terjedő inspirációkkal.',
  },
]

export function WhatIsWakeboard() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="mi-a-wakeboard" className="py-24 lg:py-36 relative overflow-hidden">
      {/* BG grid */}
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header row */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-20">
          <div
            ref={ref}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary">01</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] tracking-wide text-foreground text-balance">
              MI A WAKE&shy;BOARD&shy;OZÁS?
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed text-base lg:text-lg max-w-lg">
            A wakeboardozás egy dinamikus vizisport, amelyben a lovas egy deszkán áll, miközben hajó vagy kábeles
            rendszer húzza. A hullámok felett ugrik, forog és trükköket hajt végre — ötvözve a szörfözés, a
            snowboard és a gördeszkázás elemeit.
          </p>
        </div>

        {/* Image + cards layout */}
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Image — asymmetric */}
          <div className="lg:col-span-3 relative h-72 lg:h-auto min-h-[400px] overflow-hidden clip-angle">
            <Image
              src="/images/cable.png"
              alt="Kábeles wakeboardozás a tó felett"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            <div className="absolute bottom-6 left-6 font-display text-2xl tracking-wider text-foreground">
              KÁBEL & HAJÓ
            </div>
          </div>

          {/* Info cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item, i) => (
              <div
                key={item.title}
                className="glow-border p-6 bg-card/60 hover:bg-card transition-colors duration-300 group"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(20px)',
                  transition: `opacity 0.7s ease ${0.2 + i * 0.15}s, transform 0.7s ease ${0.2 + i * 0.15}s`,
                }}
              >
                <div className="text-xs tracking-[0.25em] uppercase text-primary mb-2 font-medium">
                  0{i + 1}
                </div>
                <h3 className="font-display text-xl tracking-wider text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title.toUpperCase()}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
