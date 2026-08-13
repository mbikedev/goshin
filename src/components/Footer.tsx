import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="mt-auto border-t border-judo-ink/10 bg-judo-cream text-judo-ink/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-judo-blue text-sm font-black text-white">
              G
            </span>
            <span className="text-base font-black uppercase tracking-wide text-judo-ink">
              Judoclub Goshin
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Recreatief en competitief judo voor iedereen tussen 6 en 99 jaar,
            in Sint-Amandsberg (Gent). Sinds 1965.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-judo-blue">
            Contact
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Sporthal Rozebroeken</li>
            <li>Victor Braeckmanlaan 180</li>
            <li>9040 Sint-Amandsberg (Gent)</li>
            <li className="pt-2">
              <a href="tel:+32498162713" className="hover:text-judo-blue">
                Tel: 0498 16 27 13
              </a>
            </li>
            <li>
              <a href="mailto:info@goshin.be" className="hover:text-judo-blue">
                info@goshin.be
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-judo-blue">
            Trainingsdagen
          </h3>
          <p className="mb-2 text-sm text-judo-ink/50">Maandag &amp; donderdag</p>
          <ul className="space-y-2 text-sm">
            <li>Groep 1 (5&ndash;±10 jaar): 18u&ndash;19u</li>
            <li>Groep 2 (±10&ndash;±14 jaar): 19u&ndash;20u15</li>
            <li>Groep 3 (±14 jaar+): 20u15&ndash;21u45</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-judo-blue">
            Snel naar
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/nieuw-lid" className="hover:text-judo-blue">
                Info nieuw lid
              </Link>
            </li>
            <li>
              <Link href="/actief-lid" className="hover:text-judo-blue">
                Info actief lid
              </Link>
            </li>
            <li>
              <Link href="/club" className="hover:text-judo-blue">
                De club
              </Link>
            </li>
            <li>
              <Link href="/judo" className="hover:text-judo-blue">
                De judosport
              </Link>
            </li>
            <li>
              <a
                href="https://www.facebook.com/judoclubgoshin"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-judo-blue"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-judo-ink/10 px-5 py-5 text-center text-xs text-judo-ink/40">
        &copy; {new Date().getFullYear()} Judoclub Goshin vzw &middot; BE-9040
        Sint-Amandsberg &middot; Ondernemingsnr. 0879.456.042
      </div>
    </footer>
  );
}
