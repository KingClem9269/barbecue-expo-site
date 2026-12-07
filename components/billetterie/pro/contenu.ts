/**
 * Les textes de la billetterie des visiteurs professionnels
 * (/billetterie/pro-b2b) : le discours du salon côté pro (marques
 * internationales, rendez-vous d'affaires, chefs venus de l'étranger) et les
 * questions pratiques. Français et anglais ; les autres langues du site
 * reprennent l'anglais (voir `contenuPro(locale)`). Les libellés communs avec
 * la billetterie grand public (module de vente, galerie, film) viennent de
 * components/billetterie/pass/contenu.ts et salon.ts.
 *
 * Les faits viennent de Bunny Hunter, qui fait foi : billetterie
 * « Billetterie Professionnels Barbecue Expo » (Pass 1, 2 et 3 jours aux prix
 * du grand public, billet nominatif) et plateforme de rendez-vous (créneaux de
 * 30 minutes, les jours du billet, messagerie, visibilité réglable).
 */

/** La mosaïque en tête de page : la grande photo, puis les quatre petites. */
export const PHOTOS_MOSAIQUE_PRO = [
  "/photos-2026/bbq-expo-184.jpg",
  "/photos-2026/bbq-expo-302.jpg",
  "/photos-2026/bbq-expo-268.jpg",
  "/photos-2026/bbq-expo-645.jpg",
  "/photos-2026/bbq-expo-563.jpg",
];

/** Les chefs mis en avant (fiches de content/pitmasters/index.json), l'étranger d'abord. */
export const CHEFS_PRO = [
  "david-w-olson",
  "camillo-tomanek",
  "danielle-bennett",
  "dj-bbq",
  "genevieve-taylor",
  "stefanos-koukas",
  "the-barbecue-dude",
  "eric-gephart",
];

/** Les prix affichés dans les questions, déjà mis en forme (« 14 € »). */
export type PrixPro = {
  jour: string;
  deuxJours: string;
  troisJours: string;
  /** prix du tarif normal et date de fin du palier en cours, tant qu'un palier réduit court */
  ensuite: { jour: string; deuxJours: string; troisJours: string; fin: string } | null;
};

export type TextesPro = {
  meta: { titre: string; description: (c: { marques: string; pays: string }) => string };
  /** sur-titre de l'en-tête, avant les dates */
  surTitre: string;
  etiquette: string;
  accroche: (c: { marques: string; pays: string }) => string;
  chiffres: { marques: string; pays: string; visiteurs: string; surface: string };
  marquesPresentes: string;
  exposants: string;
  texte: string[];
  rendezVous: {
    titre: string;
    intro: string;
    etapes: { titre: string; texte: string }[];
    note: string;
  };
  chefs: {
    titre: string;
    texte: (c: { chefs: string; pays: string }) => string;
    tous: string;
  };
  questions: (p: PrixPro) => { q: string; r: string }[];
  exposer: { question: string; lien: string };
  grandPublic: { question: string; lien: string };
  /** module pas encore branché */
  bientot: string;
};

