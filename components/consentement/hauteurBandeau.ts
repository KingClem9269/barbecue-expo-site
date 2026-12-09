import { useSyncExternalStore } from "react";

/**
 * La place que prend le bandeau cookies en bas de l'écran, tant qu'il est
 * affiché. Le bandeau publie sa hauteur dans --cookie-banner-h, sur <html>
 * (Consentement.tsx) ; sans bandeau, la variable n'existe pas.
 *
 * Ce qui se colle en bas de l'écran se pose au-dessus de lui avec
 * BAS_AU_DESSUS_DU_BANDEAU, au lieu de passer dessous (le bandeau est devant :
 * un bouton placé dessous ne peut pas être touché). Sans bandeau : tout en bas,
 * comme avant.
 */
export const BAS_AU_DESSUS_DU_BANDEAU = { bottom: "var(--cookie-banner-h, 0px)" } as const;

/** Hauteur du bandeau affiché, en px ; 0 sans bandeau. */
export function hauteurBandeauCookies(): number {
  return parseFloat(document.documentElement.style.getPropertyValue("--cookie-banner-h")) || 0;
}

/** Prévient quand le bandeau apparaît, disparaît ou change de hauteur. */
export function abonnerHauteurBandeau(f: () => void) {
  const observateur = new MutationObserver(f);
  observateur.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
  return () => observateur.disconnect();
}

export function useHauteurBandeauCookies(): number {
  return useSyncExternalStore(abonnerHauteurBandeau, hauteurBandeauCookies, () => 0);
}
