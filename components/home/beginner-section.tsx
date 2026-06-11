'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'

const tips = [
  {
    step: '01',
    title: 'Első vízbe lépés',
    desc: 'Ne rohanás — a legelső alkalom arról szól, hogy megismerd a deszka viselkedését vízben.',
  },
  {
    step: '02',
    title: 'A félelem legyőzése',
    desc: 'Mindenki elesik. Az esés nem kudarc — ez a tanulás legtermészetesebb része.',
  },
  {
    step: '03',
    title: 'Gyakorlati tippek',
    desc: 'Nézd a horizontot, ne a deszkát. A tekintet irányítja a testet a vizen.',
  },
  {
    step: '04',
    title: 'Kezdők hibái',
    desc: 'Túl erősen kapaszkodik a kötélen, túl előre dől, erőlteti a felállást — mindezek elkerülhetők.',
  },
]

export function BeginnerSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="kezdoknek" className="py-24 lg:py-36 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-xs tracking-[0.3em] uppercase text-primary">08</span>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide mb-8 text-balance"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(30px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease',
              }}
            >
              KEZDŐK<br />ÚTMUTATÓJA
            </h2>

            <div className="flex flex-col gap-6">
              {tips.map((tip, i) => (
                <div
                  key={tip.step}
                  className="flex gap-5 group"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateX(-20px)',
                    transition: `opacity 0.7s ease ${0.2 + i * 0.12}s, transform 0.7s ease ${0.2 + i * 0.12}s`,
                  }}
                >
                  <div className="font-display text-2xl text-primary/50 group-hover:text-primary transition-colors shrink-0 leading-none mt-1">
                    {tip.step}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors text-sm">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative h-72 lg:h-auto overflow-hidden clip-angle-r"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(30px)',
              transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
            }}
          >
            <Image
              src="/images/beginner.png"
              alt="Kezdő wakeboardos első élménye"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
