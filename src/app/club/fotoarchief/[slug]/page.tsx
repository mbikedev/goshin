import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { archiveEntries, getEntry } from "@/lib/fotoarchief";

export function generateStaticParams() {
  return archiveEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.heading,
  };
}

export default async function ArchiefEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  return (
    <main>
      <PageHero
        eyebrow="Fotoarchief"
        title={entry.title}
        image="/images/hero/img11.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16">
        <Link
          href="/club/fotoarchief"
          className="mb-8 inline-block text-sm font-semibold text-judo-blue hover:underline"
        >
          &larr; Terug naar het fotoarchief
        </Link>

        <h1 className="mb-6 text-2xl font-black uppercase tracking-tight">
          {entry.heading}
        </h1>

        {entry.paragraphs.length > 0 && (
          <div className="mb-10 space-y-3 text-sm leading-relaxed text-judo-ink/80">
            {entry.paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        )}

        {entry.images.length > 0 ? (
          <div className="flex flex-wrap gap-4">
            {entry.images.map((img) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                className="h-auto max-h-[420px] w-auto rounded-lg border border-judo-ink/10 object-contain"
              />
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-judo-ink/40">
            Geen foto&rsquo;s meer beschikbaar voor dit item.
          </p>
        )}

        <p className="mt-10 text-xs text-judo-ink/40">
          Laatste aanpassing: 20/07/2020
        </p>
      </section>
    </main>
  );
}
