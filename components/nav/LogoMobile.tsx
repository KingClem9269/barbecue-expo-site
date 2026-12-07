import type { CSSProperties } from "react";
import { Link } from "@/i18n/navigation";

/**
 * Logo de la barre sur téléphone : « BARBECUE EXPO » en haut de page, puis le
 * monogramme « B » seul dès qu'on fait défiler. Posé sans fond : la classe
 * .logo-contraste (globals.css) lui donne le contraire de ce qui passe dessous,
 * blanc sur une photo ou un fond sombre, noir sur un fond clair.
 */
export function LogoMobile({ replie }: { replie: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Barbecue Expo 2027 — Homepage"
      className={`md:hidden relative block h-[42px] shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
        replie ? "w-[30px]" : "w-40"
      }`}
    >
      <span
        aria-hidden="true"
        className={`logo-contraste absolute left-0 top-0 h-full w-40 transition-opacity duration-200 ${
          replie ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        style={{ "--logo-masque": "url(/logo-barbecue-expo-ligne.svg)" } as CSSProperties}
      />
      <span
        aria-hidden="true"
        className={`logo-contraste absolute left-0 top-1/2 -translate-y-1/2 h-[37px] w-[30px] transition-opacity duration-200 ${
          replie ? "opacity-100" : "opacity-0"
        }`}
        style={{ "--logo-masque": "url(/b-mark-noir.png)" } as CSSProperties}
      />
    </Link>
  );
}
