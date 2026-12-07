/**
 * Écosystème éditorial Barbecue — configuration centrale du maillage inter-sites.
 *
 * Source unique de vérité pour les liens sortants vers les 4 sites frères.
 * Pour activer/désactiver un site (ex. mise en ligne de la Coupe de France),
 * il suffit de basculer `enabled`. Les composants filtrent les sites désactivés.
 */

export type EcoKey = "fest" | "coupe" | "mag" | "piment";

/** Texte du site : français et anglais obligatoires, les autres langues du site si traduites. */
export type Bi = { fr: string; en: string } & Partial<Record<"es" | "de" | "nl" | "pt" | "it", string>>;

export interface EcoSite {
  key: EcoKey;
  name: string; // nom de marque (universel, sert d'ancre)
  url: string; // URL de destination
  enabled: boolean; // false => jamais rendu (site hors-ligne, etc.)
  blurb: Bi; // courte description contextuelle
}

export const ECOSYSTEM: Record<EcoKey, EcoSite> = {
  fest: {
    key: "fest",
    name: "Barbecue Fest",
    url: "https://www.barbecue-fest.com/paris/",
    enabled: true,
    blurb: {
      fr: "Le festival barbecue grand public : street food, concerts et chefs (Paris et Normandie).",
      en: "The public BBQ festival: street food, live music and chefs (Paris and Normandy).",
      es: "El festival de barbacoa para el gran público: street food, conciertos y chefs (París y Normandía).",
      de: "Das Barbecue-Festival für alle: Streetfood, Konzerte und Chefs (Paris und Normandie).",
      nl: "Het barbecuefestival voor het grote publiek: streetfood, concerten en chefs (Parijs en Normandië).",
      pt: "O festival de barbecue para o grande público: street food, concertos e chefs (Paris e Normandia).",
      it: "Il festival del barbecue per il grande pubblico: street food, concerti e chef (Parigi e Normandia).",
    },
  },
  coupe: {
    key: "coupe",
    name: "Coupe de France de Barbecue",
    url: "https://www.coupe-de-france-barbecue.com",
    // ⚠️ Site injoignable à l'audit (HTTP 000). Passer à `true` une fois en ligne.
    enabled: false,
    blurb: {
      fr: "La compétition nationale de barbecue : équipes, épreuves, jurys.",
      en: "The national BBQ competition: teams, challenges, judges.",
      es: "La competición nacional de barbacoa: equipos, pruebas, jurados.",
      de: "Der nationale Barbecue-Wettbewerb: Teams, Disziplinen, Jurys.",
      nl: "De nationale barbecuewedstrijd: teams, proeven, jury's.",
      pt: "A competição nacional de barbecue: equipas, provas, júris.",
      it: "La competizione nazionale di barbecue: squadre, prove, giurie.",
    },
  },
  mag: {
    key: "mag",
    name: "Barbecue Mag",
    url: "https://www.barbecue-mag.fr",
    enabled: true,
    blurb: {
      fr: "Le média barbecue : tests produits, recettes, interviews et tendances.",
      en: "The BBQ magazine: product tests, recipes, interviews and trends.",
      es: "La revista de la barbacoa: pruebas de productos, recetas, entrevistas y tendencias.",
      de: "Das Barbecue-Magazin: Produkttests, Rezepte, Interviews und Trends.",
      nl: "Het barbecuemagazine: producttests, recepten, interviews en trends.",
      pt: "A revista do barbecue: testes de produtos, receitas, entrevistas e tendências.",
      it: "La rivista del barbecue: test di prodotti, ricette, interviste e tendenze.",
    },
  },
  piment: {
    key: "piment",
    name: "Le Piment d'Or",
    url: "https://lepimentdor.com/championnat",
    enabled: true,
    blurb: {
      fr: "Le championnat de sauces piquantes de l'écosystème.",
      en: "The ecosystem's hot-sauce championship.",
      es: "El campeonato de salsas picantes del ecosistema.",
      de: "Die Meisterschaft der scharfen Saucen in unserem Ökosystem.",
      nl: "Het kampioenschap hete sauzen van ons ecosysteem.",
      pt: "O campeonato de molhos picantes do ecossistema.",
      it: "Il campionato di salse piccanti dell'ecosistema.",
    },
  },
};

export const ECO_BLOCK_TITLE: Bi = {
  fr: "Les autres rendez-vous du feu",
  en: "More fire-fuelled events",
  es: "Más citas en torno al fuego",
  de: "Weitere Events rund ums Feuer",
  nl: "Meer evenementen rond het vuur",
  pt: "Mais encontros à volta do fogo",
  it: "Altri appuntamenti con il fuoco",
};

/** Titre du bloc dans le pied de page. */
export const ECO_FOOTER_TITLE: Bi = {
  fr: "Notre écosystème",
  en: "Our ecosystem",
  es: "Nuestro ecosistema",
  de: "Unser Ökosystem",
  nl: "Ons ecosysteem",
  pt: "O nosso ecossistema",
  it: "Il nostro ecosistema",
};

/** Résout le texte dans la langue de la page (anglais si la langue manque). */
export function ecoText(v: Bi, locale: string): string {
  return v[locale as keyof Bi] ?? v.en;
}

/** Résout une liste de clés en sites ACTIVÉS, en conservant l'ordre. */
export function ecoSites(keys: EcoKey[]): EcoSite[] {
  return keys.map((k) => ECOSYSTEM[k]).filter((s): s is EcoSite => Boolean(s?.enabled));
}
