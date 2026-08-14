"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Trainer = {
  name: string;
  born: string;
  grade: string;
  role: string;
  photo: string | null;
  results: string[];
};

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export default function TrainerGrid({ trainers }: { trainers: Trainer[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight")
        setOpenIndex((i) => (i === null ? i : (i + 1) % trainers.length));
      if (e.key === "ArrowLeft")
        setOpenIndex((i) =>
          i === null ? i : (i - 1 + trainers.length) % trainers.length,
        );
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex, trainers.length]);

  const active = openIndex !== null ? trainers[openIndex] : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trainers.map((t, i) => (
          <div
            key={t.name}
            className="flex flex-col rounded-xl border border-judo-ink/10 bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Bekijk foto van ${t.name}`}
                className="group relative shrink-0 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-judo-blue"
              >
                {t.photo ? (
                  <Image
                    src={t.photo}
                    alt={t.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-judo-blue/10 transition-transform group-hover:scale-105"
                  />
                ) : (
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-judo-blue/10 text-lg font-black text-judo-blue transition-transform group-hover:scale-105">
                    {initials(t.name)}
                  </span>
                )}
              </button>
              <div>
                <h3 className="text-lg font-bold tracking-tight">{t.name}</h3>
                <p className="text-xs text-judo-ink/40">°{t.born}</p>
              </div>
            </div>
            <p className="text-sm font-semibold text-judo-blue">{t.grade}</p>
            <p className="mt-1 text-xs text-judo-ink/60">{t.role}</p>
            {t.results.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs text-judo-ink/70">
                {t.results.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-judo-ink/70 p-5 backdrop-blur-sm"
          onClick={() => setOpenIndex(null)}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Sluiten"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>

            {trainers.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Vorige trainer"
                  onClick={() =>
                    setOpenIndex((i) =>
                      i === null ? i : (i - 1 + trainers.length) % trainers.length,
                    )
                  }
                  className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
                >
                  &lsaquo;
                </button>
                <button
                  type="button"
                  aria-label="Volgende trainer"
                  onClick={() =>
                    setOpenIndex((i) => (i === null ? i : (i + 1) % trainers.length))
                  }
                  className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
                >
                  &rsaquo;
                </button>
              </>
            )}

            <div className="flex flex-col items-center bg-judo-blue px-6 pb-8 pt-12 text-center text-white">
              {active.photo ? (
                <Image
                  src={active.photo}
                  alt={active.name}
                  width={160}
                  height={160}
                  className="h-40 w-40 rounded-full object-cover ring-4 ring-white/20"
                />
              ) : (
                <span className="flex h-40 w-40 items-center justify-center rounded-full bg-white/10 text-4xl font-black">
                  {initials(active.name)}
                </span>
              )}
              <h3 className="mt-5 text-xl font-black tracking-tight">
                {active.name}
              </h3>
              <p className="text-sm text-white/70">&deg;{active.born}</p>
            </div>

            <div className="p-6">
              <p className="text-sm font-semibold text-judo-blue">
                {active.grade}
              </p>
              <p className="mt-1 text-sm text-judo-ink/70">{active.role}</p>
              {active.results.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-sm text-judo-ink/70">
                  {active.results.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
