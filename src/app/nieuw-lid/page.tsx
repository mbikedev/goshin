import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Info nieuw lid",
  description:
    "4 gratis initiatielessen, inschrijvingsvoorwaarden en lidgeld bij Judoclub Goshin Sint-Amandsberg.",
};

export default function NieuwLidPage() {
  return (
    <main>
      <PageHero
        eyebrow="Nieuwe leden"
        title="Informatie voor nieuwe leden"
        lead="Kom gewoon eens langs en proef gratis van judo, zonder verplichtingen."
        image="/images/hero/img3.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="rounded-xl border border-judo-blue/20 bg-judo-blue/5 p-6 sm:p-8">
          <h2 className="mb-5 text-2xl font-black uppercase tracking-tight text-judo-blue">
            4 gratis initiatielessen
          </h2>
          <ul className="space-y-4 text-sm leading-relaxed text-judo-ink/80">
            <li className="flex gap-3">
              <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-judo-blue">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.415l-7.25 7.25a1 1 0 01-1.415 0l-3.25-3.25a1 1 0 111.415-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>
                Elke volstrekte beginneling (of ex-judoka t.e.m. blauwe gordel
                mits een periode van <strong>minstens 2 jaar</strong> inactiviteit)
                kan 4 gratis initiatielessen volgen.
              </span>
            </li>
            <li className="flex gap-3">
              <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-judo-blue">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.415l-7.25 7.25a1 1 0 01-1.415 0l-3.25-3.25a1 1 0 111.415-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>De minimumleeftijd is 5 jaar.</span>
            </li>
            <li className="flex gap-3">
              <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-judo-blue">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.415l-7.25 7.25a1 1 0 01-1.415 0l-3.25-3.25a1 1 0 111.415-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Je bent verzekerd tegen ongevallen.</span>
            </li>
            <li className="flex gap-3">
              <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-judo-blue">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.415l-7.25 7.25a1 1 0 01-1.415 0l-3.25-3.25a1 1 0 111.415-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Voor deze 4 lessen geven we een judopak in bruikleen.</span>
            </li>
            <li className="flex gap-3 font-semibold text-judo-blue">
              <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l6.28 11.19c.75 1.334-.213 2.987-1.744 2.987H3.72c-1.53 0-2.493-1.653-1.744-2.987l6.28-11.19zM11 14a1 1 0 11-2 0 1 1 0 012 0zm-.25-6.75a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z" clipRule="evenodd" />
              </svg>
              <span>
                Opgelet: meisjes/vrouwen dragen een wit T-shirt onder het
                judopak!
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-judo-ink/10 bg-white p-6 shadow-sm">
            <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-judo-blue text-sm font-black text-white">
              1
            </span>
            <h3 className="mb-2 font-bold uppercase tracking-tight">
              1ste les
            </h3>
            <p className="text-sm leading-relaxed text-judo-ink/70">
              Je komt (zelfs zonder afspraak) naar de{" "}
              <Link
                href="/#trainingsuren"
                className="font-semibold text-judo-blue hover:underline"
              >
                gepaste groep
              </Link>
              , vult een inschrijvingsformulier in, en doet meteen mee
              (minderjarigen worden vergezeld door een ouder of voogd).
            </p>
          </div>
          <div className="rounded-xl border border-judo-ink/10 bg-white p-6 shadow-sm">
            <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-judo-blue text-sm font-black text-white">
              2
            </span>
            <h3 className="mb-2 font-bold uppercase tracking-tight">
              2de, 3de en 4de les
            </h3>
            <p className="text-sm leading-relaxed text-judo-ink/70">
              Op door jou vast te leggen datums. Deze datums kunnen niet meer
              veranderd worden &mdash; dit wordt opgelegd door de
              verzekeringspolis.
            </p>
          </div>
          <div className="rounded-xl border border-judo-ink/10 bg-white p-6 shadow-sm">
            <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-judo-blue text-sm font-black text-white">
              3
            </span>
            <h3 className="mb-2 font-bold uppercase tracking-tight">
              Na de 4de les
            </h3>
            <p className="text-sm leading-relaxed text-judo-ink/70">
              Je beslist over het al dan niet definitief inschrijven. Je geeft
              het gebruikte judopak terug af; nadien schaf je zelf een
              judopak aan (dit kan vrijblijvend via de judoclub).
            </p>
          </div>
          <div className="rounded-xl border border-judo-ink/10 bg-white p-6 shadow-sm">
            <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-judo-blue text-sm font-black text-white">
              4
            </span>
            <h3 className="mb-2 font-bold uppercase tracking-tight">
              Verzekering
            </h3>
            <p className="text-sm leading-relaxed text-judo-ink/70">
              Vanaf je eerste les ben je verzekerd tegen ongevallen &mdash;
              een gerust gevoel voor jou en je ouders.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-black uppercase tracking-tight">
            Inschrijving
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-judo-ink/80">
            <li>
              Je vult het inschrijvingsformulier in en ondertekent het
              (minderjarigen worden vergezeld door een ouder of voogd).
            </li>
            <li>
              Je betaalt het jaarlijkse inschrijvingsgeld:{" "}
              <strong>145 €/jaar</strong> (vanaf het derde lid van eenzelfde
              gezin <strong>100 €/jaar</strong>).
            </li>
            <li>
              Je mag op de judomat komen de eerstvolgende les{" "}
              <strong className="text-judo-blue">NA</strong> de betaling.
              Dit geldt ook voor niet-tijdig betaalde vervallen
              vergunningen; betalen op de dag van verval is te laat.
            </li>
            <li>
              Je komt wanneer je wil: op maandag en/of donderdag zonder
              enige verplichting! Zie{" "}
              <Link
                href="/#kalender"
                className="font-semibold text-judo-blue hover:underline"
              >
                kalender
              </Link>
              .
            </li>
          </ul>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/actief-lid"
            className="rounded-xl border border-judo-ink/10 bg-white p-5 font-semibold text-judo-ink transition-colors hover:border-judo-blue/40 hover:text-judo-blue"
          >
            Intern reglement &amp; gedragscode &rarr;
          </Link>
          <Link
            href="/club"
            className="rounded-xl border border-judo-ink/10 bg-white p-5 font-semibold text-judo-ink transition-colors hover:border-judo-blue/40 hover:text-judo-blue"
          >
            Onze trainers &rarr;
          </Link>
          <Link
            href="/club/getuigenissen"
            className="rounded-xl border border-judo-ink/10 bg-white p-5 font-semibold text-judo-ink transition-colors hover:border-judo-blue/40 hover:text-judo-blue"
          >
            Getuigenissen &rarr;
          </Link>
          <Link
            href="/judo"
            className="rounded-xl border border-judo-ink/10 bg-white p-5 font-semibold text-judo-ink transition-colors hover:border-judo-blue/40 hover:text-judo-blue"
          >
            De judosport &rarr;
          </Link>
        </div>

        <p className="mt-10 text-xs text-judo-ink/40">
          Laatste aanpassing: 07/08/2020
        </p>
      </section>
    </main>
  );
}
