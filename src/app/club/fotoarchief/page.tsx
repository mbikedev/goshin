import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { groupedArchive } from "@/lib/fotoarchief";

export const metadata: Metadata = {
  title: "Fotoarchief",
  description:
    "Het beeldarchief van Judoclub Goshin: foto's en verhalen van 1965 tot 2013.",
};

export default function FotoarchiefPage() {
  const { groups, tech } = groupedArchive();

  return (
    <main>
      <PageHero
        eyebrow="Clubgeschiedenis"
        title="Fotoarchief"
        lead="Een terugblik van 1965 tot 2013. Voor foto's vanaf 2013, zie onze Facebookpagina."
        image="/images/hero/img11.jpg"
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        {groups.map((group) => (
          <div key={group.label} className="mb-14">
            <h2 className="mb-6 text-2xl font-black uppercase tracking-tight text-judo-blue">
              {group.label}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.entries.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/club/fotoarchief/${entry.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-judo-ink/10 bg-white p-4 shadow-sm transition-colors hover:border-judo-blue/30"
                >
                  {entry.images[0] ? (
                    <Image
                      src={entry.images[0].src}
                      alt=""
                      width={72}
                      height={72}
                      className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-judo-blue/5 text-xs text-judo-ink/30">
                      &mdash;
                    </span>
                  )}
                  <span className="text-sm font-semibold text-judo-ink transition-colors group-hover:text-judo-blue">
                    {entry.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {tech.length > 0 && (
          <div className="mb-14">
            <h2 className="mb-6 text-2xl font-black uppercase tracking-tight text-judo-blue">
              Technieken op video
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tech.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/club/fotoarchief/${entry.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-judo-ink/10 bg-white p-4 shadow-sm transition-colors hover:border-judo-blue/30"
                >
                  {entry.images[0] ? (
                    <Image
                      src={entry.images[0].src}
                      alt=""
                      width={72}
                      height={72}
                      className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-judo-blue/5 text-xs text-judo-ink/30">
                      &mdash;
                    </span>
                  )}
                  <span className="text-sm font-semibold text-judo-ink transition-colors group-hover:text-judo-blue">
                    {entry.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="text-sm text-judo-ink/60">
          Zie{" "}
          <a
            href="https://www.facebook.com/judoclubgoshin"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-judo-blue hover:underline"
          >
            onze Facebookpagina
          </a>{" "}
          voor foto&rsquo;s vanaf 2013.
        </p>

        <p className="mt-10 text-xs text-judo-ink/40">
          Laatste aanpassing: 20/07/2020
        </p>
      </section>
    </main>
  );
}
