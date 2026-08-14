import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import TrainerGrid from "@/components/TrainerGrid";

export const metadata: Metadata = {
  title: "De club",
  description:
    "Maak kennis met de trainers en het bestuur van Judoclub Goshin vzw, en ontdek onze geschiedenis sinds 1965.",
};

const trainers = [
  {
    name: "Rita Vercauteren",
    born: "1952",
    grade: "Zwarte gordel · 7de Dan",
    role: "Hoofdtrainer Goshin · Trainer A (BLOSO)",
    photo: "/images/Trainers/rita.jpg",
    results: [
      "Voormalig lid Belgische Nationale Judo Ploeg",
      "13 keer kampioen van België tussen 1970–1985",
    ],
  },
  {
    name: "Franklin Pereira Reyes",
    born: "1975",
    grade: "Zwarte gordel · 6de Dan",
    role: "Lic. Lichamelijke Opvoeding & Trainer A (BLOSO) · Trainer Topsportschool Antwerpen",
    photo: "/images/Trainers/franklin.jpg",
    results: [
      "Voormalig lid Cubaanse Nationale Ploeg",
      "8 keer kampioen van Cuba",
      'Winnaar A-Tornooi "Citta di Roma", Italië 1996',
    ],
  },
  {
    name: "Jean Mercier",
    born: "1957",
    grade: "Zwarte gordel · 2de Dan",
    role: "Jeugdsportbegeleider (BLOSO)",
    photo: "/images/Trainers/jean.jpg",
    results: [
      "Belgisch kampioen Masters 2013 / 2015 (-73kg)",
      "2de Prov. Kampioenschap O.-Vl. Juniors 1976",
      "3de Beker der Mijnstreek, Genk 1979",
    ],
  },
  {
    name: "Gabriël Spataru",
    born: "1969",
    grade: "Zwarte gordel · 1de Dan",
    role: "Jeugdsportbegeleider (BLOSO)",
    photo: "/images/Trainers/gabriel.jpg",
    results: [
      "Belgisch kampioen Masters 2015 (-81kg)",
      "10 shiai punten als 1e Kyu",
    ],
  },
  {
    name: "Maarten Floré",
    born: "1976",
    grade: "Zwarte gordel · 1de Dan",
    role: "Lic. orthopedagogiek & Instructeur in het jeugdwerk",
    photo: "/images/Trainers/maarten.jpg",
    results: [
      "Kampioen van Vlaanderen Juniors 1994",
      "Ettelijke ereplaatsen op nationale en internationale tornooien",
    ],
  },
  {
    name: "Emmanuel Tandoh",
    born: "1988",
    grade: "Zwarte gordel · 1de Dan",
    role: "Aspirant initiator (Judo Vlaanderen)",
    photo: "/images/img/A3/emmanuel.jpg",
    results: [],
  },
];

const bestuur = [
  { name: "Maarten Floré", role: "Voorzitter", photo: "/images/Bestuur/maarten.jpg" },
  { name: "Bart Schelfhout", role: "Secretaris & Ledenadministratie", photo: "/images/Bestuur/bart.jpg" },
  { name: "Rita Vercauteren", role: "Penningmeester", photo: "/images/Bestuur/rita.jpg" },
  { name: "Gabriël Spataru", role: "Jeugdtrainer", photo: "/images/Bestuur/gabriel.jpg" },
  { name: "David Verween", role: "Begeleider competities", photo: "/images/Bestuur/david.jpg" },
  { name: "Franklin Pereira Reyes", role: "Trainer", photo: "/images/Bestuur/franklin.jpg" },
  { name: "Laurence Declunder", role: "Ledenadministratie", photo: "/images/Bestuur/laurence.jpg" },
  { name: "Andrea Vercauteren", role: "Ledenadministratie", photo: "/images/Bestuur/andrea.jpg" },
];

