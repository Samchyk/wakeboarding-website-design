'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'

const training = [
  { label: 'Egyensúly edzés', val: 90 },
  { label: 'Állóképesség', val: 75 },
  { label: 'Rugalmasság', val: 80 },
  { label: 'Koordináció', val: 85 },
]

export function TrainingSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="fizikai-felkeszules" className="py-24 lg:py-36 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" ref={ref}>
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary">07</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide mb-8 text-balance">
              FIZIKAI FELKÉSZÜLÉS &amp;<br />REGENERÁCIÓ
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              A sikeres wakeboardozás mögött tudatos fizikai felkészülés áll. Az egyensúly, az állóképesség és
              a mozgékonyság kombinációja teszi lehetővé a kontrollt és a progressziót a vizen.
            </p>

            <div className="flex flex-col gap-5" role="list" aria-label="Edzés területek">
              {training.map((item, i) => (
                <div key={item.label} role="listitem">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-foreground font-medium">{item.label}</span>
                    <span className="text-xs text-primary font-medium">{item.val}%</span>
                  </div>
                  <div
                    className="h-px bg-border/60 relative overflow-hidden"
                    role="progressbar"
                    aria-valuenow={item.val}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={item.label}
                  >
                    <div
                      className="absolute inset-y-0 left-0 bg-primary"
                      style={{
                        width: inView ? `${item.val}%` : '0%',
                        transition: `width 1.2s ease ${0.3 + i * 0.15}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative h-80 lg:h-[480px] overflow-hidden clip-angle"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(30px)',
              transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
            }}
          >
            <Image
              src="/images/training.png"
              alt="Wakeboard fizikai felkészülés"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
