import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Wakeboard Felszerelés | Hungary Wakeboardozás',
  description:
    'Minden, amit a wakeboard felszerelésekről tudnod kell — deszkák, kötések, sisak, mellény, ruházat. Útmutató kezdőknek és haladóknak.',
}

const gear = [
  {
    id: '01',
    name: 'Wakeboard Deszka',
    tagline: 'Az alapvető eszköz',
    description:
      'A deszka kiválasztása az egyik legfontosabb döntés. A méret, a rocker típusa és az anyag meghatározza a lovaglás karakterét, az ugrások magasságát és a kanyarok simítását.',
    specs: [
      { label: 'Méret', value: '128–148 cm (testmagasságtól és -súlytól függ)' },
      { label: 'Rocker', value: 'Continuous, 3-stage vagy Hybrid' },
      { label: 'Felépítés', value: 'Üvegszál + wood/foam core' },
      { label: 'Kezdőknek', value: 'Szélesebb, hosszabb, folyamatos rocker' },
    ],
    tip: 'Kezdőknek: válassz középméretű, széles orrú, folyamatos rocker deszkát a stabilitásért.',
    image: '/images/equipment.png',
    imageAlt: 'Wakeboard deszka',
  },
  {
    id: '02',
    name: 'Kötések (Bindings)',
    tagline: 'Kontroll és kényelem',
    description:
      'A kötések a lovas és a deszka kapcsolatát biztosítják. Megfelelő kötés nélkül sem kontroll, sem fejlődés nem lehetséges. A lábszár rögzítése, a szög és a szorosság beállítása kulcsfontosságú.',
    specs: [
      { label: 'Típus', value: 'Nyitott orr (OT) vagy zárt (CT)' },
      { label: 'Szög', value: '0–21° (kezdőknek kisebb szög ajánlott)' },
      { label: 'Lábállás', value: 'Váll szélességű vagy kicsit szélesebb' },
      { label: 'Anyag', value: 'Eva hab + textil / teljes neopren' },
    ],
    tip: 'Győződj meg, hogy a kötés nem szorítja a vérkeringést — de ne legyen lötyögős sem.',
    image: '/images/equipment.png',
    imageAlt: 'Wakeboard kötések',
  },
  {
    id: '03',
    name: 'Sisak',
    tagline: 'Fejvédelem — kötelező',
    description:
      'Wakeboard sisak kötelező viselet minden lovas számára, különösen ugrások és trükkök esetén. Vízisportokra tervezett sisakok szükségesek, amelyek vízállóak és kényelmes vízelvezetéssel rendelkeznek.',
    specs: [
      { label: 'Típus', value: 'Félsisak vagy teljes arc fedés' },
      { label: 'Anyag', value: 'ABS héj + EPS hab belső' },
      { label: 'Igazítás', value: 'Állítható, biztonságos kapocs' },
      { label: 'Cert.', value: 'CE EN 1385 vízisport tanúsítvány' },
    ],
    tip: 'Mindig vízisport tanúsítvánnyal rendelkező sisakot vásárolj — a sí sisak nem megfelelő.',
    image: '/images/equipment.png',
    imageAlt: 'Wakeboard sisak',
  },
  {
    id: '04',
    name: 'Mentőmellény',
    tagline: 'Életmentő alapfelszerelés',
    description:
      'A mentőmellény kötelező viselet minden wakeboardozáson — csónakon és kábeles pályán egyaránt. Megfelelő úsztatóerőt és védelemet biztosít esések esetén.',
    specs: [
      { label: 'Típus', value: 'Impact vest vagy klasszikus úszó mellény' },
      { label: 'Anyag', value: 'Neopren / Nylon héj + hab mag' },
      { label: 'Méret', value: 'Testméret alapján, szoros de mozgékony' },
      { label: 'Cert.', value: 'ISO 12402 vagy EN 393 tanúsítvány' },
    ],
    tip: 'Az impact vest az ütések ellen is véd — lovaglás közben viselt alapdarab.',
    image: '/images/equipment.png',
    imageAlt: 'Wakeboard mentőmellény',
  },
  {
    id: '05',
    name: 'Kötél és rúd',
    tagline: 'A kapcsolat a húzóerőhöz',
    description:
      'A wakeboard kötél hossza és anyaga közvetlen hatással van a lovaglás karakterére. Nem nyúló, alacsony stretch kötél szükséges a pontos irányításhoz. A rúd (handle) markolata és mérete befolyásolja a kényelmet.',
    specs: [
      { label: 'Hossz', value: '18–23 méter (hajós lovagláshoz)' },
      { label: 'Anyag', value: 'Spectra / Dyneema — nem nyúló' },
      { label: 'Rúd', value: 'Eva hab markolat, 38–43 cm szélesség' },
      { label: 'Kábeles', value: 'Speciális rövidebb kötél a kábeles pályához' },
    ],
    tip: 'Soha ne használj nyúló kötelet (pl. sí kötelet) — a kontroll szinte lehetetlen lesz.',
    image: '/images/cable.png',
    imageAlt: 'Wakeboard kötél és rúd',
  },
  {
    id: '06',
    name: 'Ruházat és neopren',
    tagline: 'Védelem és kényelem',
    description:
      'A megfelelő ruházat véd a hidegtől, a napsugaraktól és a deszka okozta súrlódástól. A neopren wetsuit hidegebb vizekre ajánlott, rashguard melegebb időben ideális.',
    specs: [
      { label: 'Neopren', value: '2–3mm hideg vízre, 1mm átmenetre' },
      { label: 'Rashguard', value: 'UPF 50+ napsugárzás elleni védelem' },
      { label: 'Shorts', value: 'Boardshort vagy neopren short' },
      { label: 'Térdvédő', value: 'Jib lovagláshoz ajánlott' },
    ],
    tip: 'Hűvös hajnalon mindig vegyél fel neoprenes felsőt — a hideg meglepetés megzavarhatja a koncentrációt.',
    image: '/images/beginner.png',
    imageAlt: 'Wakeboard ruházat',
  },
]