const FR: TextesPro = {
  meta: {
    titre: "Billetterie pro",
    description: ({ marques, pays }) =>
      `Billetterie professionnelle de Barbecue Expo 2027 (12-14 mars, Parc Floral de Paris) : ${marques} marques venues de ${pays} pays, plateforme de rendez-vous d'affaires avec les exposants, billet nominatif.`,
  },
  surTitre: "Billetterie pro",
  etiquette: "Visiteurs professionnels",
  accroche: ({ marques, pays }) =>
    `Le rendez-vous européen des professionnels du barbecue : ${marques} marques venues de ${pays} pays, réunies trois jours à Paris.`,
  chiffres: {
    marques: "marques internationales",
    pays: "pays représentés",
    visiteurs: "visiteurs attendus",
    surface: "d'exposition, dedans et dehors",
  },
  marquesPresentes: "Les marques présentes",
  exposants: "Voir la liste des exposants",
  texte: [
    "Du 12 au 14 mars 2027, le plus grand salon européen du barbecue réunit au Parc Floral de Paris les fabricants, les distributeurs et les acheteurs du secteur. Magasins spécialisés, jardineries, enseignes de bricolage, importateurs, restaurateurs, traiteurs, aménageurs d'extérieur : le billet professionnel vous ouvre le salon et sa plateforme de rendez-vous d'affaires, pour préparer vos rencontres avant de venir.",
  ],
  rendezVous: {
    titre: "Vos rendez-vous d'affaires, pris avant le salon",
    intro:
      "Le billet professionnel comprend l'accès à la plateforme de rendez-vous de Barbecue Expo. Vous arrivez au salon avec un agenda, pas avec une liste de stands à trouver.",
    etapes: [
      {
        titre: "Prenez votre billet pro",
        texte: "Il est nominatif : à la commande, vous indiquez votre société, votre fonction et votre secteur d'activité.",
      },
      {
        titre: "Repérez les exposants",
        texte: "Dans votre espace pro, les marques présentes sont classées par catégorie de produits.",
      },
      {
        titre: "Demandez vos rendez-vous",
        texte: "Des créneaux de 30 minutes sur les stands, les jours de votre billet. Vous échangez avec les exposants par la messagerie de la plateforme.",
      },
    ],
    note: "La prise de rendez-vous ouvrira avant le salon.",
  },
  chefs: {
    titre: "Des chefs venus du monde entier",
    texte: ({ chefs, pays }) =>
      `${chefs} pitmasters et chefs venus de ${pays} pays cuisinent en direct pendant trois jours : démonstrations, masterclasses et battles de la Grill Arena. L'occasion de voir le matériel travailler entre les mains de ceux qui en vivent.`,
    tous: "Voir tous les pitmasters",
  },
  questions: (p) => [
    {
      q: "Qui peut prendre un billet professionnel ?",
      r: "Tous les professionnels concernés par le barbecue et la cuisine d'extérieur : magasins spécialisés, jardineries, enseignes de bricolage, distributeurs, importateurs, restaurateurs, traiteurs, aménageurs d'extérieur, cuisinistes… À la commande, vous indiquez votre société, votre fonction et votre secteur d'activité.",
    },
    {
      q: "Quels billets, à quel prix ?",
      r:
        `Trois pass, aux mêmes prix que le grand public : Pass 1 jour ${p.jour}, Pass 2 jours ${p.deuxJours}, Pass 3 jours ${p.troisJours}. Vous venez les jours de votre choix parmi vendredi 12, samedi 13 et dimanche 14 mars.` +
        (p.ensuite
          ? ` Ces prix valent jusqu'au ${p.ensuite.fin} ; ensuite : ${p.ensuite.jour}, ${p.ensuite.deuxJours} et ${p.ensuite.troisJours}.`
          : ""),
    },
    {
      q: "Quelle différence avec un billet grand public ?",
      r: "Le prix et l'accès au salon sont les mêmes. Le billet professionnel est nominatif : il vous identifie comme professionnel auprès des exposants et vous ouvre la plateforme de rendez-vous d'affaires.",
    },
    {
      q: "Comment fonctionnent les rendez-vous ?",
      r: "Depuis votre espace pro, vous parcourez les exposants par catégorie de produits et vous demandez des rendez-vous de 30 minutes sur leur stand, les jours couverts par votre billet. Les échanges passent par la messagerie de la plateforme, sans communiquer vos coordonnées. Votre nom, votre société, votre fonction et votre secteur sont visibles des exposants : vous pouvez le désactiver dans les réglages de votre espace pro.",
    },
    {
      q: "Quels sont les jours et horaires ?",
      r: "Le salon est ouvert le vendredi 12 et le samedi 13 mars de 9h30 à 19h, et le dimanche 14 mars de 9h30 à 18h, au Parc Floral de Paris.",
    },
    {
      q: "Comment venir ?",
      r: "En métro : ligne 1, station Château de Vincennes (terminus). En RER : ligne A, station Vincennes.",
    },
  ],
  exposer: { question: "Vous êtes une marque ou un distributeur ?", lien: "Exposer à Barbecue Expo 2027" },
  grandPublic: { question: "Vous venez en famille ou entre amis ?", lien: "Billetterie grand public" },
  bientot: "La billetterie pro ouvre bientôt.",
};

