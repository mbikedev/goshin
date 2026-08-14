import Image from "next/image";
import HeroCarousel from "./HeroCarousel";

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  images,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
  images?: string[];
}) {
  return (
    <section className="relative overflow-hidden bg-judo-blue text-white">
      {images && images.length > 0 ? (
        <HeroCarousel images={images} />
      ) : (
        <div className="absolute inset-0">
          <Image
            src={image!}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-judo-blue/80 via-judo-blue/45 to-judo-blue/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-judo-blue/40 via-transparent to-transparent" />
        </div>
      )}
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-widest">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-2xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-4 max-w-2xl text-lg text-white/80">{lead}</p>
        )}
      </div>
    </section>
  );
}
