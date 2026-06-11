import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Wakeboard Történelem | Hungary Wakeboardozás',
  description:
    'A wakeboardozás teljes történelme az 1980-as évek amerikájától napjaink magyarországi jelenlétéig. Fedezd fel, hogyan alakult ez az izgalmas vizisport.',
}

const timeline = [
  {
    year: '1985',
    title: 'Az első deszkák',
    desc: 'Tony Finn és Mike Sherwood az Egyesült Államokban az első wakeboard szerű deszkákat alkotják meg. Finn "Skurfer" névre kereszteli találmányát — ötvözve a szörfözés és a vízisí elemeit.',
    image: '/images/history.png',
    side: 'left',
  },
  {
    year: '1990',
    title: 'A sport formalizálódása',
    desc: 'Herb O\'Brien tömeggyártásba kezdi az első szabályos wakeboardokat. A World Wakeboard Association megalapításával versenyrendszer jön létre, és a sport gyorsan terjed az USA déli részeire.',
    image: null,
    side: 'right',
  },
  {
    year: '1995',
    title: 'Globális terjedés',
    desc: 'A wakeboardozás eléri Európát és Ausztráliát. A kábeles rendszerek feltalálása demokratizálja a sportot — nem kell hajó az élményhez. Az első európai bajnokságok megrendezése jelzi a sport komolyságát.',
    image: '/images/cable.png',
    side: 'left',
  },
  {
    year: '2000',
    title: 'X Games és mainstream',
    desc: 'Az ESPN X Games felveszi a wakeboardozást a programba — a sport milliókhoz jut el tévés közvetítések révén. A trükkök egyre látványosabbak, a szponzorok beáramlanak, és a sport professzionálissá válik.',
    image: null,
    side: 'right',
  },
  {
    year: '2003',
    title: 'Wakeboard Magyarországon',
    desc: 'Az első kábeles wakeboardpályák nyílnak Magyarországon. Budapest közelében és a Balaton környékén az első lelkes lovasok szoros közösséget alkotnak, megalapozva a hazai sport kultúráját.',
    image: '/images/lake.png',
    side: 'left',
  },
  {
    year: '2010',
    title: 'Magyar közösség fejlődése',
    desc: 'A hazai wakeboardozók szervezett edzőtáborokat, versenyeket tartanak. Az egyre bővülő pályainfrastruktúra lehetővé teszi, hogy Magyarország számos tónál és tavon váljon elérhetővé a sport.',
    image: null,
    side: 'right',
  },
  {
    year: '2016',
    title: 'Olimpiai jelöltség',
    desc: 'A wakeboarding (wakeboard szörfként) az olimpiai programba kerülési kísérletei felgyorsulnak. A sport szervezett formában megjelenik számos multi-sport eseményen Európában, köztük World Games versenyeken.',
    image: '/images/hero-wakeboard.png',
    side: 'left',
  },
  {
    year: 'Ma',
    title: 'A jelen és a jövő',
    desc: 'Magyarországon mára a wakeboardozás élénk és aktív sporttá vált. Kábeles pályák, hajós helyszínek, ifjúsági programok és aktív közösségek alkotják azt a közeget, amelyben a következő generáció nő fel.',
    image: '/images/about.png',
    side: 'right',
  },
]

export default function TortenetPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-72 lg:h-96 overflow-hidden">
        <Image
          src="/images/history.png"
          alt="Wakeboard történelem"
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
            Vissza
          </Link>
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-8 bg-primary" aria-hidden="true" />
            <span className="text-xs tracking-[0.3em] uppercase text-primary">Múlt &amp; Jelen</span>
          </div>
          <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-wide text-foreground text-balance">
            TÖRTÉNELEM
          </h1>
        </div>
      </div>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <p className="text-lg text-muted-foreground leading-relaxed">
            A wakeboardozás az 1980-as évek Amerikájából indult ki, és mára a világ egyik legdinamikusabban
            fejlődő vizisportjává vált. Magyarországon is komoly gyökereket eresztett — a sport kultúrája, közössége
            és infrastruktúrája folyamatosan bővül.
          </p>
          <div className="grid grid-cols-3 gap-6">
            {[
              { val: '1985', label: 'Az első deszka' },
              { val: '40+', label: 'Év fejlődés' },
              { val: '20+', label: 'Év Magyarországon' },
            ].map((s) => (
              <div key={s.label} className="text-center border border-border/60 p-5 glow-border">
                <div className="font-display text-3xl text-primary mb-1">{s.val}</div>
                <div className="text-xs tracking-widest uppercase text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 pb-32">
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent hidden lg:block"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-16">
            {timeline.map((item, i) => (
              <article
                key={item.year}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${item.side === 'right' ? 'lg:[&>div:first-child]:order-2' : ''}`}
              >
                <div className={`relative ${item.side === 'right' ? 'lg:text-right' : ''}`}>
                  {/* Year dot */}
                  <div
                    className={`absolute top-2 hidden lg:flex items-center justify-center size-3 bg-primary rounded-full ${item.side === 'left' ? '-right-10' : '-left-10'}`}
                    aria-hidden="true"
                  />
                  <div className="font-display text-6xl text-primary/20 leading-none mb-2">{item.year}</div>
                  <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-tight tracking-wide text-foreground mb-4">
                    {item.title.toUpperCase()}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
                </div>

                <div>
                  {item.image ? (
                    <div className="relative h-52 overflow-hidden clip-angle-r">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                    </div>
                  ) : (
                    <div className="h-52 border border-border/40 bg-card/30 flex items-center justify-center">
                      <span className="font-display text-7xl text-border/40 leading-none">{item.year}</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 border-t border-border/60 pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-muted-foreground text-sm mb-1">Ismerd meg a felszereléseket</p>
            <p className="font-display text-3xl tracking-wide text-foreground">TELJES FELSZERELÉS ÚTMUTATÓ</p>
          </div>
          <Link
            href="/felszereles"
            className="group flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-primary/90 transition-all duration-300 clip-angle"
          >
            Felszerelés
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
