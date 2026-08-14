"use client";

import { useState } from "react";

const MONTHS = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

const DAYS = ["ma", "di", "wo", "do", "vr", "za", "zo"];

export default function Calendar() {
  const today = new Date();
  const [cursor, setCursor] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const isToday = (day: number) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const isTrainingDay = (day: number) => {
    const weekday = new Date(year, month, day).getDay();
    return weekday === 1 || weekday === 4; // maandag, donderdag
  };

  return (
    <div className="rounded-xl border border-judo-ink/10 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          aria-label="Vorige maand"
          onClick={() => setCursor(new Date(year, month - 1, 1))}
          className="flex h-7 w-7 items-center justify-center rounded-md text-judo-ink/50 hover:bg-judo-cream hover:text-judo-blue"
        >
          &lsaquo;
        </button>
        <p className="text-sm font-bold uppercase tracking-wide text-judo-ink">
          {MONTHS[month]} {year}
        </p>
        <button
          type="button"
          aria-label="Volgende maand"
          onClick={() => setCursor(new Date(year, month + 1, 1))}
          className="flex h-7 w-7 items-center justify-center rounded-md text-judo-ink/50 hover:bg-judo-cream hover:text-judo-blue"
        >
          &rsaquo;
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {DAYS.map((d) => (
          <span
            key={d}
            className="text-[10px] font-bold uppercase tracking-wide text-judo-ink/40"
          >
            {d}
          </span>
        ))}
        {cells.map((day, i) => (
          <span
            key={i}
            className={`flex h-8 items-center justify-center rounded-full text-xs ${
              day === null
                ? ""
                : isToday(day)
                  ? "bg-judo-blue font-bold text-white"
                  : isTrainingDay(day)
                    ? "font-semibold text-judo-blue"
                    : "text-judo-ink/70"
            }`}
          >
            {day ?? ""}
          </span>
        ))}
      </div>

      <p className="mt-4 flex items-center gap-2 text-[11px] text-judo-ink/50">
        <span className="h-2 w-2 rounded-full bg-judo-blue" />
        Trainingsdagen (maandag &amp; donderdag)
      </p>
    </div>
  );
}
