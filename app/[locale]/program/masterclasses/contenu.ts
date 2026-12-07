/**
 * Textes de la page Masterclasses (maquette « Page Masterclasses — Barbecue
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
    position: "50% 25%",
  },
  lorenzo: { nom: "Lorenzo", compte: "@lafrenchpizza", photo: "/masterclasses/lorenzo.jpg", position: "50% 20%" },
  raphael: {
    nom: "Raphaël Guillot",
    compte: "@lebarbecuederafa",
    photo: "/masterclasses/raphael-guillot.jpg",
    position: "50% 20%",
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
    auProgramme: string;
    reparsAvec: string;
    degustation: string;
    duree: string;
    /** après « 1h45 » dans la carte */
    dureeDimanche: string;
    format: string;
    niveau: string;
    tousNiveaux: string;
    sessions: string;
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
    titre: "Masterclasses — Barbecue Expo 2027",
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
    dates: "12 · 13 · 14 mars 2027 — Parc Floral de Paris",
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
    auProgramme: "Au programme",
    reparsAvec: "Tu repars avec",
    degustation: "À la dégustation",
    duree: "Durée",
    dureeDimanche: "(1h30 le dimanche)",
    format: "Format",
    niveau: "Niveau",
    tousNiveaux: "tous niveaux",
    sessions: "Sessions",
    parPersonne: "par personne · 20 places par session",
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
      presentation: "Pitmaster et formateur, aux commandes des masterclasses du salon depuis la première édition",
      titre: "L'art des épices et des rubs : le bon geste au bon moment",
      court: "Épices et rubs : fumoir, grill, plancha",
      accroche:
        "Un même mélange d'épices peut sublimer une pièce au fumoir et brûler en trente secondes sur une plancha. Tout se joue sur le choix des épices, leur mouture et le moment où on les applique. Stéphane te donne les règles pour assaisonner juste, quel que soit ton mode de cuisson.",
      programme: [
        {
          titre: "Au fumoir (low & slow)",
          texte:
            "formuler et appliquer un rub qui fixe la fumée, construit un bark savoureux et garde l'équilibre des saveurs sur les cuissons longues.",
        },
        {
          titre: "Au grill (chaleur directe et indirecte)",
          texte:
            "maîtriser sucres et aromates face à la flamme pour saisir sans carboniser, et savoir quand assaisonner : avant, pendant ou en finition.",
        },
        {
          titre: "À la plancha (saisie par contact)",
          texte:
            "adapter la mouture des épices et tirer parti des corps gras et des jus pour ne jamais brûler tes aromates.",
        },
      ],
      reparsAvec:
        "Les règles pour composer tes propres rubs et les appliquer au bon moment, plus un mémo pédagogique envoyé par e-mail après la session.",
      degustation:
        "Un vrai festin de pitmaster : magret, bavette, échine et basse côte, chacun sublimé par son rub, avec des légumes grillés et leur chimichurri.",
      format: "pratique en binôme ou trinôme, sur fumoir, grill et plancha",
    },
    lorenzo: {
      badge: "Pizza napolitaine",
      presentation: "Pizzaïolo, créateur de Lafrenchpizza",
      titre: "Comprendre et réussir sa pâte à pizza napolitaine maison, comme un pro",
      court: "Pâte à pizza napolitaine",
      accroche:
        "Une pizza napolitaine se joue presque entièrement dans sa pâte. Lorenzo t'explique le rôle de chaque ingrédient et les principes de la fermentation, puis tu passes aussitôt à la pratique pour réaliser, étape par étape, une pâte que tu sauras refaire chez toi.",
      programme: [
        {
          titre: "Les ingrédients",
          texte: "farine 00, eau, sel, levure : ce que chacun apporte, et comment les doser pour une pâte légère et digeste.",
        },
        {
          titre: "La fermentation",
          texte: "temps, température, maturation : les principes qui donnent du goût, du volume et une corniche bien alvéolée.",
        },
        {
          titre: "Le façonnage et la cuisson",
          texte: "pétrir, bouler, étaler sans écraser la pâte, garnir, puis enfourner dans un four à pizza professionnel.",
        },
      ],
      reparsAvec: "La méthode complète et les bons dosages pour réussir ta pâte napolitaine à la maison.",
      degustation: "La vraie pizza Margherita napolitaine, comme on te la sert là-bas… les secrets en plus !",
      format: "théorie puis pratique, cuisson au four à pizza",
    },
    raphael: {
      badge: "Viandes argentines",
      presentation: "Pitmaster, à la tête de l'une des plus grandes communautés barbecue de France",
      titre: "Les viandes argentines : choisir, assaisonner, cuire",
      court: "Cuisson des viandes argentines",
      accroche:
        "Les viandes argentines ont leurs propres codes : des morceaux qu'on ne voit pas toujours chez nous, un assaisonnement minimaliste et une cuisson menée avec patience. Rafa t'apprend à les reconnaître, à les préparer et à les cuire pour une viande bien saisie à l'extérieur et fondante à cœur.",
      programme: [
        {
          titre: "Les morceaux",
          texte: "reconnaître les pièces emblématiques de la tradition argentine, les choisir chez ton boucher et les parer.",
        },
        {
          titre: "L'assaisonnement",
          texte: "quand et comment saler pour respecter le goût de la viande, et préparer un chimichurri.",
        },
        {
          titre: "La cuisson et le service",
          texte: "gérer la chaleur selon l'épaisseur de chaque pièce, contrôler la cuisson, laisser reposer, puis trancher et servir.",
        },
      ],
      reparsAvec: "Les bases pour cuisiner les viandes argentines chez toi, du choix des morceaux au service.",
      degustation: "Le goût de l'Argentine : des viandes tranchées minute et leur chimichurri, comme à Buenos Aires.",
      format: "démonstration puis pratique",
    },
  },
};

