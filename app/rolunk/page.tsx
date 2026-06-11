'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Send, CheckCircle } from 'lucide-react'

const values = [
  {
    id: '01',
    title: 'Szenvedély',
    desc: 'A wakeboardozás több mint sport — életstílus. Minden cikk, tipp és tartalom a sport iránti mély szeretetből fakad.',
  },
  {
    id: '02',
    title: 'Hitelesség',
    desc: 'Csak olyan dolgokat osztunk meg, amit magunk is kipróbáltunk vagy alaposan utánajártunk. Nincs felesleges tartalom.',
  },
  {
    id: '03',
    title: 'Közösség',
    desc: 'A wakeboardozás a vizen szerzett élmények és az emberek közötti kapcsolatokról szól. A közösség a sport lelke.',
  },
  {
    id: '04',
    title: 'Fejlődés',
    desc: 'Akár kezdő, akár haladó vagy — a fejlődés soha nem áll meg. Ez a platform a folyamatos tanulást és inspirációt szolgálja.',
  },
]

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'A név megadása kötelező.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Érvényes email-cím szükséges.'
    if (!form.message.trim() || form.message.length < 20)
      e.message = 'Az üzenet legalább 20 karaktert tartalmazzon.'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-6 text-center border border-primary/30 bg-primary/5 glow-border">
        <CheckCircle size={40} className="text-primary" aria-hidden="true" />
        <div>
          <p className="font-display text-3xl tracking-wide text-foreground mb-2">KÖSZÖNJÜK!</p>
          <p className="text-sm text-muted-foreground max-w-xs">
            Üzenetedet megkaptuk. Hamarosan visszajelzünk.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6" aria-label="Kapcsolatfelvételi űrlap">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
          Neved <span className="text-primary" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Teljes neved"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="bg-input border border-border/60 focus:border-primary/60 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm outline-none transition-colors w-full"
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-xs text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
          Email <span className="text-primary" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="email@pelda.hu"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="bg-input border border-border/60 focus:border-primary/60 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm outline-none transition-colors w-full"
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-xs text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
          Üzenet <span className="text-primary" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Írd le, mit szeretnél mondani..."
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="bg-input border border-border/60 focus:border-primary/60 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm outline-none transition-colors w-full resize-none"
        />
        {errors.message && (
          <p id="message-error" role="alert" className="text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="group flex items-center justify-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-primary/90 transition-all duration-300 clip-angle w-full sm:w-auto"
      >
        Üzenet küldése
        <Send size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
      </button>
    </form>
  )
}

export default function RolunkPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-72 lg:h-96 overflow-hidden">
        <Image
          src="/images/about.png"
          alt="Magyar tó naplementekor"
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
            <span className="text-xs tracking-[0.3em] uppercase text-primary">Rólunk</span>
          </div>
          <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-wide text-foreground text-balance">
            KI VAGYUNK<br />MI?
          </h1>
        </div>
      </div>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary">Misszió</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] leading-[0.95] tracking-wide text-foreground mb-8 text-balance">
              A WAKEBOARDOZÁS SZENVEDÉLYÉNEK OTTHONA
            </h2>
            <div className="flex flex-col gap-5 text-muted-foreground leading-relaxed">
              <p>
                A Hungary Wakeboardozás egy szenvedélyes projekt — nem cég, nem brand, hanem valódi érdeklődés
                és elkötelezettség szülte platform. Célunk, hogy a wakeboardozást megismertessük minél több
                emberrel Magyarországon.
              </p>
              <p>
                Hiteles tartalmakat, alapos technikaleírásokat, részletes felszerelés-útmutatókat és inspiráló
                cikkeket készítünk — mindezt azzal a céllal, hogy a sport iránt érdeklődők megtalálják a
                szükséges tudást és motivációt.
              </p>
              <p>
                A wakeboardozás közösség befogadó és szenvedélyes. Szeretnénk, ha ez a platform ugyanolyan
                érzést adna — hogy itthon is van egy hely, ahol a vízi élet iránt érdeklődők otthon érzik magukat.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="flex flex-col gap-4" role="list" aria-label="Értékeink">
            {values.map((val) => (
              <div
                key={val.id}
                className="flex items-start gap-5 p-6 border border-border/40 hover:border-primary/30 bg-card/40 hover:bg-card transition-all duration-300 group"
                role="listitem"
              >
                <div
                  className="font-display text-4xl text-border/40 group-hover:text-primary/30 transition-colors shrink-0 leading-none"
                  aria-hidden="true"
                >
                  {val.id}
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                    {val.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section
        id="kapcsolat"
        className="bg-card/30 border-t border-border/60 py-20 lg:py-32"
        aria-label="Kapcsolat"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-primary" aria-hidden="true" />
                <span className="text-xs tracking-[0.3em] uppercase text-primary">Kapcsolat</span>
              </div>
              <h2 className="font-display text-[clamp(2rem,5vw,4rem)] leading-[0.95] tracking-wide text-foreground mb-6 text-balance">
                ÍRJ NEKÜNK!
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
                Kérdésed van a wakeboardozásról? Szeretnéd megosztani tapasztalataid, vagy együttműködhetnél
                velünk? Örömmel olvassuk az üzeneteidet.
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4 p-4 border border-border/40 bg-card/40">
                  <div className="size-8 flex items-center justify-center border border-primary/40 shrink-0" aria-hidden="true">
                    <span className="text-primary text-xs">@</span>
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Email</div>
                    <a
                      href="mailto:info@hungarywakeboardozas.com"
                      className="text-sm text-foreground hover:text-primary transition-colors"
                    >
                      info@hungarywakeboardozas.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
