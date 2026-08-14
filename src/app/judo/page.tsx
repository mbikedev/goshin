import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "De judosport",
  description:
    "Ontstaan en geschiedenis van judo, de belangrijkste technieken, graduatie en wedstrijdvormen &mdash; uitgelegd door Judoclub Goshin.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-14">
      <h2 className="mb-5 text-2xl font-black uppercase tracking-tight">
        {title}
      </h2>
      <div className="space-y-4 text-sm leading-relaxed text-judo-ink/80">
        {children}
      </div>
    </div>
  );
}

export default function JudoPage() {
  return (
    <main>
      <PageHero
        eyebrow="De judosport"
        title="Judo: de zachte weg"
        lead="Van Japanse zelfverdedigingskunst tot olympische topsport."
        image="/images/img/A4/img4.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <Section title="Ontstaan & geschiedenis">
          <p>
            Judo is van oorsprong een Japanse zelfverdedigingskunst die
            geïntroduceerd werd door meester Jigoro Kano. Na een grondige
            studie van het oude jujutsu ontwikkelde hij zelf een systeem dat
            in 1882 resulteerde in de opening van een eigen school onder de
            naam Kodokan-judo &mdash; school tot het onderricht van de
            zachte weg (<em>ju</em> = zacht of meegevend en <em>do</em> =
            (levens)weg).
          </p>
          <p>
            Jigoro Kano had bij de opbouw van de sport de bedoeling om vooral
            in te zetten op techniek en minder op kracht. Hij besteedde dan
            ook veel aandacht aan het geestelijke aspect, hetgeen in 1922
            uiteindelijk zijn vervolmaking kreeg met twee spreuken:
          </p>
          <div className="float-right ml-5 mb-2 w-32 shrink-0 sm:w-40">
            <Image
              src="/images/img/A4/jigoro-kano.jpg"
              alt="Meester Jigoro Kano"
              width={453}
              height={800}
              className="w-full rounded-lg border border-judo-ink/10"
            />
            <p className="mt-1 text-center text-xs text-judo-ink/50">
              Meester Jigoro Kano
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-judo-blue/20 bg-judo-blue/5 p-5">
              <p className="font-bold text-judo-blue">Seiryoku-zen&rsquo;yo</p>
              <p className="mt-1 text-xs">
                Maximale effectiviteit met minimale inzet &mdash; de kracht
                van de tegenstander gebruiken om hem ten val te brengen.
              </p>
            </div>
            <div className="rounded-xl border border-judo-blue/20 bg-judo-blue/5 p-5">
              <p className="font-bold text-judo-blue">Jita Kyoei</p>
              <p className="mt-1 text-xs">
                Wederzijds profijt en welbevinden &mdash; leren samenwerken
                om zich de vaardigheden eigen te maken.
              </p>
            </div>
          </div>
          <p>
            Na een moeilijke start en minachting van andere jutsu-scholen
            brak het Kodokan-judo door in 1886, toen de hoofdstedelijke
            politie van Tokyo een tornooi inrichtte: 15 judoka&rsquo;s van
            meester Kano tegen 15 jutsuka&rsquo;s van meester Totsuka. Het
            werd een 13-0 overwinning voor het Kodokan.
          </p>
          <p>
            De sport verspreidde zich over Japan en later over gans de
            wereld. Door de omstandigheden van de Tweede Wereldoorlog kreeg
            het judo een ernstige terugslag, niet alleen in Japan, maar ook
            elders. Na de oorlog steeg het enthousiasme voor judo hoog door
            geheel Japan; de eerste judokampioenschappen werden gehouden in
            1948.
          </p>
          <p>
            In Europa werd de &ldquo;Europese Judo Unie&rdquo; (EJU) (weer)
            opgericht in 1948 en de &ldquo;Internationale Judo
            Federatie&rdquo; (IJF) kwam tot stand in 1953. Dit leidde tot de
            organisatie van het 1e Wereldkampioenschap Judo bij de mannen in
            1956 &mdash; bij de vrouwen duurde dit tot 1980. In 1964 werd
            judo bij de mannen tevens een Olympische sport; bij de vrouwen
            duurde dit tot 1992.
          </p>
        </Section>

        <Section title="Beoefening">
          <p>
            De judoka die een techniek uitvoert heet <em>tori</em>, de
            judoka die een techniek ondergaat heet <em>uke</em>. Een
            hoofdindeling van de judopraktijk maakt onderscheid in:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>tachi-waza</strong> (staande techniek(en); bij randori:
              staand gevecht)
            </li>
            <li>
              <strong>ne-waza</strong> (grondtechniek(en); bij randori:
              gevecht op de grond)
            </li>
          </ul>
          <p>
            Daarnaast dient de judoka goed de techniek van het{" "}
            <em>ukemi-waza</em> (valbreken) te beheersen. De diverse
            gevechtstechnieken worden verdeeld in:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>nage-waza</strong> (werptechniek, worpen)
            </li>
            <li>
              <strong>katame-waza</strong> (controletechniek)
            </li>
            <li>
              <strong>atemi-waza</strong> (slag-, stoot- en traptechnieken)
            </li>
          </ul>
          <p>
            Bij oefenwedstrijden (randori) of officiële wedstrijden zijn
            alleen werptechnieken (nage-waza) en controletechnieken
            (katame-waza) toegestaan. Atemi-waza zijn daar (streng) verboden
            technieken, maar ze komen wel voor in een aantal kata&rsquo;s.
          </p>
          <p>De verschillende werptechnieken kunnen als volgt worden ingedeeld:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>ashi-waza</strong> (beenworpen): uitgevoerd met het
              been of de voet, op een been of voet van de tegenstander
              nadat die uit balans is gebracht.
            </li>
            <li>
              <strong>koshi-waza</strong> (heupworpen): met behulp van de
              heup, waarbij de tegenstander over de heup geworpen wordt.
            </li>
            <li>
              <strong>te-waza</strong> (arm- en schouderworpen): eigenlijk
              handtechnieken.
            </li>
            <li>
              <strong>sutemi-waza</strong> (offerworpen): de uitvoerder laat
              zich vallen en &lsquo;offert&rsquo; zo het eigen lichaam om de
              tegenstander te werpen.
            </li>
          </ul>
          <p>De verschillende controletechnieken worden onderverdeeld in:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>osae-komi-waza</strong> (houdgrepen): de tegenstander
              onder controle houden op de grond.
            </li>
            <li>
              <strong>ude-kansetsu-waza</strong> (armklemmen): het
              ellebooggewricht immobiliseren.
            </li>
            <li>
              <strong>shime-waza</strong> (verwurgingen).
            </li>
          </ul>
          <p>
            <strong>Kata:</strong> het judo kent een aantal kata (vormen)
            waarin de opgenomen judotechnieken op formele wijze dienen te
            worden uitgevoerd. Kata kunnen gezien worden als de
            &lsquo;grammatica&rsquo; of de &lsquo;ruggengraat&rsquo; van het
            judo, en vormen ijkpunten voor de techniek. Het uitvoeren van
            kata is een verplicht onderdeel van het danexamen.
          </p>
        </Section>

        <Section title="Graduatie">
          <p>
            Ter ondersteuning van het educatief proces wordt een systeem van
            Kyu-graden en Dan-graden gehanteerd. Om die graden te kunnen
            behalen moet de judoka zijn kennis van de judotechnieken kunnen
            aantonen.
          </p>
          <p>
            De <strong>Kyu-graden</strong> (leerlinggraden), van 6e Kyu
            (witte gordel) tot 1e Kyu (bruine gordel), kan je behalen in je
            club. Ze worden toegekend door de hoofdtrainer, die deze taak in
            eer en geweten uitvoert.
          </p>
          <p>
            De <strong>Dan-graden</strong> (Meestergraden), van 1e Dan tot
            10e Dan, worden uitgereikt door de Gradencommissie van Judo
            Vlaanderen. Hogere Dan-graden, zoals 11e en 12e Dan, worden als
            eerbewijs uitgereikt.{" "}
            <a
              href="https://www.judovlaanderen.be/graden-techniek/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-judo-blue hover:underline"
            >
              Klik hier voor meer info.
            </a>
          </p>
        </Section>

        <Section title="Wedstrijd (Shiai)">
          <p>
            Judoka&rsquo;s worden bij wedstrijden naar leeftijd en gewicht
            ingedeeld. Bij het betreden van de mat of tatami draagt elke
            deelnemer ofwel een rode of witte gordel, ofwel &mdash; bij
            nationale en internationale kampioenschappen &mdash; een wit of
            blauw judopak. De scheidsrechters leiden de wedstrijd. De
            wedstrijdduur hangt af van de competitie waarin men speelt en kan
            variëren van 2 tot 4 minuten. Judowedstrijden kunnen zowel
            individueel als per ploeg georganiseerd worden.
          </p>
          <p>
            De <strong>Tsukinami Shiai</strong> is een maandelijkse
            wedstrijd voor judoka&rsquo;s. Shiai is een deel van het
            leerprogramma van het judo en onlosmakelijk verbonden aan de
            vorming van een Dan-graad. Op de Tsukinami Shiai kan men de
            nodige SDS-punten halen om als wedstrijdjudoka examen af te
            leggen voor een Dan-graad.{" "}
            <a
              href="https://www.judovlaanderen.be/graden-techniek/shiai/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-judo-blue hover:underline"
            >
              Klik hier voor meer info.
            </a>
          </p>
          <p>
            Veel judoka&rsquo;s nemen nooit deel aan officiële wedstrijden en
            beoefenen de judosport recreatief. De pedagogische waarden van
            het recreatief judo zijn reeds meerdere malen aangetoond.
          </p>
        </Section>

        <p className="text-xs text-judo-ink/40">
          Laatste aanpassing: 13/12/2021
        </p>
      </section>
    </main>
  );
}
