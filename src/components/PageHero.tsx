export default function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-judo-blue text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 14px)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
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