const EN: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses — Barbecue Expo 2027",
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
    dates: "12 · 13 · 14 March 2027 — Parc Floral de Paris",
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
    auProgramme: "What you'll do",
    reparsAvec: "You'll leave with",
    degustation: "The tasting",
    duree: "Duration",
    dureeDimanche: "(1h30 on Sunday)",
    format: "Format",
    niveau: "Level",
    tousNiveaux: "all levels",
    sessions: "Sessions",
    parPersonne: "per person · 20 seats per session",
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
      presentation: "Pitmaster and trainer, running the show's masterclasses since the very first edition",
      titre: "The art of spices and rubs: the right move at the right time",
      court: "Spices and rubs: smoker, grill, plancha",
      accroche:
        "The same spice blend can transform a cut in the smoker and burn in thirty seconds on a plancha. It all comes down to the choice of spices, how finely they're ground and when you apply them. Stéphane gives you the rules to season right, whatever your cooking method.",
      programme: [
        {
          titre: "In the smoker (low & slow)",
          texte: "build and apply a rub that holds the smoke, creates a tasty bark and keeps the flavours balanced over long cooks.",
        },
        {
          titre: "On the grill (direct and indirect heat)",
          texte: "handle sugars and herbs over the flame to sear without charring, and know when to season: before, during or at the end.",
        },
        {
          titre: "On the plancha (contact searing)",
          texte: "adapt the grind of your spices and make the most of fats and juices so your aromatics never burn.",
        },
      ],
      reparsAvec: "The rules to create your own rubs and apply them at the right time, plus a recap sheet emailed after the session.",
      degustation:
        "A true pitmaster feast: duck breast, flank, pork neck and chuck, each one lifted by its rub, with grilled vegetables and their chimichurri.",
      format: "hands-on in pairs or threes, on smoker, grill and plancha",
    },
    lorenzo: {
      badge: "Neapolitan pizza",
      presentation: "Pizzaiolo, founder of Lafrenchpizza",
      titre: "Understand and master homemade Neapolitan pizza dough, like a pro",
      court: "Neapolitan pizza dough",
      accroche:
        "A Neapolitan pizza is almost entirely about its dough. Lorenzo explains the role of each ingredient and the principles of fermentation, then you move straight to practice and make, step by step, a dough you'll be able to make again at home.",
      programme: [
        {
          titre: "The ingredients",
          texte: "00 flour, water, salt, yeast: what each one brings, and how to measure them for a light, digestible dough.",
        },
        {
          titre: "Fermentation",
          texte: "time, temperature, maturation: the principles behind flavour, volume and a well-aerated crust.",
        },
        {
          titre: "Shaping and baking",
          texte: "knead, ball, stretch without crushing the dough, top, then bake in a professional pizza oven.",
        },
      ],
      reparsAvec: "The complete method and the right quantities to nail your Neapolitan dough at home.",
      degustation: "A real Neapolitan Margherita, just like over there… with the secrets on top!",
      format: "theory then practice, baked in a pizza oven",
    },
    raphael: {
      badge: "Argentine meats",
      presentation: "Pitmaster, behind one of the largest barbecue communities in France",
      titre: "Argentine meats: choose, season, cook",
      court: "Cooking Argentine meats",
      accroche:
        "Argentine meats have their own codes: cuts you don't often see here, minimal seasoning and patient cooking. Rafa teaches you to recognise them, prepare them and cook them for meat that's well seared outside and tender inside.",
      programme: [
        {
          titre: "The cuts",
          texte: "recognise the signature cuts of the Argentine tradition, choose them at your butcher's and trim them.",
        },
        {
          titre: "Seasoning",
          texte: "when and how to salt to respect the taste of the meat, and how to make a chimichurri.",
        },
        {
          titre: "Cooking and serving",
          texte: "manage the heat according to each cut's thickness, check doneness, rest, then slice and serve.",
        },
      ],
      reparsAvec: "The basics to cook Argentine meats at home, from choosing the cuts to serving.",
      degustation: "A taste of Argentina: meats sliced to order with their chimichurri, just like in Buenos Aires.",
      format: "demonstration then practice",
    },
  },
};

export function contenu(locale: string): TextesMasterclasses {
  return locale === "fr" ? FR : EN;
}
