import raw from "@/data/fotoarchief.json";

export type ArchiveEntry = {
  slug: string;
  year: number | null;
  isTech: boolean;
  categoryAnchor: string | null;
  categoryLabel: string | null;
  title: string;
  heading: string;
  paragraphs: string[];
  images: { src: string; alt: string; width: number; height: number }[];
  video: string | null;
};

export const archiveEntries = raw as ArchiveEntry[];

export function getEntry(slug: string) {
  return archiveEntries.find((e) => e.slug === slug);
}

export function decadeBucket(year: number | null) {
  if (year === null) return 2010;
  if (year < 1970) return 1965;
  return Math.floor(year / 10) * 10;
}

const DECADE_ORDER = [2010, 2000, 1990, 1980, 1970, 1965];

export function groupedArchive() {
  const tech = archiveEntries
    .filter((e) => e.isTech)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

  const byDecade = new Map<number, ArchiveEntry[]>();
  for (const entry of archiveEntries) {
    if (entry.isTech) continue;
    const bucket = decadeBucket(entry.year);
    if (!byDecade.has(bucket)) byDecade.set(bucket, []);
    byDecade.get(bucket)!.push(entry);
  }
  for (const list of byDecade.values()) {
    list.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  }

  const groups = DECADE_ORDER.filter((d) => byDecade.has(d)).map((d) => ({
    label: d === 1965 ? "1965" : `${d}`,
    entries: byDecade.get(d)!,
  }));

  return { groups, tech };
}
