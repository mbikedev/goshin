import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import woordenlijst from "@/data/woordenlijst.json";

export const metadata: Metadata = {
  title: "Japanse woordenlijst",
  description:
    "Woordenlijst met Japanse judotermen, gebruikt door Judoclub Goshin Sint-Amandsberg.",
};

type Letter = { letter: string; terms: { term: string; meaning: string }[] };
const letters = woordenlijst as Letter[];

export default function WoordenlijstPage() {
  return (
    <main>
      <PageHero
        eyebrow="Judoclub Goshin vzw"
        title="Japanse woordenlijst"
        lead="Judotermen van A tot Z."
        image="/images/hero/img12.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <nav className="mb-10 flex flex-wrap gap-2">
          {letters.map((l) => (
            <a
              key={l.letter}
              href={`#${l.letter}`}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-judo-blue/5 text-sm font-bold text-judo-blue hover:bg-judo-blue hover:text-white"
            >
              {l.letter}
            </a>
          ))}
        </nav>

        {letters.map((l) => (
          <div key={l.letter} id={l.letter} className="mb-10 scroll-mt-24">
            <h2 className="mb-3 rounded-md bg-judo-blue px-4 py-1.5 text-center text-lg font-black text-white">
              {l.letter}
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-judo-ink/80">
              {l.terms.map((t) => (
                <li key={t.term}>
                  <span className="font-semibold text-judo-blue">
                    {t.term}:
                  </span>{" "}
                  {t.meaning}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <p className="mt-10 text-xs text-judo-ink/40">
          Laatste aanpassing: 20/07/2020
        </p>
      </section>
    </main>
  );
}
