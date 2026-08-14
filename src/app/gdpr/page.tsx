import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "GDPR",
  description: "GDPR-informatie van Judoclub Goshin Sint-Amandsberg.",
};

export default function GdprPage() {
  return (
    <main>
      <PageHero
        eyebrow="Actieve leden"
        title="GDPR"
        image="/images/hero/img14.jpg"
      />
      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <p className="text-lg text-judo-ink/60">
          Aan deze pagina wordt nog gewerkt.
        </p>
        <Link
          href="/actief-lid"
          className="mt-6 inline-block font-semibold text-judo-blue hover:underline"
        >
          &larr; Terug naar info actief lid
        </Link>
      </section>
    </main>
  );
}
