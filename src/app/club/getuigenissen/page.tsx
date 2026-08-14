import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Getuigenissen",
  description: "Getuigenissen van leden van Judoclub Goshin Sint-Amandsberg.",
};

export default function GetuigenissenPage() {
  return (
    <main>
      <PageHero
        eyebrow="Judoclub Goshin vzw"
        title="Getuigenissen"
        image="/images/hero/img11.jpg"
      />
      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <p className="text-lg text-judo-ink/60">
          Aan deze pagina wordt nog gewerkt.
        </p>
        <Link
          href="/club"
          className="mt-6 inline-block font-semibold text-judo-blue hover:underline"
        >
          &larr; Terug naar de club
        </Link>
      </section>
    </main>
  );
}
