import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Info actief lid",
  description:
    "Intern reglement, gedragscode, examenreglement en GDPR/SGOG-informatie voor actieve leden van Judoclub Goshin.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12">
      <h3 className="mb-3 text-lg font-bold uppercase tracking-tight text-judo-blue">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function ActiefLidPage() {
  return (
    <main>
      <PageHero
        eyebrow="Actieve leden"
        title="Intern reglement & gedragscode"
        lead="Wat we van elkaar verwachten op en naast de mat."
        images={[
          "/images/img/A2/451.jpg",
          "/images/img/A2/00480.jpg",
          "/images/img/A2/00490.jpg",
          "/images/img/A2/00500.jpg",
          "/images/img/A2/00510.jpg",
          "/images/img/A2/00520.jpg",
          "/images/img/A2/00530.jpg",
          "/images/img/A2/00540.jpg",
          "/images/img/A2/00550.jpg",
          "/images/img/A2/450.jpg",
        ]}
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <Section title="Inschrijving en verzekering">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-judo-ink/80">
            <li>
              Alleen leden die tijdig hun lidgeld betaald hebben mogen op de
              judomat komen. Bij betaling op datum van of na verval van de
              geldigheidsduur, kan je pas de eerstvolgende training na de
              betalingsdag meetrainen.
            </li>
            <li>
              U bent verzekerd tegen ongevallen, exclusief de opleg van de
              mutualiteit.
            </li>
            <li>
              Medische kosten die niet door de mutualiteit en/of de
              verzekering terugbetaald worden kunnen niet verhaald worden op
              de judoclub.
            </li>
            <li>
              Het bestuur houdt zich het recht voor om op een gemotiveerde
              wijze een inschrijving te weigeren of te herroepen.
            </li>
          </ul>
        </Section>

        <Section title="Gedrag en voorkomen">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-judo-ink/80">
            <li>
              Respect voor eenieder is een basisvereiste: iedereen traint met
              iedereen en vertoont sportief gedrag op de mat en daarbuiten.
            </li>
            <li>Jouw judopak is net en in goede staat.</li>
            <li>
              Je verzorgt jouw lichamelijke hygiëne en hebt kortgeknipte
              nagels.
            </li>
            <li>
              Het dragen van juwelen, ringen en elk hard voorwerp is ten
              strengste verboden.
            </li>
            <li>
              De verworven judokennis mag buiten de judozaal nooit gebruikt
              worden, met uitzondering van gevallen van wettelijke
              verdediging.
            </li>
          </ul>
        </Section>

        <Section title="Instructies voor ouders en bezoekers">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-judo-ink/80">
            <li>
              Je brengt jouw kinderen tijdig binnen en ook niet te vroeg: ze
              blijven onder jouw toezicht zolang er geen trainer op de mat
              staat. Je komt ze ook tijdig ophalen.
            </li>
            <li>
              Je wordt gevraagd jouw kind niet te vergezellen in de
              kleedkamers. Indien jouw kind zich niet zelfstandig kan
              omkleden gebeurt het omkleden thuis.
            </li>
            <li>
              Je wordt gevraagd geen telefoongesprekken te voeren in de zaal
              of de les op andere wijze te storen.
            </li>
            <li>
              Je geeft geen instructies aan jouw kind dat op de judomat
              staat, en komt niet tussen bij eventuele voorvallen &mdash; dit
              is de taak van de trainers!
            </li>
          </ul>
        </Section>

        <Section title="Algemeen">
          <p className="text-sm leading-relaxed text-judo-ink/80">
            Dit reglement kan te allen tijde gewijzigd of aangevuld worden
            door het bestuur. Eventuele wensen, opmerkingen of klachten
            kunnen aan de bestuursleden of trainers gemeld worden, of via{" "}
            <a
              href="mailto:info@goshin.be"
              className="font-semibold text-judo-blue hover:underline"
            >
              info@goshin.be
            </a>
            .
          </p>
        </Section>

        <div className="mb-12 flex flex-wrap gap-4 text-sm font-semibold">
          <Link
            href="/club#trainers"
            className="text-judo-blue hover:underline"
          >
            Trainers &rarr;
          </Link>
          <Link
            href="/club#bestuur"
            className="text-judo-blue hover:underline"
          >
            Bestuur &rarr;
          </Link>
          <Link href="/#kalender" className="text-judo-blue hover:underline">
            Kalender &rarr;
          </Link>
        </div>

        <div className="my-14 h-px bg-judo-ink/10" />

        <h2 className="mb-8 text-2xl font-black uppercase tracking-tight">
          Examenreglement
        </h2>

        <Section title="Aanwezigheidskaart">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-judo-ink/80">
            <li>Voor de start van de training dient de kaart afgegeven te worden.</li>
            <li>
              Indien je je kaart vergeten hebt, geef je je naam door aan het
              secretariaat.
            </li>
            <li>
              Indien je je kaart niet afgeeft of je naam niet doorgeeft, kan
              je geen stempel krijgen voor deze training.
            </li>
            <li>Als je door verlies een nieuwe kaart moet hebben, vragen wij hier 1€ voor.</li>
          </ul>
        </Section>

        <Section title="Examen">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-judo-ink/80">
            <li>
              Je kan pas deelnemen op het moment dat je het vereiste aantal
              lessen of stempeltjes hebt, én indien de trainer vindt dat je
              daar voldoende kennis voor hebt.
            </li>
            <li>
              Er worden 4 voorbereidende lessen gegeven voor elk examen.
              Hierbij zullen meestal twee trainers op de mat staan zodat de
              voorbereiding optimaal kan verlopen.
            </li>
            <li>
              Indien je oefent voor de overgang van een gordel vanaf groen,
              zijn er 2 extra voorbereidende lessen voorzien voorafgaand aan
              de 4 voorbereidende lessen voor het oefenen van de kata&rsquo;s.
            </li>
            <li>
              Als je examen gaat doen kunnen voor de voorbereidende lessen
              steeds technieken gevraagd worden aan de trainer. Deze worden
              dan opgenomen in de training. Maak hier gebruik van!
            </li>
            <li>
              Als je niet slaagt voor een examen tellen de
              aanwezigheidsstempels niet meer mee tot het volgende succesvolle
              examen.
            </li>
            <li className="font-semibold text-judo-blue">
              Opgelet: wie zonder geldige reden afwezig is op het examen kan
              pas de volgende keer opnieuw deelnemen!
            </li>
            <li>
              Je kan maximum 10 lessen (of stempeltjes) meenemen bij overgang
              van kleur van gordel.
            </li>
            <li>
              Een nieuwe gordel kan gekocht worden bij het clubsecretariaat
              (gekleurde streepjes krijg je).
            </li>
          </ul>
        </Section>

        <div className="my-14 h-px bg-judo-ink/10" />

        <h2 className="mb-3 text-2xl font-black uppercase tracking-tight">
          GDPR &amp; SGOG
        </h2>
        <Link
          href="/gdpr"
          className="mb-6 inline-block text-sm font-semibold text-judo-blue hover:underline"
        >
          GDPR (General Data Protection Regulation) &rarr;
        </Link>
        <p className="mb-8 text-sm leading-relaxed text-judo-ink/80">
          Onze judoclub hecht veel belang aan de veiligheid op de mat en
          naast de mat. Dit omhelst ook jouw integriteit. Judo is een
          contactsport, maar dit houdt geenszins in dat ongeoorloofd contact
          kan. Je mag van de judoka&rsquo;s en de trainers een onberispelijke
          houding verwachten.
        </p>
        <p className="mb-4 text-sm leading-relaxed text-judo-ink/80">
          We onderschrijven dan ook ten volle de 3 pijlers van de Vlaamse
          Judofederatie rond ethisch sporten:
        </p>
        <ul className="mb-8 list-disc space-y-2 pl-5 text-sm leading-relaxed text-judo-ink/80">
          <li>Individuele of persoonlijke integriteit (fysieke, psychische en seksuele);</li>
          <li>Fair play;</li>
          <li>Sociale integriteit (solidariteit, diversiteit en inclusie).</li>
        </ul>
        <p className="mb-4 text-sm leading-relaxed text-judo-ink/80">
          Mocht je toch geconfronteerd worden met ongeoorloofd gedrag die je
          fysieke of psychische integriteit schaadt of in gevaar brengt, kan
          je een mail sturen naar{" "}
          <a
            href="mailto:info@goshin.be"
            className="font-semibold text-judo-blue hover:underline"
          >
            info@goshin.be
          </a>{" "}
          of je wenden tot club-API&rsquo;s (Aanspreek-Punt Integriteit)
          Laurence of Andrea aan het secretariaat. Zij zullen jouw klacht
          ontvangen en met jou zoeken naar een gepaste oplossing.
        </p>
        <p className="mb-4 text-sm leading-relaxed text-judo-ink/80">
          In ernstige situaties wordt de voorzitter van de judoclub hiervan op
          de hoogte gesteld &mdash; pas nadat jij hiervan op de hoogte bent
          gesteld. Je kan steeds vragen om de klacht anoniem te melden aan de
          voorzitter, of je kan zelf het gesprek aangaan.
        </p>
        <p className="text-sm leading-relaxed text-judo-ink/80">
          Mocht je je niet gehoord voelen met je klacht, kan je je ook wenden
          tot de API van de Vlaamse Judofederatie (
          <a
            href="mailto:judo@ethischecommissie.com"
            className="font-semibold text-judo-blue hover:underline"
          >
            judo@ethischecommissie.com
          </a>
          ). Daarnaast kan je ook steeds bellen
          naar de hulplijn <strong>1712</strong>: ervaren hulpverleners geven
          je informatie en advies of kunnen je helpen met een goede
          doorverwijzing.
        </p>

        <p className="mt-10 text-xs text-judo-ink/40">
          Laatste aanpassing: 16/08/2020
        </p>
      </section>
    </main>
  );
}
