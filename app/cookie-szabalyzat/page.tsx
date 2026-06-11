import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Cookie Szabályzat | Hungary Wakeboardozás',
  description: 'A Hungary Wakeboardozás sütikre vonatkozó szabályzata — mit gyűjtünk és miért.',
  robots: { index: false, follow: false },
}

const cookieTypes = [
  {
    name: 'Szükséges sütik',
    required: true,
    retention: 'Munkamenet / legfeljebb 1 év',
    purpose:
      'Ezek a sütik elengedhetetlenek a weboldal alapvető működéséhez. Ide tartoznak a cookie-hozzájárulás állapotát tároló sütik is. Nem kapcsolhatók ki.',
    examples: ['cookie-consent (hozzájárulás megjegyzése)'],
  },
  {
    name: 'Analitikai sütik',
    required: false,
    retention: 'Legfeljebb 13 hónap',
    purpose:
      'Ezek a sütik anonim statisztikai adatokat gyűjtenek a weboldal látogatásairól — milyen oldalakat néznek meg a látogatók, mennyi ideig tartózkodnak az oldalon. Ezek az adatok a tartalom fejlesztését segítik.',
    examples: ['_ga, _gid (Google Analytics, ha alkalmazott)'],
  },
  {
    name: 'Funkcionális sütik',
    required: false,
    retention: 'Munkamenet',
    purpose:
      'Ezek a sütik megjegyzik a felhasználói beállításokat és preferenciákat, hogy a weboldal jobb élményt nyújtson. Ilyen lehet a nyelvi beállítás vagy a megjelenítési preferencia.',
    examples: ['Felhasználói preferenciák'],
  },
]

const sections = [
  {
    title: '1. Mi az a süti (cookie)?',
    content:
      'A süti egy kis szöveges fájl, amelyet a weboldal elhelyez a felhasználó eszközén (számítógép, okostelefon, tablet) a böngészésen keresztül. A sütik lehetővé teszik a weboldal számára, hogy megjegyezze a látogató beállításait és aktivitását.',
  },
  {
    title: '2. Hogyan kezeljük a sütikre vonatkozó hozzájárulást?',
    content:
      'Az első látogatáskor egy sávon kérjük hozzájárulásodat a nem szükséges sütikhez. Csak a szükséges sütik kerülnek automatikusan elhelyezésre. Döntésedet bármikor megváltoztathatod az oldalon megjelenő sáv elutasítása/elfogadása gombjaival, vagy böngésző beállításaiddal.',
  },
  {
    title: '3. Harmadik felek sütijei',
    content:
      'A weboldal tartalmazhat harmadik felek által biztosított szolgáltatásokat (pl. analitikai eszközök), amelyek saját sütiket is elhelyezhetnek. Ezek a harmadik felek saját adatvédelmi irányelveik szerint kezelik az adatokat, amelyekért a Hungary Wakeboardozás nem vállal felelősséget.',
  },
  {
    title: '4. Sütik letiltása és törlése',
    content:
      'A sütik kezelése böngészőbeállításokon keresztül lehetséges. A legtöbb modern böngészőben a beállítások menüben letilthatók vagy törölhetők a sütik. Megjegyezzük, hogy egyes sütik letiltása a weboldal egyes funkcióinak romlásához vagy elérhetetlenségéhez vezethet. Részletes útmutatóért látogasd meg böngésződ súgóoldalát.',
  },
  {
    title: '5. A szabályzat frissítése',
    content:
      'Fenntartjuk a jogot a jelen cookie-szabályzat módosítására. A változtatásokat a weboldal megfelelő oldalán tesszük közzé. Legutóbbi módosítás',
  },
]

export default function CookieSzabalyzatPage() {
  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors mb-10 w-fit"
        >
          <ArrowLeft size={14} />
          Vissza a főoldalra
        </Link>

        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-xs tracking-[0.3em] uppercase text-primary">Jogi</span>
        </div>
        <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide text-foreground mb-4 text-balance">
          COOKIE SZABÁLYZAT
        </h1>
        {/* Cookie table */}
        <section className="mb-16" aria-label="Süti típusok">
          <h2 className="font-medium text-foreground mb-6 text-lg border-t border-border/40 pt-8">
            Alkalmazott sütik áttekintése
          </h2>
          <div className="flex flex-col gap-4">
            {cookieTypes.map((cookie) => (
              <div
                key={cookie.name}
                className="border border-border/40 bg-card/40 p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-medium text-foreground">{cookie.name}</h3>
                  <span
                    className={`text-xs tracking-widest uppercase px-2 py-0.5 border shrink-0 ${
                      cookie.required
                        ? 'border-primary/40 text-primary bg-primary/10'
                        : 'border-border/60 text-muted-foreground'
                    }`}
                  >
                    {cookie.required ? 'Kötelező' : 'Opcionális'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{cookie.purpose}</p>
                <dl className="flex flex-col sm:flex-row gap-4 text-xs">
                  <div>
                    <dt className="text-muted-foreground/60 tracking-widest uppercase mb-0.5">Megőrzési idő</dt>
                    <dd className="text-foreground">{cookie.retention}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground/60 tracking-widest uppercase mb-0.5">Példák</dt>
                    <dd className="text-foreground">{cookie.examples.join(', ')}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Text sections */}
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.title} className="border-t border-border/40 pt-8">
              <h2 className="font-medium text-foreground mb-4 text-lg">{section.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/40 flex flex-col sm:flex-row gap-4">
          <Link
            href="/adatvedelmi-iranyelvek"
            className="text-sm text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
          >
            Adatvédelmi irányelvek megtekintése
          </Link>
          <Link
            href="/rolunk#kapcsolat"
            className="text-sm text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
          >
            Kapcsolatfelvétel
          </Link>
        </div>
      </div>
    </div>
  )
}
