/**
 * Événements de mesure du site, poussés dans le dataLayer et lus par GTM
 * (GTM-5NCHQMXR), qui charge aussi GA4 : le site n'envoie plus rien à GA4 en
 * direct. Contrat des événements : dossiers/tracking-billetterie/demande-pierre.md
 * (section 3) pour la billetterie, dossiers/refonte-page-exposants/
 * evenements-pierre.md pour la page des campagnes /presentation-exposants. Le
 * consentement est appliqué par GTM (Consent Mode v2).
 */

export function pousser(evenement: Record<string, unknown>) {
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(evenement);
}

/** Identifiant unique d'un événement (déduplication des conversions). */
export function identifiantUnique() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Une seule fois par visite (onglet) : vrai la première fois seulement. */
export function premiereFoisDansLaVisite(cle: string) {
  try {
    if (window.sessionStorage.getItem(cle)) return false;
    window.sessionStorage.setItem(cle, "1");
  } catch {
    /* stockage indisponible : on accepte un éventuel doublon */
  }
  return true;
}
