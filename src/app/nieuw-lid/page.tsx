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
        image="/images/hero/img13.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="rounded-xl border border-judo-blue/20 bg-judo-blue/5 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-tight text-judo-blue">
            4 gratis initiatielessen
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-judo-ink/80">
            <li>
              Elke volstrekte beginneling (of ex-judoka t.e.m. blauwe gordel
              mits een periode van minstens 2 jaar inactiviteit) kan 4 gratis
              initiatielessen volgen.
            </li>
            <li>De minimumleeftijd is 5 jaar.</li>
            <li>Je bent verzekerd tegen ongevallen.</li>
            <li>Voor deze 4 lessen geven we een judopak in bruikleen.</li>
            <li className="font-semibold text-judo-blue">
              Opgelet: meisjes/vrouwen dragen een wit T-shirt onder het
              judopak!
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
              Je komt (zelfs zonder afspraak) naar de gepaste groep, vult een
              inschrijvingsformulier in, en doet meteen mee (minderjarigen
              worden vergezeld door een ouder of voogd).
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
              Je mag op de judomat komen de eerstvolgende les NA de betaling.
              Dit geldt ook voor niet-tijdig betaalde vervallen
              vergunningen; betalen op de dag van verval is te laat.
            </li>
            <li>
              Je komt wanneer je wil: op maandag en/of donderdag zonder
              enige verplichting!
            </li>
          </ul>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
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
