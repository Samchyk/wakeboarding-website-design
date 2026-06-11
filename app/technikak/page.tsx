import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Wakeboardozás Technikák | Hungary Wakeboardozás',
  description:
    'Fedezd fel a wakeboardozás technikáit az alapoktól a haladó trükkökig. Részletes útmutató kezdőknek és tapasztalt lovasoknak.',
}

const techniques = [
  {
    id: '01',
    level: 'Kezdő',
    title: 'Felállás a vízből',
    description:
      'Az első és legfontosabb lépés: hogyan kelj fel a vízből a deszka segítségével. Az alaphelyzet elsajátítása elengedhetetlen minden más technika előtt.',
    steps: [
      'Guggolj le a vízben, deszka előtted lebegve',
      'Fogd meg a kötelet két kézzel, csípőszélességű fogással',
      'Engedd a kábelt/csónakot felhúzni — ne erőltesd',
      'Ahogy felgyorsulsz, lassan egyenesedj fel',
      'Tartsd a térd enyhén hajlítva az egyensúlyhoz',
    ],
    image: '/images/beginner.png',
    imageAlt: 'Kezdő wakeboardos feláll a vízből',
  },
  {
    id: '02',
    level: 'Kezdő',
    title: 'Egyensúly és alaphelyzet',
    description:
      'Az egyensúly a wakeboardozás alapköve. Minden kanyar, ugrás és trükk az erős, stabil alaphelyzetre épül.',
    steps: [
      'Térd enyhén hajlítva, rugószerű testtartás',
      'Súlypont a deszka közepén, kissé hátul',
      'Vállak a lovaglás irányában',
      'Tekintet előre, ne a deszkára nézz',
      'Karok lazán a testedhez közel',
    ],
    image: '/images/techniques.png',
    imageAlt: 'Wakeboardos egyensúlyoz a vizen',
  },
  {
    id: '03',
    level: 'Haladó kezdő',
    title: 'Kanyar és edge control',
    description:
      'Az irányváltás az él (edge) segítségével történik. A heel edge és toe edge elsajátítása megnyitja az utak kapuját a fejlettebb technikákhoz.',
    steps: [
      'Heel edge: nyomás a sarkokon, deszka emeli a orrát',
      'Toe edge: nyomás a lábujjakon, deszka süllyeszti az orrát',
      'Hajlítsd az elülső térdet a kanyar irányába',
      'Forgasd a vállat a kívánt irányba',
      'A kötelet tartsd közel a testhez kanyarban',
    ],
    image: '/images/cable.png',
    imageAlt: 'Wakeboardos kanyart hajt végre',
  },
  {
    id: '04',
    level: 'Haladó',
    title: 'Az első wake-to-wake ugrás',
    description:
      'Az első ugrás a wakeboardozás egyik legizgalmasabb pillanata. A hullám elhagyása és a levegőbe emelkedés az alaptrükkök kapuját nyitja meg.',
    steps: [
      'Erős heel edge-del indítsd az ugrást 1-2 méterrel a hullám előtt',
      'Hajlítsd be a térdét a hullám érintésekor',
      'Robbanásszerűen nyújtsd ki a lábaid a hullám tetején',
      'A levegőben tartsd a kötelet szorosan',
      'A landinghez hajlítsd be a térdeid és abszorbeáld az erőt',
    ],
    image: '/images/hero-wakeboard.png',
    imageAlt: 'Wakeboardos ugrik a hullámról',
  },
  {
    id: '05',
    level: 'Haladó',
    title: 'Backroll — az első forgás',
    description:
      'A backroll az egyik legelső haladó trükk — egy oldalirányú fejbukfenc a levegőben. Az elsajátítása alapot ad a komplex rotációs trükköknek.',
    steps: [
      'Erős heel edge, majd teljes kinyújtózás a hullámról',
      'A felső karral mutass a forgás irányába (hátrafelé)',
      'Tarts a fejed egyenesen, ne hajtsd be',
      'Spottold a landingfelületet a forgás során',
      'Ugyanolyan edge-gel landing, hajlított térdekkel',
    ],
    image: '/images/hero-wakeboard.png',
    imageAlt: 'Wakeboardos backrollt hajt végre',
  },
  {
    id: '06',
    level: 'Profi',
    title: 'Grab trükkök',
    description:
      'A grabek szépítik az ugrásokat és növelik a pontszámot versenyen. Az Indy, Mute és Melon grab a legnépszerűbb alapgrabek.',
    steps: [
      'Indy: hátsó kézzel fogd meg a deszka toe-side élét',
      'Mute: elülső kézzel fogd meg a toe-side élét',
      'Melon: elülső kézzel a heel-side élt fogod meg',
      'A grabhez húzd fel a deszkát, ne hajolj le érte',
      'Engedd el a grabet a landing előtt, ne utána',
    ],
    image: '/images/techniques.png',
    imageAlt: 'Wakeboardos grab trükköt hajt végre',
  },
]

