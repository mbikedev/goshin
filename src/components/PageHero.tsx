import Image from "next/image";

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-judo-blue text-white">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-judo-blue/95 via-judo-blue/85 to-judo-blue/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-judo-blue/60 via-transparent to-transparent" />
      </div>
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
