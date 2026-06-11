'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const gear = [
  { id: '01', name: 'Wakeboard deszka', desc: 'A deszka mérete és formája meghatározza a lovaglás karakterét.' },
  { id: '02', name: 'Kötések', desc: 'A bindings rögzíti a lábat — biztonság és kontroll egyszerre.' },
  { id: '03', name: 'Sisak és védőfelszerelés', desc: 'Kötelező a fejvédelem, különösen ugrások és haladók esetén.' },
  { id: '04', name: 'Ruházat', desc: 'Neopren mellény, rashguard és shortok a komfort és a védelem érdekében.' },
]

export function EquipmentPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="felszereles-preview" className="py-24 lg:py-36 bg-card/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden="true" />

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
              <span className="text-xs tracking-[0.3em] uppercase text-primary">04</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide text-balance">
              FELSZERELÉS<br />&amp; ALAPOK
            </h2>
          </div>
          <Link
            href="/felszereles"
            className="group flex items-center gap-3 text-sm tracking-widest uppercase text-primary hover:text-foreground transition-colors"
            aria-label="Teljes felszerelés útmutató"
          >
            Minden felszerelés
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Featured image */}
          <div className="lg:col-span-1 relative h-64 lg:h-auto overflow-hidden clip-angle order-first lg:order-last">
            <Image
              src="/images/equipment.png"
              alt="Wakeboard felszerelések áttekintése"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          {/* Grid of gear */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {gear.map((item, i) => (
              <div
                key={item.id}
                className="p-6 border border-border/60 hover:border-primary/40 bg-card/50 hover:bg-card group transition-all duration-300"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(20px)',
                  transition: `opacity 0.7s ease ${0.1 + i * 0.1}s, transform 0.7s ease ${0.1 + i * 0.1}s`,
                }}
              >
                <div className="font-display text-4xl text-border/60 group-hover:text-primary/20 transition-colors mb-3 leading-none">
                  {item.id}
                </div>
                <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors text-sm">
                  {item.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
