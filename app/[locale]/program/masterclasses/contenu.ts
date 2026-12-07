/**
 * Textes de la page Masterclasses (maquette « Page Masterclasses · Barbecue
 * Expo 2027 », décembre 2026). Français et anglais ; les autres langues du site
 * reprennent l'anglais, comme le module de réservation Bunny Hunter.
 *
 * Réservation : module Bunny Hunter de la billetterie grand public intégré à
 * la page (comme sur /billetterie), limité au lien de diffusion « Masterclass »
 * (les sessions à 120 €, plus les pass d'entrée proposés sur tous les liens).
 */

/** Jeton du lien de diffusion « Masterclass » de Bunny Hunter (?w=…). */
export const LIEN_DIFFUSION = "026931578ef638a64ab5471d69063a9bb0faaa8f5dd18e9f43d221841a841e21";

/**
 * Page Bunny Hunter du même lien, dans la langue du module (français ou
 * anglais) : seulement si le module intégré n'a pas d'adresse.
 */
export function lienReservation(locale: string) {
  return `https://expo.jpc-events.com/ticket/billetterie-grand-public?w=${LIEN_DIFFUSION}&locale=${locale === "fr" ? "fr" : "en"}`;
}

/** Prix d'une session (€ TTC), identique dans Bunny Hunter. */
export const PRIX_SESSION = 120;
export const PLACES_SESSION = 20;

export type IdChef = "stephane" | "lorenzo" | "raphael";
export type IdJour = "vendredi" | "samedi" | "dimanche";

export const CHEFS: Record<IdChef, { nom: string; compte: string; photo: string; position: string }> = {
  stephane: {
    nom: "Stéphane Nowowiejski",
    compte: "@stephanebarbecue",
    photo: "/masterclasses/stephane-nowowiejski.jpg",
    position: "18% 6%",
  },
  lorenzo: { nom: "Lorenzo", compte: "@lafrenchpizza", photo: "/masterclasses/lorenzo.jpg", position: "50% 8%" },
  raphael: {
    nom: "Raphaël Guillot",
    compte: "@lebarbecuederafa",
    photo: "/masterclasses/raphael-guillot.jpg",
    position: "62% 10%",
  },
};

export const ORDRE_CHEFS: readonly IdChef[] = ["stephane", "lorenzo", "raphael"];

/** Durée d'une session selon le jour (Bunny Hunter) : 1h45, 1h30 le dimanche. */
export const DUREE: Record<IdJour, string> = { vendredi: "1h45", samedi: "1h45", dimanche: "1h30" };

/** Horaires des sessions, par jour, dans l'ordre de la journée. */
export const PROGRAMME: Record<IdJour, readonly { heure: string; chef: IdChef }[]> = {
  vendredi: [
    { heure: "10h00", chef: "stephane" },
    { heure: "12h15", chef: "lorenzo" },
    { heure: "14h30", chef: "raphael" },
  ],
  samedi: [
    { heure: "12h15", chef: "stephane" },
    { heure: "14h30", chef: "lorenzo" },
    { heure: "16h45", chef: "raphael" },
  ],
  dimanche: [
    { heure: "10h00", chef: "stephane" },
    { heure: "14h00", chef: "raphael" },
    { heure: "16h00", chef: "lorenzo" },
  ],
};

/**
 * Quatrième session de chaque jour (12 en tout) : chef et sujet annoncés plus
 * tard, créneau « Chef à confirmer » de Bunny Hunter, pas encore en vente.
 */
export const A_CONFIRMER: Record<IdJour, string> = {
  vendredi: "16h45",
  samedi: "10h00",
  dimanche: "12h00",
};

export const ORDRE_JOURS: readonly IdJour[] = ["vendredi", "samedi", "dimanche"];

type Masterclass = {
  badge: string;
  presentation: string;
  titre: string;
  /** titre court du programme */
  court: string;
  accroche: string;
  programme: { titre: string; texte: string }[];
  reparsAvec: string;
  degustation: string;
  format: string;
};

