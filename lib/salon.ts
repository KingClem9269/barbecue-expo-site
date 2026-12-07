/**
 * Les informations du salon 2027 affichées dans l'identité (affiche
 * d'ouverture, billet, bandes de date) : une seule source, traduite.
 * Les chiffres publics (visiteurs…) sont dans lib/chiffres.ts.
 */

export const SALON = {
  annee: "2027",
  jours: "12·13·14",
  datesCourtes: "12·13·14.03.2027",
  lieu: ["Parc Floral", "de Paris"],
  ouverture: "2027-03-12T00:00:00+01:00",
  /**
   * Vente des billets grand public 2027. Tant que false, /billetterie annonce
   * l'ouverture prochaine et propose l'alerte (inscription à la newsletter).
   * Passer à true le jour de l'ouverture : le module de vente Bunny Hunter
   * s'affiche (billetterieSlug ci-dessous requis) et les boutons reprennent
   * « Prendre mes billets ».
   */
  billetterieOuverte: true,
  /**
   * Billetterie Bunny Hunter de l'édition : <slug> de
   * https://expo.jpc-events.com/ticket/<slug>. PAS ENCORE CONNU : à renseigner
   * avant de passer billetterieOuverte à true (sinon /billetterie garde le
   * module factice). NEXT_PUBLIC_BH_TICKET_URL (adresse complète du module) a
   * la priorité : aperçu, tests avant fusion. Voir lib/module-billetterie.ts.
   */
  billetterieSlug: "billetterie-grand-public" as string | null,
  /**
   * Billetterie des visiteurs professionnels (Bunny Hunter, « Billetterie
   * Professionnels Barbecue Expo ») : module de /billetterie/pro-b2b.
   * NEXT_PUBLIC_BH_TICKET_PRO_URL a la priorité (aperçu, tests).
   */
  billetterieProSlug: "billetterie-professionnelle" as string | null,
  /**
   * Le salon dans Bunny Hunter (identifiant du projet « Barbecue Expo 2027 »).
   * La liste des exposants est lue en direct dans ce salon : voir lib/brands.ts.
   */
  bunnyHunterProjet: "c31b9c2f-5e25-4dd1-b0b6-c05e3aabb88d",
  /**
   * Numéro de stand sur la fiche de chaque marque. Tant que le plan bouge, la
   * liste ne l'affiche pas : passer à true quand les stands sont figés.
   */
  standsPublies: false as boolean,
} as const;

type ParLangue = Record<string, string>;

function traduire(table: ParLangue, locale: string) {
  return table[locale] || table.fr;
}

const EDITION: ParLangue = {
  fr: "6ᵉ édition",
  en: "6th edition",
  es: "6.ª edición",
  de: "6. Ausgabe",
  nl: "6e editie",
  pt: "6.ª edição",
  it: "6ª edizione",
};

const MOIS: ParLangue = {
  fr: "mars",
  en: "March",
  es: "marzo",
  de: "März",
  nl: "maart",
  pt: "março",
  it: "marzo",
};

const BILLETTERIE: ParLangue = {
  fr: "Billetterie",
  en: "Tickets",
  es: "Entradas",
  de: "Tickets",
  nl: "Tickets",
  pt: "Bilhetes",
  it: "Biglietti",
};

/** Mois et année des photos de l'édition 2026 (10-12 avril 2026). */
const EDITION_2026: ParLangue = {
  fr: "Avril 2026",
  en: "April 2026",
  es: "Abril 2026",
  de: "April 2026",
  nl: "April 2026",
  pt: "Abril 2026",
  it: "Aprile 2026",
};

export const edition = (locale: string) => traduire(EDITION, locale);
export const mois = (locale: string) => traduire(MOIS, locale);
export const libelleBilletterie = (locale: string) => traduire(BILLETTERIE, locale);
export const photos2026 = (locale: string) => traduire(EDITION_2026, locale);
