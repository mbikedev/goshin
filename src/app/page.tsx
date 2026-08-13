import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-judo-blue text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 14px)",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-24 sm:py-32">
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
        <div className="grid gap-4 rounded-xl bg-white p-6 shadow-xl shadow-black/10 sm:grid-cols-3 sm:p-8">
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

      {/* Why Goshin */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-judo-blue">
          Waarom Goshin
        </h2>
        <p className="mb-10 max-w-2xl text-3xl font-black uppercase tracking-tight text-judo-ink">
          Een club met geschiedenis, discipline en topcoaching
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Erkende trainers",
              body: "Onze hoofdtrainers dragen de 7e en 6e Dan en coachten op nationaal en internationaal niveau.",
            },
            {
              title: "Recreatief én competitief",
              body: "Train zonder verplichtingen, of bouw mee aan een competitiecarrière. Jij bepaalt het tempo.",
            },
            {
              title: "191 m² tatami",
              body: "Een ruime, erkende dojo in Sporthal Rozebroeken, aangesloten bij Judo Vlaanderen en de IJF.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-judo-ink/10 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 h-1 w-10 rounded-full bg-judo-blue" />
              <h3 className="mb-2 text-lg font-bold uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-judo-ink/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* News */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-judo-blue">
            Nieuws
          </h2>
          <div className="rounded-xl bg-judo-cream p-6 sm:p-8">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-judo-blue">
              Proficiat!
            </p>
            <p className="text-judo-ink/80">
              Hoofdtrainer <strong>Rita Vercauteren</strong> haalde op
              26.11.2021 haar <strong>7e Dan</strong>-graad. Op 11.12.2021
              haalde trainer <strong>Franklin Pereira Reyes</strong> zijn{" "}
              <strong>6e Dan</strong>-graad. Proficiat aan beiden!
            </p>
            <a
              href="https://www.facebook.com/judoclubgoshin"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-judo-blue hover:underline"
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