export type TextesMasterclasses = {
  meta: { titre: string; description: string };
  hero: {
    surtitre: string;
    titre: [string, string];
    texte: string;
    choisir: string;
    voirProgramme: string;
    dates: string;
  };
  chiffres: { valeur: string; libelle: string }[];
  liste: { titre: string; texte: string };
  carte: {
    reparsAvec: string;
    degustation: string;
    /** « : » à la française ou à l'anglaise, entre un intitulé et son texte */
    deuxPoints: string;
    /** durée des sessions, dans le pied de carte */
    duree: string;
    tousNiveaux: string;
    parPersonne: string;
    reserverPlace: string;
  };
  jours: Record<IdJour, { nom: string; court: string; date: string }>;
  programme: { titre: string; aConfirmer: { titre: string; texte: string } };
  /** Module de vente : bandeau du cadre et bouton de la barre panier (mobile). */
  module: { titre: string; securise: string; continuer: string };
  bonASavoir: { titre: string; cartes: { titre: string; texte: string }[]; billetterie: string };
  masterclasses: Record<IdChef, Masterclass>;
};

const FR: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Épices et rubs, pizza napolitaine, viandes argentines : douze masterclasses sur trois jours au Barbecue Expo, 20 places par session, dégustation incluse.",
  },
  hero: {
    surtitre: "Masterclasses",
    titre: ["Cuisine avec les chefs.", "Repars avec leurs secrets."],
    texte:
      "Pendant les trois jours du salon, trois chefs ouvrent leur poste à 20 personnes par session. Tu ne regardes pas : tu pratiques avec eux, tu apprends leurs gestes, et chaque masterclass se termine par la dégustation de ce que vous avez préparé ensemble.",
    choisir: "Choisir ma masterclass",
    voirProgramme: "Voir le programme",
    dates: "12 · 13 · 14 mars 2027 · Parc Floral de Paris",
  },
  chiffres: [
    { valeur: "12", libelle: "masterclasses sur 3 jours" },
    { valeur: "20", libelle: "places maximum par session" },
    { valeur: "1h45", libelle: "par session (1h30 le dimanche)" },
    { valeur: "100 %", libelle: "pratique, dégustation incluse" },
  ],
  liste: {
    titre: "Les masterclasses",
    texte:
      "Épices et rubs, pizza napolitaine, viandes argentines : trois savoir-faire, trois chefs. Chacun tient une masterclass par jour, du vendredi au dimanche. Choisis ton sujet, puis ton créneau : les places partent vite.",
  },
  carte: {
    reparsAvec: "Tu repars avec",
    degustation: "À la dégustation",
    deuxPoints: " : ",
    duree: "1h45 (1h30 le dimanche)",
    tousNiveaux: "tous niveaux",
    parPersonne: "par personne",
    reserverPlace: "Réserver ma place",
  },
  jours: {
    vendredi: { nom: "Vendredi", court: "Ven.", date: "12 mars · 9h30 – 19h" },
    samedi: { nom: "Samedi", court: "Sam.", date: "13 mars · 9h30 – 19h" },
    dimanche: { nom: "Dimanche", court: "Dim.", date: "14 mars · 9h30 – 18h" },
  },
  programme: {
    titre: "Le programme",
    aConfirmer: { titre: "Chef à confirmer", texte: "Chef et sujet annoncés prochainement · réservation bientôt ouverte" },
  },
  module: { titre: "Vos places", securise: "Paiement sécurisé", continuer: "Continuer" },
  bonASavoir: {
    titre: "Bon à savoir",
    cartes: [
      {
        titre: "Une vraie session de pratique",
        texte:
          "Le chef montre chaque étape, puis tu la refais à ton poste avec ses conseils. Matériel et ingrédients sont fournis : tu viens les mains libres. Chaque session se termine par une dégustation.",
      },
      {
        titre: "Réservation et billet d'entrée",
        texte:
          "La masterclass se réserve séparément : elle n'est pas comprise dans le billet d'entrée du salon. Les places sont limitées à 20 par session.",
      },
      {
        titre: "Le jour J",
        texte:
          "Rends-toi à l'espace masterclasses 10 minutes avant le début de ta session. Elle démarre à l'heure : ce temps te permet de t'installer à ton poste.",
      },
    ],
    billetterie: "Billetterie",
  },
  masterclasses: {
    stephane: {
      badge: "Fumoir · Grill · Plancha",
      presentation: "Pitmaster et formateur, au salon depuis la première édition",
      titre: "Épices et rubs : le bon geste au bon moment",
      court: "Épices et rubs : fumoir, grill, plancha",
      accroche:
        "Un même mélange d'épices peut sublimer une pièce au fumoir et brûler en trente secondes sur une plancha. Stéphane te donne les règles pour assaisonner juste, quelle que soit la cuisson.",
      programme: [
        { titre: "Fumoir", texte: "un rub qui fixe la fumée et construit le bark" },
        { titre: "Grill", texte: "saisir sans carboniser, et savoir quand assaisonner" },
        { titre: "Plancha", texte: "la bonne mouture pour ne jamais brûler tes épices" },
      ],
      reparsAvec: "tes propres règles de rub, et un mémo envoyé par e-mail.",
      degustation: "magret, bavette, échine et basse côte, chacun avec son rub.",
      format: "pratique en binôme ou trinôme",
    },
    lorenzo: {
      badge: "Pizza napolitaine",
      presentation: "Pizzaïolo, créateur de Lafrenchpizza",
      titre: "Réussir sa pâte à pizza napolitaine, comme un pro",
      court: "Pâte à pizza napolitaine",
      accroche:
        "Une pizza napolitaine se joue presque entièrement dans sa pâte. Lorenzo t'explique chaque ingrédient et la fermentation, puis tu réalises une pâte que tu sauras refaire chez toi.",
      programme: [
        { titre: "Ingrédients", texte: "farine 00, eau, sel, levure, et leurs bons dosages" },
        { titre: "Fermentation", texte: "le temps et la température qui donnent goût et volume" },
        { titre: "Façonnage et cuisson", texte: "bouler, étaler, garnir, enfourner au four à pizza" },
      ],
      reparsAvec: "la méthode et les dosages pour refaire ta pâte à la maison.",
      degustation: "une vraie Margherita napolitaine, tout juste sortie du four.",
      format: "théorie puis pratique",
    },
    raphael: {
      badge: "Viandes argentines",
      presentation: "Pitmaster, suivi par l'une des plus grandes communautés barbecue de France",
      titre: "Les viandes argentines : choisir, assaisonner, cuire",
      court: "Cuisson des viandes argentines",
      accroche:
        "Des morceaux qu'on voit peu chez nous, un assaisonnement minimaliste et une cuisson patiente. Rafa t'apprend à les choisir et à les cuire : bien saisis dehors, fondants à cœur.",
      programme: [
        { titre: "Morceaux", texte: "reconnaître les pièces argentines et les parer" },
        { titre: "Assaisonnement", texte: "saler au bon moment et préparer un chimichurri" },
        { titre: "Cuisson et service", texte: "gérer la chaleur, laisser reposer, trancher" },
      ],
      reparsAvec: "les bases pour cuisiner les viandes argentines chez toi.",
      degustation: "des viandes tranchées minute et leur chimichurri.",
      format: "démonstration puis pratique",
    },
  },
};