const EN: TextesPro = {
  meta: {
    titre: "Trade tickets",
    description: ({ marques, pays }) =>
      `Trade tickets for Barbecue Expo 2027 (March 12-14, Parc Floral de Paris): ${marques} brands from ${pays} countries, a business meeting platform with exhibitors, named ticket.`,
  },
  surTitre: "Trade tickets",
  etiquette: "Trade visitors",
  accroche: ({ marques, pays }) =>
    `Europe's meeting place for barbecue professionals: ${marques} brands from ${pays} countries, together in Paris for three days.`,
  chiffres: {
    marques: "international brands",
    pays: "countries represented",
    visiteurs: "visitors expected",
    surface: "of exhibition space, indoors and outdoors",
  },
  marquesPresentes: "Brands at the show",
  exposants: "See the exhibitor list",
  texte: [
    "From March 12 to 14, 2027, Europe's largest barbecue show brings the industry's manufacturers, distributors and buyers together at the Parc Floral de Paris. Specialist stores, garden centres, DIY chains, importers, restaurateurs, caterers, outdoor living specialists: the trade ticket gets you into the show and onto its business meeting platform, so you can line up your meetings before you travel.",
  ],
  rendezVous: {
    titre: "Your business meetings, booked before the show",
    intro:
      "The trade ticket includes access to the Barbecue Expo meeting platform. You arrive with a schedule, not with a list of stands to find.",
    etapes: [
      {
        titre: "Get your trade ticket",
        texte: "It is issued in your name: when you order, you give your company, your job title and your line of business.",
      },
      {
        titre: "Find the exhibitors",
        texte: "In your trade area, the brands at the show are listed by product category.",
      },
      {
        titre: "Request your meetings",
        texte: "30-minute slots at the stands, on the days your ticket covers. You talk to exhibitors through the platform's messaging.",
      },
    ],
    note: "Meeting requests will open before the show.",
  },
  chefs: {
    titre: "Chefs from around the world",
    texte: ({ chefs, pays }) =>
      `${chefs} pitmasters and chefs from ${pays} countries cook live for three days: demonstrations, masterclasses and Grill Arena battles. A chance to see the equipment at work in the hands of people who make a living from it.`,
    tous: "See all the pitmasters",
  },
  questions: (p) => [
    {
      q: "Who can buy a trade ticket?",
      r: "Any professional working with barbecue and outdoor cooking: specialist stores, garden centres, DIY chains, distributors, importers, restaurateurs, caterers, outdoor living and kitchen specialists… When you order, you give your company, your job title and your line of business.",
    },
    {
      q: "Which tickets, at what price?",
      r:
        `Three passes, at the same prices as the general public: 1-day Pass ${p.jour}, 2-day Pass ${p.deuxJours}, 3-day Pass ${p.troisJours}. You come on the days of your choice among Friday 12, Saturday 13 and Sunday 14 March.` +
        (p.ensuite
          ? ` These prices apply until ${p.ensuite.fin}; after that: ${p.ensuite.jour}, ${p.ensuite.deuxJours} and ${p.ensuite.troisJours}.`
          : ""),
    },
    {
      q: "How is it different from a general public ticket?",
      r: "The price and the access to the show are the same. The trade ticket is issued in your name: it identifies you as a professional to exhibitors and opens the business meeting platform.",
    },
    {
      q: "How do the meetings work?",
      r: "From your trade area, you browse exhibitors by product category and request 30-minute meetings at their stand, on the days your ticket covers. Conversations go through the platform's messaging, without sharing your contact details. Your name, company, job title and line of business are visible to exhibitors: you can turn this off in your trade area settings.",
    },
    {
      q: "What are the days and opening hours?",
      r: "The show is open on Friday 12 and Saturday 13 March from 9:30 am to 7 pm, and on Sunday 14 March from 9:30 am to 6 pm, at the Parc Floral de Paris.",
    },
    {
      q: "How do I get there?",
      r: "By metro: line 1, Château de Vincennes station (end of the line). By RER: line A, Vincennes station.",
    },
  ],
  exposer: { question: "Are you a brand or a distributor?", lien: "Exhibit at Barbecue Expo 2027" },
  grandPublic: { question: "Coming with family or friends?", lien: "General public tickets" },
  bientot: "Trade tickets open soon.",
};

/** Français sur le site français, anglais sur les six autres langues. */
export function contenuPro(locale: string): TextesPro {
  return locale === "fr" ? FR : EN;
}