const levelColors: Record<string, string> = {
  Kezdő: 'text-green-400',
  'Haladó kezdő': 'text-yellow-400',
  Haladó: 'text-orange-400',
  Profi: 'var(--turquoise)',
}

export default function TechnikaPage() {
  return (
    <div className="pt-20">
      {/* Page hero */}
      <div className="relative h-72 lg:h-96 overflow-hidden">
        <Image
          src="/images/techniques.png"
          alt="Wakeboardozás technikák"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 flex flex-col justify-end px-6 lg:px-10 pb-10 max-w-7xl mx-auto w-full">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors mb-6 w-fit"
          >
            <ArrowLeft size={14} />
            Vissza a főoldalra
          </Link>
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-8 bg-primary" aria-hidden="true" />
            <span className="text-xs tracking-[0.3em] uppercase text-primary">Tanulás</span>
          </div>
          <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-wide text-foreground text-balance">
            TECHNIKÁK
          </h1>
        </div>
      </div>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-lg text-muted-foreground leading-relaxed">
            A wakeboardozás technikáinak elsajátítása fokozatos folyamat. Az alapoktól a haladó trükkökig minden
            lépés egymásra épül. Ez az útmutató végigvezet a fontosabb technikákon, a helyes végrehajtástól a
            biztonsági tanácsokig.
          </p>
        </div>
      </section>

      {/* Techniques */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        <div className="flex flex-col gap-20">
          {techniques.map((tech, i) => (
            <article
              key={tech.id}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}
            >
              {/* Image */}
              <div className="relative h-64 lg:h-96 overflow-hidden clip-angle">
                <Image
                  src={tech.image}
                  alt={tech.imageAlt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="text-xs tracking-[0.2em] uppercase font-medium px-3 py-1 bg-background/70 backdrop-blur-sm border border-border/60"
                    style={{
                      color:
                        tech.level === 'Profi'
                          ? 'var(--turquoise)'
                          : levelColors[tech.level] ?? 'var(--turquoise)',
                    }}
                  >
                    {tech.level}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="font-display text-7xl text-border/30 leading-none mb-2" aria-hidden="true">
                  {tech.id}
                </div>
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-wide text-foreground mb-4 text-balance">
                  {tech.title.toUpperCase()}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">{tech.description}</p>
                <ol className="flex flex-col gap-3" aria-label={`${tech.title} lépései`}>
                  {tech.steps.map((step, si) => (
                    <li key={si} className="flex items-start gap-4 group">
                      <span
                        className="shrink-0 size-6 flex items-center justify-center border border-primary/40 text-primary text-xs font-medium mt-0.5"
                        aria-hidden="true"
                      >
                        {si + 1}
                      </span>
                      <span className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 border-t border-border/60 pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-muted-foreground text-sm mb-1">Tudj meg többet a sportról</p>
            <p className="font-display text-3xl tracking-wide text-foreground">FEDEZD FEL A TÖRTÉNETET</p>
          </div>
          <Link
            href="/tortenet"
            className="group flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-primary/90 transition-all duration-300 clip-angle"
          >
            Történet
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
