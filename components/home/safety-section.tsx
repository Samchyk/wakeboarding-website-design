'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, Waves, Wind, AlertTriangle } from 'lucide-react'

const safety = [
  {
    icon: Shield,
    title: 'Bemelegítés',
    desc: 'Mindig melegíts be alaposan nyújtással és dinamikus mozgásokkal vízbe lépés előtt.',
  },
  {
    icon: Waves,
    title: 'Vízismeret',
    desc: 'Ismerd meg a tavat, a víz mélységét, az áramlásokat és az esetleges akadályokat.',
  },
  {
    icon: Wind,
    title: 'Önbizalom építés',
    desc: 'Fokozatosan haladj — ne ugorj trükkökre, amíg az alapok nem szilárdak.',
  },
  {
    icon: AlertTriangle,
    title: 'Esési technikák',
    desc: 'A helyes esési irány és testtartás megelőzi a sérüléseket.',
  },
]

export function SafetySection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="biztonsag" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-accent" aria-hidden="true" />
          <span className="text-xs tracking-[0.3em] uppercase text-accent">05</span>
        </div>
        <h2
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide mb-16 text-balance"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          BIZTONSÁG &amp;<br />FELKÉSZÜLÉS
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safety.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group p-6 border border-border/60 hover:border-accent/40 bg-card/40 hover:bg-card transition-all duration-300"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(20px)',
                  transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`,
                }}
              >
                <div className="mb-4 text-accent/70 group-hover:text-accent transition-colors">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-medium text-foreground mb-2 text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
