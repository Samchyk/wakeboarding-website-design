'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'

const conditions = [
  { title: 'Tavak', desc: 'Magyarország ideális körülményeket kínál — sekély, sima felszínű tavak a belső területeken.' },
  { title: 'Kábeles rendszer', desc: 'Fix pálya, alacsony bekerülési igény, tökéletes a technikák fejlesztéséhez.' },
  { title: 'Vízfelszín', desc: 'A szél és a csónakok forgalma erősen befolyásolja a vízfelszín minőségét.' },
  { title: 'Időjárás', desc: 'A legideálisabb feltételek: szélcsendes reggel, stabil hőmérséklet és tiszta égbolt.' },
]

export function LakeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="vizkorulmenyek" className="py-24 lg:py-36 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-xs tracking-[0.3em] uppercase text-primary">09</span>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2">
            <h2
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide mb-8 text-balance"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(30px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease',
              }}
            >
              VÍZ&shy;KÖRNYEZET &amp;<br />KÖRÜL&shy;MÉNYEK
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
              A megfelelő körülmények kiválasztása alapvetően meghatározza a wakeboardozás élményét —
              mind a biztonság, mind a szórakozás szempontjából.
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            {conditions.map((item, i) => (
              <div
                key={item.title}
                className="flex gap-6 p-5 border border-border/40 hover:border-primary/30 bg-card/30 hover:bg-card transition-all duration-300 group"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(20px)',
                  transition: `opacity 0.7s ease ${0.1 + i * 0.1}s, transform 0.7s ease ${0.1 + i * 0.1}s`,
                }}
              >
                <div className="font-display text-xl text-primary/40 group-hover:text-primary/60 transition-colors shrink-0 w-6">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full-width lake image */}
        <div
          className="mt-12 relative h-56 lg:h-72 overflow-hidden clip-angle"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s',
          }}
        >
          <Image
            src="/images/lake.png"
            alt="Magyar tó wakeboardozáshoz"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-4xl lg:text-6xl tracking-[0.3em] text-foreground/30 uppercase">
              Magyar Tavak
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