export default function ClubPage() {
  return (
    <main>
      <PageHero
        eyebrow="Judoclub Goshin vzw"
        title="De club"
        lead="Ondernemingsnr. 0879.456.042 &middot; Stichtingsjaar 1965"
        image="/images/img/A3/dojo.jpg"
      />

      <section id="trainers" className="mx-auto max-w-6xl px-5 py-16 scroll-mt-20">
        <h2 className="mb-8 text-2xl font-black uppercase tracking-tight">
          Trainers
        </h2>
        <TrainerGrid trainers={trainers} />

        <div className="mt-10 grid gap-4 rounded-xl bg-judo-blue p-6 text-white sm:grid-cols-2 sm:p-8">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70">
              Oppervlakte tatami
            </h3>
            <p className="mt-1 text-2xl font-black">191 m²</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70">
              Erkende judoclub &mdash; lid van
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="flex h-12 items-center rounded-md bg-white px-3">
                <Image
                  src="/images/Bestuur/logoJudoVlaanderen.png"
                  alt="Judo Vlaanderen"
                  width={80}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
              </span>
              <span className="flex h-12 items-center rounded-md bg-white px-3">
                <Image
                  src="/images/img/A3/logoBjudoB.png"
                  alt="Belgische Judobond"
                  width={40}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
              </span>
              <span className="flex h-12 items-center rounded-md bg-white px-3">
                <Image
                  src="/images/Bestuur/logoIJF.png"
                  alt="Internationale Judofederatie"
                  width={80}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="bestuur" className="scroll-mt-20 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 text-2xl font-black uppercase tracking-tight">
            Bestuur
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bestuur.map((b) => (
              <div
                key={`${b.name}-${b.role}`}
                className="flex items-center gap-3 rounded-xl border border-judo-ink/10 p-5"
              >
                <Image
                  src={b.photo}
                  alt={b.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-judo-blue/10"
                />
                <div>
                  <p className="font-bold tracking-tight">{b.name}</p>
                  <p className="text-sm text-judo-ink/60">{b.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="mb-6 text-2xl font-black uppercase tracking-tight">
          Clubgeschiedenis
        </h2>
        <p className="text-sm leading-relaxed text-judo-ink/80">
          Met 1965 als stichtingsjaar heeft onze club reeds een rijke
          geschiedenis. De start destijds vond plaats in Centrum Ten Berg.
          Vervolgens was onze dojo gevestigd in de Bateas, en nu hebben we
          onze vaste stek in de dojo van Rozebroeken.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-judo-ink/80">
          Zie je graag onze rijke geschiedenis ge&iuml;llustreerd, neem dan
          een kijkje in ons{" "}
          <Link
            href="/club/fotoarchief"
            className="font-semibold text-judo-blue hover:underline"
          >
            fotoarchief
          </Link>{" "}
          (tot 2013). Voor foto&rsquo;s vanaf 2013, bekijk onze{" "}
          <a
            href="https://www.facebook.com/judoclubgoshin"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-judo-blue hover:underline"
          >
            Facebookpagina
          </a>
          .
        </p>

        <div className="my-14 h-px bg-judo-ink/10" />

        <h2 className="mb-6 text-2xl font-black uppercase tracking-tight">
          Japanse begrippen
        </h2>
        <Link
          href="/club/woordenlijst"
          className="font-semibold text-judo-blue hover:underline"
        >
          Japanse woordenlijst &amp; judotermen &rarr;
        </Link>

        <div className="my-14 h-px bg-judo-ink/10" />

        <h2 className="mb-6 text-2xl font-black uppercase tracking-tight">
          Competitie
        </h2>
        <p className="text-sm leading-relaxed text-judo-ink/80">
          Judoclub Goshin verwacht niet van zijn/haar leden dat ze moeten
          deelnemen aan competities. De enige wedstrijd waar we wel deze
          verwachting hebben, is bij ons eigen clubtornooi &mdash; voor velen
          een eerste kennismaking met een competitiewedstrijd, maar dan enkel
          met je clubleden. De ervaring staat hierbij centraal, niet het
          resultaat.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-judo-ink/80">
          Voor wie graag aan externe wedstrijden wil deelnemen, maken we een
          aantal geselecteerde wedstrijden kenbaar. Een trainer zal je
          vergezellen en coachen. Je kan zelf de vraag stellen om deel te
          nemen aan andere competities; we trachten hierbij steeds een
          trainer te laten meegaan, maar dit zal niet altijd lukken.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-judo-ink/80">
          Let wel: het is steeds de hoofdtrainer die je toestemming geeft om
          deel te nemen. Je inzet, aanwezigheid op training en voldoende
          judokennis zijn belangrijke factoren om deze toestemming te
          krijgen.
        </p>

        <Link
          href="/club/getuigenissen"
          className="mt-6 inline-block font-semibold text-judo-blue hover:underline"
        >
          Getuigenissen &rarr;
        </Link>

        <p className="mt-10 text-xs text-judo-ink/40">
          Laatste aanpassing: 21/01/2024
        </p>
      </section>
    </main>
  );
}
