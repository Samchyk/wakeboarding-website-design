import Link from 'next/link'

const links = {
  sport: [
    { href: '/#mi-a-wakeboard', label: 'Mi a wakeboardozás?' },
    { href: '/technikak', label: 'Technikák' },
    { href: '/tortenet', label: 'Történelem' },
    { href: '/felszereles', label: 'Felszerelés' },
  ],
  info: [
    { href: '/#biztonsag', label: 'Biztonság' },
    { href: '/#fizikai-felkeszules', label: 'Edzés és felkészülés' },
    { href: '/#kezdoknek', label: 'Kezdőknek' },
    { href: '/#vizkorulmenyek', label: 'Vízkörülmények' },
  ],
  other: [
    { href: '/blog', label: 'Blog' },
    { href: '/rolunk', label: 'Rólunk' },
    { href: '/adatvedelmi-iranyelvek', label: 'Adatvédelmi irányelvek' },
    { href: '/cookie-szabalyzat', label: 'Cookie szabályzat' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/60 mt-24" role="contentinfo">
      {/* Wave decoration */}
      <div className="relative h-1 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4" aria-label="Hungary Wakeboardozás – Kezdőlap">
              <span className="font-display text-4xl tracking-wider text-foreground leading-none block">
                HW
              </span>
              <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase block mt-1">
                HungaryWakeboardozas
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              A wakeboardozás szenvedélyének otthona Magyarországon. Felfedezés, tudás, mozgás.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-4">Sport</h3>
            <ul className="flex flex-col gap-3" role="list">
              {links.sport.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-4">Információ</h3>
            <ul className="flex flex-col gap-3" role="list">
              {links.info.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-4">Egyéb</h3>
            <ul className="flex flex-col gap-3" role="list">
              {links.other.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/60 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Hungary Wakeboardozás. Minden jog fenntartva.
          </p>
          <p className="text-xs text-muted-foreground/60 tracking-wider uppercase">
            hungarywakeboardozas.com
          </p>
        </div>
      </div>
    </footer>
  )
}
