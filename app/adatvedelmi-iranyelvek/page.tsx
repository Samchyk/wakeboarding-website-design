import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Adatvédelmi Irányelvek | Hungary Wakeboardozás",
  description:
    "A Hungary Wakeboardozás adatvédelmi irányelvei — hogyan kezeljük személyes adataidat.",
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: "1. Bevezetés",
    content: `A Hungary Wakeboardozás (a továbbiakban: „weboldal", „mi") elkötelezett felhasználóinak személyes adatai védelme mellett. Ez az adatvédelmi irányelv leírja, hogy milyen adatokat gyűjtünk, hogyan használjuk fel azokat, és milyen jogok illetik meg a felhasználókat az Európai Unió Általános Adatvédelmi Rendelete (GDPR) és a vonatkozó magyar jogszabályok alapján.

A weboldal használatával elfogadod a jelen adatvédelmi irányelvekben foglaltakat. Amennyiben nem értesz egyet az irányelvekkel, kérjük, ne használd a weboldalt.`,
  },
  {
    title: "2. Az adatkezelő",
    content: `Adatkezelő: Hungary Wakeboardozás
Weboldal: hungarywakeboardozas.com
Email: info@hungarywakeboardozas.com

Amennyiben kérdésed van adatkezeléssel kapcsolatban, az alábbi elérhetőségeken veheted fel velünk a kapcsolatot.`,
  },
  {
    title: "3. Gyűjtött adatok",
    content: `A weboldal a következő típusú adatokat gyűjtheti:

**Kapcsolatfelvételi adatok**: Ha kitöltöd a kapcsolatfelvételi űrlapot, megadod nevedet, email-címedet és üzenetedet. Ezeket kizárólag az üzenet megválaszolásához használjuk fel.

**Sütik (cookie) adatok**: A weboldal sütiket használ a felhasználói élmény javítása érdekében. Részletek a Cookie Szabályzatban találhatók.

**Technikai adatok**: A weboldallátogatások során automatikusan rögzíthetők technikai adatok (IP-cím, böngésző típusa, operációs rendszer) statisztikai célból.`,
  },
  {
    title: "4. Az adatkezelés célja és jogalapja",
    content: `Az általunk kezelt adatok célja:
- Kapcsolatfelvételi kérések megválaszolása (jogalap: szerződés teljesítése / hozzájárulás)
- A weboldal működésének javítása és statisztikai elemzés (jogalap: jogos érdek)
- Süti preferenciák megjegyzése (jogalap: hozzájárulás)

Kizárólag olyan célokra kezeljük az adatokat, amelyekre gyűjtésük megtörtént.`,
  },
  {
    title: "5. Adatmegőrzési idő",
    content: `A kapcsolatfelvételi üzeneteket legfeljebb 1 évig őrizzük meg, vagy amíg az ügy lezárul.

A süti-alapú adatokat a sütik típusától függően legfeljebb 13 hónapig őrizzük meg.

Statisztikai adatok anonimizált formában kerülnek tárolásra — személyazonosításra alkalmas adatokat nem őrzünk meg.`,
  },
  {
    title: "6. Adattovábbítás és harmadik felek",
    content: `A Hungary Wakeboardozás nem adja el, nem adja bérbe és nem osztja meg személyes adataidat harmadik felekkel kereskedelmi célból.

Adatok továbbítása harmadik félnek kizárólag az alábbi esetekben lehetséges:
- Jogszabályi kötelezettség teljesítése érdekében (pl. hatósági megkeresés)
- A weboldal üzemeltetéséhez szükséges szolgáltatók részére (pl. hosting, analitika), akik adatfeldolgozói szerződéssel kötöttek

Az esetlegesen alkalmazott analitikai eszközök (pl. Google Analytics) GDPR-konform formában működnek.`,
  },
  {
    title: "7. A felhasználók jogai",
    content: `A GDPR alapján az alábbi jogok illetnek meg:

**Hozzáférési jog**: Jogod van tájékoztatást kérni a kezelt adataidról.

**Helyesbítési jog**: Jogod van pontatlan vagy hiányos adataid kijavíttatásához.

**Törlési jog (elfeledtetés joga)**: Kérheted személyes adataid törlését, ha azok kezelése nem szükséges tovább.

**Adathordozhatóság joga**: Kérheted adataidat géppel olvasható formátumban.

**Tiltakozáshoz való jog**: Tiltakozhatsz adataid kezelése ellen, ha az jogos érdeken alapul.

Jogaid érvényesítéséhez küldj emailt az info@hungarywakeboardozas.com címre.`,
  },
  {
    title: "8. Biztonsági intézkedések",
    content: `A Hungary Wakeboardozás megfelelő technikai és szervezési intézkedéseket alkalmaz a személyes adatok védelme érdekében. A weboldal HTTPS-protokollt alkalmaz az adatátvitel titkosítása érdekében.

Bár minden szükséges óvintézkedést megteszünk, az internetes adatátvitel teljesen biztonságos volta nem garantálható.`,
  },
  {
    title: "9. Panaszjog",
    content: `Ha úgy véled, adataidat jogellenesen kezeljük, jogod van panaszt tenni a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH):

Nemzeti Adatvédelmi és Információszabadság Hatóság
Cím: 1055 Budapest, Falk Miksa utca 9-11.
Weboldal: naih.hu
Telefon: +36-1-391-1400`,
  },
  {
    title: "10. Az irányelvek módosítása",
    content: `Fenntartjuk a jogot jelen adatvédelmi irányelvek módosítására. A változtatásokról a weboldal főoldalán tájékoztatjuk a látogatókat. A módosítás hatályba lépése után a weboldal további használata az új irányelvek elfogadásának minősül.
`,
  },
];

export default function AdatvedelmiPage() {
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
          <span className="text-xs tracking-[0.3em] uppercase text-primary">
            Jogi
          </span>
        </div>
        <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide text-foreground mb-4 text-balance">
          ADATVÉDELMI IRÁNYELVEK
        </h1>
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-border/40 pt-8"
            >
              <h2 className="font-medium text-foreground mb-4 text-lg">
                {section.title}
              </h2>
              <div className="flex flex-col gap-4">
                {section.content.split("\n\n").map((para, i) => {
                  if (para.startsWith("- ")) {
                    const items = para
                      .split("\n")
                      .filter((l) => l.startsWith("- "));
                    return (
                      <ul
                        key={i}
                        className="flex flex-col gap-2 ml-4"
                        role="list"
                      >
                        {items.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span
                              className="shrink-0 mt-1.5 size-1 rounded-full bg-primary/60"
                              aria-hidden="true"
                            />
                            {item.slice(2)}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  const html = para.replace(
                    /\*\*(.*?)\*\*/g,
                    '<strong class="text-foreground">$1</strong>',
                  );
                  return (
                    <p
                      key={i}
                      className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/40 flex flex-col sm:flex-row gap-4">
          <Link
            href="/cookie-szabalyzat"
            className="text-sm text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
          >
            Cookie Szabályzat megtekintése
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
  );
}