export default function FelszerelesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-72 lg:h-96 overflow-hidden">
        <Image
          src="/images/equipment.png"
          alt="Wakeboard felszerelés"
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
            <span className="text-xs tracking-[0.3em] uppercase text-primary">Gear</span>
          </div>
          <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-wide text-foreground text-balance">
            FELSZERELÉS
          </h1>
        </div>
      </div>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <p className="text-lg text-muted-foreground leading-relaxed">
            A megfelelő felszerelés kiválasztása meghatározza a lovaglás biztonságát, kényelmét és fejlődési ütemét.
            Ez az útmutató végigvezet minden alapvető felszerelési elemen, segítséget nyújtva a helyes döntésekhez.
          </p>
          <div className="flex items-start gap-4 p-6 border border-primary/30 bg-primary/5 glow-border" role="note">
            <ShieldCheck size={20} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Biztonsági alapelv</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mentőmellény és sisak minden alkalommal kötelező viselet — kezdőknek és profiknak egyaránt.
                Soha ne kompromisszumozz a biztonsági felszerelésen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gear items */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        <div className="flex flex-col gap-20">
          {gear.map((item, i) => (
            <article
              key={item.id}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}
            >
              {/* Image */}
              <div className="relative h-64 lg:h-80 overflow-hidden clip-angle">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>

              {/* Content */}
              <div>
                <div className="font-display text-7xl text-border/30 leading-none mb-2" aria-hidden="true">
                  {item.id}
                </div>
                <div className="text-xs tracking-[0.25em] uppercase text-primary font-medium mb-2">
                  {item.tagline}
                </div>
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-wide text-foreground mb-4 text-balance">
                  {item.name.toUpperCase()}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8 text-sm">{item.description}</p>

                {/* Specs table */}
                <dl className="grid grid-cols-2 gap-3 mb-6">
                  {item.specs.map((spec) => (
                    <div key={spec.label} className="border border-border/40 p-3 bg-card/40">
                      <dt className="text-xs tracking-widest uppercase text-muted-foreground mb-1">
                        {spec.label}
                      </dt>
                      <dd className="text-sm text-foreground font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Tip */}
                <div className="flex items-start gap-3 p-4 border-l-2 border-primary/60 bg-primary/5">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="text-primary font-medium">Tipp: </span>
                    {item.tip}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 border-t border-border/60 pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-muted-foreground text-sm mb-1">Olvass többet a sportról</p>
            <p className="font-display text-3xl tracking-wide text-foreground">BLOG &amp; CIKKEK</p>
          </div>
          <Link
            href="/blog"
            className="group flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-primary/90 transition-all duration-300 clip-angle"
          >
            Blog
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