const EN: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Spices and rubs, Neapolitan pizza, Argentine meats: twelve masterclasses over three days at Barbecue Expo, 20 seats per session, tasting included.",
  },
  hero: {
    surtitre: "Masterclasses",
    titre: ["Cook with the chefs.", "Leave with their secrets."],
    texte:
      "Over the three days of the show, three chefs open their station to 20 people per session. You don't just watch: you practise with them, learn their techniques, and every masterclass ends with a tasting of what you've cooked together.",
    choisir: "Choose my masterclass",
    voirProgramme: "See the schedule",
    dates: "12 · 13 · 14 March 2027 · Parc Floral de Paris",
  },
  chiffres: [
    { valeur: "12", libelle: "masterclasses over 3 days" },
    { valeur: "20", libelle: "seats max per session" },
    { valeur: "1h45", libelle: "per session (1h30 on Sunday)" },
    { valeur: "100%", libelle: "hands-on, tasting included" },
  ],
  liste: {
    titre: "The masterclasses",
    texte:
      "Spices and rubs, Neapolitan pizza, Argentine meats: three crafts, three chefs. Each one runs a masterclass a day, Friday to Sunday. Pick your topic, then your slot: seats go fast.",
  },
  carte: {
    reparsAvec: "You leave with",
    degustation: "Tasting",
    deuxPoints: ": ",
    duree: "1h45 (1h30 on Sunday)",
    tousNiveaux: "all levels",
    parPersonne: "per person",
    reserverPlace: "Book my seat",
  },
  jours: {
    vendredi: { nom: "Friday", court: "Fri.", date: "12 March · 9:30am – 7pm" },
    samedi: { nom: "Saturday", court: "Sat.", date: "13 March · 9:30am – 7pm" },
    dimanche: { nom: "Sunday", court: "Sun.", date: "14 March · 9:30am – 6pm" },
  },
  programme: {
    titre: "The schedule",
    aConfirmer: { titre: "Chef to be confirmed", texte: "Chef and topic announced soon · booking opens later" },
  },
  module: { titre: "Your seats", securise: "Secure payment", continuer: "Continue" },
  bonASavoir: {
    titre: "Good to know",
    cartes: [
      {
        titre: "A real hands-on session",
        texte:
          "The chef shows each step, then you redo it at your own station with their advice. Equipment and ingredients are provided: just bring yourself. Every session ends with a tasting.",
      },
      {
        titre: "Booking and entry ticket",
        texte:
          "Masterclasses are booked separately: they are not included in the show entry ticket. Seats are limited to 20 per session.",
      },
      {
        titre: "On the day",
        texte:
          "Come to the masterclass area 10 minutes before your session starts. It begins on time: this gives you time to settle in at your station.",
      },
    ],
    billetterie: "Tickets",
  },
  masterclasses: {
    stephane: {
      badge: "Smoker · Grill · Plancha",
      presentation: "Pitmaster and trainer, at the show since the very first edition",
      titre: "Spices and rubs: the right move at the right time",
      court: "Spices and rubs: smoker, grill, plancha",
      accroche:
        "The same spice blend can transform a cut in the smoker and burn in thirty seconds on a plancha. Stéphane gives you the rules to season right, whatever the cooking method.",
      programme: [
        { titre: "Smoker", texte: "a rub that holds the smoke and builds the bark" },
        { titre: "Grill", texte: "sear without charring, and know when to season" },
        { titre: "Plancha", texte: "the right grind so your spices never burn" },
      ],
      reparsAvec: "your own rub rules, plus a recap sheet sent by email.",
      degustation: "duck breast, flank, pork neck and chuck, each with its rub.",
      format: "hands-on in pairs or threes",
    },
    lorenzo: {
      badge: "Neapolitan pizza",
      presentation: "Pizzaiolo, founder of Lafrenchpizza",
      titre: "Master Neapolitan pizza dough, like a pro",
      court: "Neapolitan pizza dough",
      accroche:
        "A Neapolitan pizza is almost entirely about its dough. Lorenzo explains each ingredient and fermentation, then you make a dough you'll be able to make again at home.",
      programme: [
        { titre: "Ingredients", texte: "00 flour, water, salt, yeast, and the right quantities" },
        { titre: "Fermentation", texte: "the time and temperature behind flavour and volume" },
        { titre: "Shaping and baking", texte: "ball, stretch, top, bake in a pizza oven" },
      ],
      reparsAvec: "the method and quantities to make your dough again at home.",
      degustation: "a real Neapolitan Margherita, fresh from the oven.",
      format: "theory then practice",
    },
    raphael: {
      badge: "Argentine meats",
      presentation: "Pitmaster, followed by one of the largest barbecue communities in France",
      titre: "Argentine meats: choose, season, cook",
      court: "Cooking Argentine meats",
      accroche:
        "Cuts you rarely see here, minimal seasoning and patient cooking. Rafa teaches you to choose and cook them: well seared outside, tender inside.",
      programme: [
        { titre: "Cuts", texte: "recognise the Argentine cuts and trim them" },
        { titre: "Seasoning", texte: "salt at the right time and make a chimichurri" },
        { titre: "Cooking and serving", texte: "manage the heat, rest, slice" },
      ],
      reparsAvec: "the basics to cook Argentine meats at home.",
      degustation: "meats sliced to order with their chimichurri.",
      format: "demonstration then practice",
    },
  },
};

export function contenu(locale: string): TextesMasterclasses {
  return locale === "fr" ? FR : EN;
}
