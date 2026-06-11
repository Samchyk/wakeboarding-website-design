'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'

const facts = [
  {
    number: '01',
    title: 'Mozgás és egyensúly',
    desc: 'A wakeboardos teste folyamatosan mikromozdulásokkal reagál a víz hullámzására, aktiválva az összes törzsstabilizáló izmot.',
  },
  {
    number: '02',
    title: 'Vízfelszín titkai',
    desc: 'A tökéletes lovaglás sima vízfelszínt igényel — a hajnali és alkonyati órák a legjobb feltételeket adják.',
  },
  {
    number: '03',
    title: 'Trükkök fejlődése',
    desc: 'Az első tanulástól a backroll trükkig átlagosan 30-50 óra gyakorlás vezet — de az út maga is élmény.',
  },
  {
    number: '04',
    title: 'Vízsebesség titok',
    desc: 'A legtöbb lovas 25-35 km/h sebességnél érzi a legjobb egyensúlyt a kontroll és a szabad repülés között.',
  },
  {
    number: '05',
    title: 'Szimmetria tévhit',
    desc: 'Habár a test aszimmetrikusan dolgozik, a wakeboardozás mindkét oldal egyenlő terhelésére kényszeríti a lovast.',
  },
  {
    number: '06',
    title: 'Medence vs. tó',
    desc: 'A kábeles rendszerek mesterséges hullámok nélkül dolgoznak — a lovas maga hozza létre az energia forrását.',
  },
]

export function FactsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="erdekessegek" className="py-24 lg:py-36 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-50" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-xs tracking-[0.3em] uppercase text-primary">06</span>
        </div>
        <h2
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide mb-16 text-balance"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          ÉRDEKES TÉNYEK
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facts.map((fact, i) => (
            <article
              key={fact.number}
              className="group relative p-6 border border-border/40 hover:border-primary/30 bg-card/40 hover:bg-card transition-all duration-300 overflow-hidden"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s`,
              }}
            >
              <div
                className="absolute top-0 right-0 font-display text-8xl text-border/20 group-hover:text-primary/8 transition-colors leading-none pointer-events-none select-none"
                aria-hidden="true"
              >
                {fact.number}
              </div>
              <div className="relative">
                <h3 className="font-medium text-foreground mb-3 group-hover:text-primary transition-colors">
                  {fact.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{fact.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
