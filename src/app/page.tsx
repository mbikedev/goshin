import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import Calendar from "@/components/Calendar";
import FacebookFeed from "@/components/FacebookFeed";

const HERO_IMAGES = [
  "/images/hero/img11.jpg",
  "/images/hero/img12.jpg",
  "/images/hero/img13.jpg",
  "/images/hero/img14.jpg",
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-judo-blue text-white">
        <HeroCarousel images={HERO_IMAGES} />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 py-14 sm:py-20">
          <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-widest">
            Sinds 1965 &middot; Sint-Amandsberg (Gent)
          </span>
          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Judoclub Goshin
          </h1>
          <p className="max-w-xl text-lg text-white/80 sm:text-xl">
            Recreatief en competitief judo voor iedereen tussen 6 en 99 jaar.
            Discipline, respect en werptechniek op de mat &mdash; sinds bijna
            60 jaar in Rozebroeken.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/nieuw-lid"
              className="rounded-md bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-judo-blue transition-transform hover:scale-105 hover:bg-judo-cream"
            >
              Eens proeven? 4 gratis lessen
            </Link>
            <a
              href="#trainingsuren"
              className="rounded-md border border-white/30 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
            >
              Trainingsuren
            </a>
          </div>
        </div>
      </section>

      {/* Quick info */}
      <section
        id="trainingsuren"
        className="mx-auto -mt-10 max-w-6xl px-5 sm:-mt-14"
      >
        <div className="grid gap-6 rounded-xl bg-white p-6 shadow-xl shadow-black/10 sm:grid-cols-3 sm:p-8">
          <div className="flex items-center gap-4">
            <Image
              src="/images/img/A0/LagoRozebroeken.png"
              alt="LAGO Gent Rozebroeken"
              width={148}
              height={148}
              className="h-20 w-20 shrink-0 object-contain"
            />
            <div>
              <h2 className="mb-2 text-xs font-bold uppercase tracking-widest text-judo-blue">
                Locatie
              </h2>
              <p className="text-sm leading-relaxed text-judo-ink/80">
                Sporthal Rozebroeken
                <br />
                Victor Braeckmanlaan 180
                <br />
                9040 Sint-Amandsberg (Gent)
              </p>
            </div>
          </div>
          <div className="sm:border-l sm:border-judo-ink/10 sm:pl-6">
            <h2 className="mb-2 text-xs font-bold uppercase tracking-widest text-judo-blue">
              Trainingsdagen
            </h2>
            <p className="text-sm leading-relaxed text-judo-ink/80">
              Maandag en donderdag
              <br />
              Groep 1 (5&ndash;±10j): 18u&ndash;19u
              <br />
              Groep 2 (±10&ndash;±14j): 19u&ndash;20u15
              <br />
              Groep 3 (±14j+): 20u15&ndash;21u45
            </p>
          </div>
          <div className="sm:border-l sm:border-judo-ink/10 sm:pl-6">
            <h2 className="mb-2 text-xs font-bold uppercase tracking-widest text-judo-blue">
              Instappen
            </h2>
            <p className="text-sm leading-relaxed text-judo-ink/80">
              Kom gewoon langs, zonder afspraak, en volg 4 gratis
              initiatielessen.{" "}
              <Link
                href="/nieuw-lid"
                className="font-semibold text-judo-blue hover:underline"
              >
                Lees meer &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* CTA box + Calendar + Facebook feed */}
      <section id="kalender" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="relative overflow-hidden rounded-xl shadow-sm">
              <div className="relative h-56 w-full sm:h-64">
                <Image
                  src="/images/hero/img4.jpg"
                  alt="Judoka's tijdens een grip"
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-judo-blue/90 via-judo-blue/20 to-transparent" />
              </div>
              <div className="bg-white p-6 text-center sm:p-8">
                <p className="text-lg font-black uppercase tracking-tight text-judo-ink sm:text-xl">
                  Judoclub Goshin
                </p>
                <p className="mt-2 text-sm text-judo-ink/70">
                  wil recreatief en competitief judo aanbieden voor iedereen
                  tussen 6 en 99 jaar
                </p>
                <Link
                  href="/nieuw-lid"
                  className="mt-5 inline-block rounded-md bg-judo-blue px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-transform hover:scale-105 hover:bg-judo-blue-dark"
                >
                  Eens proeven?
                </Link>
              </div>
            </div>

            <Calendar />
          </div>

          <div className="lg:col-span-1">
            <FacebookFeed />
          </div>
        </div>
      </section>

      {/* News */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-judo-blue">
            Nieuws
          </h2>
          <div className="rounded-xl bg-judo-cream p-6 sm:p-8">
            <p className="mb-4 text-lg font-black uppercase tracking-tight text-judo-ink">
              Proficiat! examenupdate 12/&rsquo;21
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/Trainers/rita.jpg"
                  alt="Rita Vercauteren"
                  width={72}
                  height={72}
                  className="h-18 w-18 shrink-0 rounded-full object-cover"
                />
                <p className="text-sm text-judo-ink/80">
                  Hoofdtrainer <strong>Rita Vercauteren</strong> haalde op
                  26.11.2021 haar <strong>7e Dan</strong>-graad. PROFICIAT!
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Image
                  src="/images/Trainers/franklin.jpg"
                  alt="Franklin Pereira Reyes"
                  width={72}
                  height={72}
                  className="h-18 w-18 shrink-0 rounded-full object-cover"
                />
                <p className="text-sm text-judo-ink/80">
                  Op 11.12.2021 haalde trainer{" "}
                  <strong>Franklin Pereira Reyes</strong> zijn{" "}
                  <strong>6e Dan</strong>-graad. PROFICIAT!
                </p>
              </div>
            </div>
            <a
              href="https://www.facebook.com/judoclubgoshin"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm font-semibold text-judo-blue hover:underline"
            >
              Meer nieuws op Facebook &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-judo-blue py-20 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Klaar om op de mat te stappen?
            </h2>
            <p className="mt-2 max-w-xl text-white/70">
              Vanaf 5 jaar, elke maandag en donderdag &mdash; kom gewoon eens
              kijken of meteen meetrainen.
            </p>
          </div>
          <Link
            href="/nieuw-lid"
            className="shrink-0 rounded-md bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-judo-blue transition-transform hover:scale-105 hover:bg-judo-cream"
          >
            Info nieuw lid
          </Link>
        </div>
      </section>
    </main>
  );
}
