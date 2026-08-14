"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/nieuw-lid", label: "Nieuw lid" },
  { href: "/actief-lid", label: "Actief lid" },
  { href: "/club", label: "Club" },
  { href: "/judo", label: "Judo" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 shadow-lg shadow-black/10">
      <div className="hidden bg-white text-xs sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-5 px-5 py-1.5 text-judo-ink/60">
          <a href="#contact" className="font-semibold hover:text-judo-blue">
            Contact
          </a>
          <a
            href="https://www.facebook.com/judoclubgoshin"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:text-judo-blue"
          >
            Facebook
          </a>
        </div>
      </div>

      <div className="bg-judo-blue text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/brand/goshin_logo.jpg"
              alt="Judokwai Goshin Sint-Amandsberg"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-full bg-white object-cover"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-black tracking-wide uppercase">
                Goshin
              </span>
              <span className="text-[11px] font-medium tracking-wide text-white/60">
                Judoclub Sint-Amandsberg
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex md:items-center md:gap-1">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    active
                      ? "bg-white/15 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label="Menu openen"
            className="flex h-10 w-10 items-center justify-center rounded-md text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 bg-white transition-transform ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-6 bg-white transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-6 bg-white transition-transform ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {open && (
          <nav className="flex flex-col border-t border-white/10 px-5 py-3 md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
                  pathname === link.href
                    ? "bg-white/15 text-white"
                    : "text-white/80 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-white px-3 py-3 text-center text-sm font-bold uppercase tracking-wide text-judo-ink"
            >
              Contact
            </a>
            <a
              href="https://www.facebook.com/judoclubgoshin"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md border border-white/20 px-3 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
            >
              Facebook
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
