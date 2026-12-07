"use client";
import { ChevronDown } from "lucide-react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * Bouton « Billetterie » de la navigation (ordinateur et tablette) avec son
 * menu déroulant au survol : Grand Public → /billetterie, Pro →
 * /billetterie/pro-b2b. Le clic sur le bouton lui-même garde sa destination
 * (`href`). Le menu s'ouvre aussi au clavier (focus dans le groupe). Il
 * prolonge le bouton : même largeur, même jaune.
 */

const LIBELLES: Record<string, { b2c: string; pro: string }> = {
  fr: { b2c: "Grand Public", pro: "Pro" },
  en: { b2c: "General public", pro: "Trade" },
  es: { b2c: "Gran Público", pro: "Pro" },
  de: { b2c: "Publikum", pro: "Fachbesucher" },
  nl: { b2c: "Publiek", pro: "Pro" },
  pt: { b2c: "Grande Público", pro: "Pro" },
  it: { b2c: "Grande Pubblico", pro: "Pro" },
};

const CHEMIN_PRO = "/billetterie/pro-b2b";

export function TicketMenu({ href, label }: { href: string; label: string }) {
  const locale = useLocale();
  const pathname = usePathname() ?? "";
  const t = LIBELLES[locale] || LIBELLES.fr;
  const surPro = pathname.startsWith(CHEMIN_PRO);
  const surPublic = !surPro && /^\/billetterie(\/|$)/.test(pathname);

  const entrees = [
    { cle: "b2c", libelle: t.b2c, href: "/billetterie", actif: surPublic },
    { cle: "pro", libelle: t.pro, href: CHEMIN_PRO, actif: surPro },
  ];

  return (
    <div className="relative hidden md:block group">
      <Link
        href={href}
        className="inline-flex items-center justify-center gap-1.5 pl-4 pr-3 py-2 text-sm font-bold uppercase tracking-widest border-2 border-gold-500 bg-gold-500 text-ink-950 hover:bg-gold-300 hover:border-gold-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
      >
        {label}
        <ChevronDown
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
          strokeWidth={2.5}
        />
      </Link>
      <div className="absolute top-full inset-x-0 pt-1 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-300 ease-out z-50">
        <ul className="list-none m-0 p-0 bg-gold-500 rounded-sm shadow-xl shadow-black/40 overflow-hidden divide-y divide-ink-950/15">
          {entrees.map((e) => (
            <li key={e.cle}>
              <Link
                href={e.href}
                aria-current={e.actif ? "page" : undefined}
                className={`block px-4 py-2.5 text-sm font-bold leading-tight text-ink-950 hover:bg-gold-300 transition-colors duration-200 focus:outline-none focus-visible:bg-gold-300 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink-950 ${
                  e.actif ? "underline decoration-2 underline-offset-4" : ""
                }`}
              >
                {e.libelle}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
