/**
 * Textes de la page Masterclasses (maquette « Page Masterclasses · Barbecue
 * Expo 2027 », décembre 2026), dans les 7 langues du site. Le module de
 * réservation Bunny Hunter, lui, n'existe qu'en français et en anglais.
 *
 * Réservation : module Bunny Hunter de la billetterie grand public intégré à
 * la page (comme sur /billetterie), limité au lien de diffusion « Masterclass »
 * (les sessions, de 80 € à 130 € selon le chef, plus les pass d'entrée proposés
 * sur tous les liens).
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

export const PLACES_SESSION = 20;

export type IdChef = "stephane" | "lorenzo" | "raphael";

/** Prix d'une session de chaque chef (€ TTC), à tenir identique à Bunny Hunter. */
export const PRIX_SESSION: Record<IdChef, number> = { stephane: 90, lorenzo: 80, raphael: 130 };
/** Le prix le plus bas, pour « dès … » sur le bouton collé en bas de l'écran mobile. */
export const PRIX_MINI = Math.min(...Object.values(PRIX_SESSION));
export type IdJour = "vendredi" | "samedi" | "dimanche";

export const CHEFS: Record<IdChef, { nom: string; compte: string; photo: string; position: string }> = {
  stephane: {
    nom: "Stéphane Nowowiejski",
    compte: "@stephanebarbecue",
    photo: "/masterclasses/stephane-nowowiejski.jpg",
    position: "50% 4%",
  },
  lorenzo: { nom: "Lorenzo", compte: "@lafrenchpizza", photo: "/masterclasses/lorenzo.jpg", position: "50% 6%" },
  raphael: {
    nom: "Raphaël Guillot",
    compte: "@lebarbecuederafa",
    photo: "/masterclasses/raphael-guillot.jpg",
    position: "50% 8%",
  },
};

/** Ordre des cartes : celui de la journée (Stéphane 10h00, Raphaël 12h15, Lorenzo 14h30). */
export const ORDRE_CHEFS: readonly IdChef[] = ["stephane", "raphael", "lorenzo"];

/** Horaires des sessions (emploi du temps du 10/12/2026, sessions de 1h30), par jour, dans l'ordre de la journée. */
/** `complet` : session complète dans Bunny Hunter (à tenir à jour à la main avec la billetterie). */
export const PROGRAMME: Record<IdJour, readonly { heure: string; chef: IdChef; complet?: boolean }[]> = {
  vendredi: [
    { heure: "10h00", chef: "stephane", complet: true },
    { heure: "12h15", chef: "raphael" },
    { heure: "14h30", chef: "lorenzo" },
  ],
  samedi: [
    { heure: "10h00", chef: "stephane" },
    { heure: "12h15", chef: "raphael" },
    { heure: "14h30", chef: "lorenzo" },
  ],
  dimanche: [
    { heure: "10h00", chef: "stephane" },
    { heure: "12h15", chef: "raphael" },
    { heure: "14h30", chef: "lorenzo" },
  ],
};

/**
 * Quatrième session du vendredi et du samedi (11 sessions en tout) : chef et
 * sujet annoncés plus tard, créneau « Chef à confirmer » de Bunny Hunter, pas
 * encore en vente. Pas de 4e session le dimanche (le salon ferme à 18h00).
 */
export const A_CONFIRMER: Partial<Record<IdJour, string>> = {
  vendredi: "16h30",
  samedi: "16h30",
};

/** Durée d'une session, en minutes (heure de fin affichée dans le programme). */
export const DUREE_SESSION_MIN = 90;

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
  /** absent quand la dégustation est déjà une étape de la liste (cours-dégustation de Rafa) */
  degustation?: string;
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
    /** devant le prix le plus bas (« dès 80 € »), sur le bouton collé en bas de l'écran mobile */
    des: string;
    /** devant les créneaux du chef, sur sa carte */
    sessions: string;
  };
  jours: Record<IdJour, { nom: string; court: string; date: string }>;
  /** Heures du programme : séparateur (10h00, 10:00, 10.00) et durée d'une session selon le jour. */
  heures: { separateur: string; duree: Record<IdJour, string> };
  programme: { titre: string; complet: string; aConfirmer: { titre: string; texte: string } };
  /** Module de vente : bandeau du cadre et bouton de la barre panier (mobile). */
  module: { titre: string; securise: string; continuer: string };
  bonASavoir: { titre: string; cartes: { titre: string; texte: string }[]; billetterie: string };
  masterclasses: Record<IdChef, Masterclass>;
};

const FR: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Épices et rubs, pizza napolitaine, viandes argentines : onze masterclasses sur trois jours au Barbecue Expo, 20 places par session, dégustation incluse.",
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
    { valeur: "11", libelle: "masterclasses sur 3 jours" },
    { valeur: "20", libelle: "places maximum par session" },
    { valeur: "1h30", libelle: "par session" },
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
    duree: "1h30",
    tousNiveaux: "tous niveaux",
    parPersonne: "par personne",
    reserverPlace: "Réserver ma place",
    des: "dès",
    sessions: "Sessions",
  },
  jours: {
    vendredi: { nom: "Vendredi", court: "Ven.", date: "12 mars · 9h30 – 19h" },
    samedi: { nom: "Samedi", court: "Sam.", date: "13 mars · 9h30 – 19h" },
    dimanche: { nom: "Dimanche", court: "Dim.", date: "14 mars · 9h30 – 18h" },
  },
  heures: { separateur: "h", duree: { vendredi: "1h30", samedi: "1h30", dimanche: "1h30" } },
  programme: {
    titre: "Le programme",
    complet: "Complet",
    aConfirmer: { titre: "Chef à confirmer", texte: "Chef et sujet annoncés prochainement · réservation bientôt ouverte" },
  },
  module: { titre: "Vos places", securise: "Paiement sécurisé", continuer: "Continuer" },
  bonASavoir: {
    titre: "Bon à savoir",
    cartes: [
      {
        titre: "Pratique ou cours-dégustation",
        texte:
          "Avec Stéphane et Lorenzo, le chef montre chaque étape, puis tu la refais à ton poste avec ses conseils. Avec Rafa, c'est un cours-dégustation : il cuisine devant toi, t'explique tout et tu goûtes chaque pièce. Matériel et ingrédients sont fournis : tu viens les mains libres, et la dégustation est toujours comprise.",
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
      titre: "Épices & rubs : les secrets des pitmasters",
      court: "Épices & rubs : les secrets des pitmasters",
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
      titre: "Les secrets des pizzaiolos : la pizza napolitaine",
      court: "Les secrets des pizzaiolos : la pizza napolitaine",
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
      titre: "Tout savoir sur l'asado argentin (cours-dégustation)",
      court: "Tout savoir sur l'asado argentin (cours-dégustation)",
      accroche:
        "Des morceaux qu'on voit peu chez nous, un assaisonnement minimaliste et une cuisson patiente. Rafa cuisine l'asado devant toi, t'explique chaque geste, et tu goûtes au fil du cours.",
      programme: [
        { titre: "Les morceaux", texte: "reconnaître les pièces de l'asado et savoir les choisir" },
        { titre: "Le feu et la cuisson", texte: "le sel, la braise et le repos, expliqués pendant que Rafa cuisine" },
        { titre: "La dégustation", texte: "chaque pièce tranchée minute, avec son chimichurri" },
      ],
      reparsAvec: "les bases pour réussir un asado chez toi.",
      format: "cours-dégustation",
    },
  },
};

const EN: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Spices and rubs, Neapolitan pizza, Argentine meats: eleven masterclasses over three days at Barbecue Expo, 20 seats per session, tasting included.",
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
    { valeur: "11", libelle: "masterclasses over 3 days" },
    { valeur: "20", libelle: "seats max per session" },
    { valeur: "1h30", libelle: "per session" },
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
    duree: "1h30",
    tousNiveaux: "all levels",
    parPersonne: "per person",
    reserverPlace: "Book my seat",
    des: "from",
    sessions: "Sessions",
  },
  jours: {
    vendredi: { nom: "Friday", court: "Fri.", date: "12 March · 9:30am – 7pm" },
    samedi: { nom: "Saturday", court: "Sat.", date: "13 March · 9:30am – 7pm" },
    dimanche: { nom: "Sunday", court: "Sun.", date: "14 March · 9:30am – 6pm" },
  },
  heures: { separateur: ":", duree: { vendredi: "1h30", samedi: "1h30", dimanche: "1h30" } },
  programme: {
    titre: "The schedule",
    complet: "Sold out",
    aConfirmer: { titre: "Chef to be confirmed", texte: "Chef and topic announced soon · booking opens later" },
  },
  module: { titre: "Your seats", securise: "Secure payment", continuer: "Continue" },
  bonASavoir: {
    titre: "Good to know",
    cartes: [
      {
        titre: "Hands-on or class and tasting",
        texte:
          "With Stéphane and Lorenzo, the chef shows each step, then you redo it at your own station with their advice. With Rafa, it's a class and tasting: he cooks in front of you, explains everything and you taste each cut. Equipment and ingredients are provided: just bring yourself, and the tasting is always included.",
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
      titre: "Spices & rubs: the pitmasters' secrets",
      court: "Spices & rubs: the pitmasters' secrets",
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
      titre: "The pizzaiolos' secrets: Neapolitan pizza",
      court: "The pizzaiolos' secrets: Neapolitan pizza",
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
      titre: "All about Argentinian asado (class and tasting)",
      court: "All about Argentinian asado (class and tasting)",
      accroche:
        "Cuts you rarely see here, minimal seasoning and patient cooking. Rafa cooks the asado in front of you, explains every move, and you taste as the class goes on.",
      programme: [
        { titre: "Cuts", texte: "recognise the asado cuts and know how to choose them" },
        { titre: "Fire and cooking", texte: "salt, embers and resting, explained while Rafa cooks" },
        { titre: "Tasting", texte: "each cut sliced to order, with its chimichurri" },
      ],
      reparsAvec: "the basics for a great asado at home.",
      format: "class and tasting",
    },
  },
};

const ES: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Especias y rubs, pizza napolitana, carnes argentinas: once masterclasses en tres días en Barbecue Expo, 20 plazas por sesión, degustación incluida.",
  },
  hero: {
    surtitre: "Masterclasses",
    titre: ["Cocina con los chefs.", "Llévate sus secretos."],
    texte:
      "Durante los tres días del salón, tres chefs abren su puesto a 20 personas por sesión. No te limitas a mirar: practicas con ellos, aprendes sus técnicas y cada masterclass termina con la degustación de lo que habéis preparado juntos.",
    choisir: "Elegir mi masterclass",
    voirProgramme: "Ver el programa",
    dates: "12 · 13 · 14 de marzo de 2027 · Parc Floral de París",
  },
  chiffres: [
    { valeur: "11", libelle: "masterclasses en 3 días" },
    { valeur: "20", libelle: "plazas como máximo por sesión" },
    { valeur: "1h30", libelle: "por sesión" },
    { valeur: "100 %", libelle: "práctica, degustación incluida" },
  ],
  liste: {
    titre: "Las masterclasses",
    texte:
      "Especias y rubs, pizza napolitana, carnes argentinas: tres especialidades, tres chefs. Cada uno imparte una masterclass al día, de viernes a domingo. Elige tu tema y luego tu horario: las plazas vuelan.",
  },
  carte: {
    reparsAvec: "Te llevas",
    degustation: "En la degustación",
    deuxPoints: ": ",
    duree: "1 h 30",
    tousNiveaux: "todos los niveles",
    parPersonne: "por persona",
    reserverPlace: "Reservar mi plaza",
    des: "desde",
    sessions: "Sesiones",
  },
  jours: {
    vendredi: { nom: "Viernes", court: "Vie.", date: "12 de marzo · 9:30 – 19:00" },
    samedi: { nom: "Sábado", court: "Sáb.", date: "13 de marzo · 9:30 – 19:00" },
    dimanche: { nom: "Domingo", court: "Dom.", date: "14 de marzo · 9:30 – 18:00" },
  },
  heures: { separateur: ":", duree: { vendredi: "1 h 30", samedi: "1 h 30", dimanche: "1 h 30" } },
  programme: {
    titre: "El programa",
    complet: "Completo",
    aConfirmer: { titre: "Chef por confirmar", texte: "Chef y tema se anunciarán pronto · reservas próximamente" },
  },
  module: { titre: "Tus plazas", securise: "Pago seguro", continuer: "Continuar" },
  bonASavoir: {
    titre: "Información útil",
    cartes: [
      {
        titre: "Práctica o clase con degustación",
        texte:
          "Con Stéphane y Lorenzo, el chef enseña cada paso y luego tú lo repites en tu puesto con sus consejos. Con Rafa es una clase con degustación: cocina delante de ti, te lo explica todo y pruebas cada pieza. El material y los ingredientes los ponemos nosotros: vienes con las manos libres, y la degustación siempre está incluida.",
      },
      {
        titre: "Reserva y entrada al salón",
        texte:
          "La masterclass se reserva aparte: no está incluida en la entrada del salón. Las plazas están limitadas a 20 por sesión.",
      },
      {
        titre: "El día de tu sesión",
        texte:
          "Preséntate en el espacio de masterclasses 10 minutos antes del inicio de tu sesión. Empieza puntual: así tienes tiempo de instalarte en tu puesto.",
      },
    ],
    billetterie: "Entradas",
  },
  masterclasses: {
    stephane: {
      badge: "Ahumador · Parrilla · Plancha",
      presentation: "Pitmaster y formador, en el salón desde la primera edición",
      titre: "Especias y rubs: los secretos de los pitmasters",
      court: "Especias y rubs: los secretos de los pitmasters",
      accroche:
        "Una misma mezcla de especias puede realzar una pieza en el ahumador y quemarse en treinta segundos en una plancha. Stéphane te da las reglas para sazonar bien, sea cual sea la cocción.",
      programme: [
        { titre: "Ahumador", texte: "un rub que fija el humo y crea el bark" },
        { titre: "Parrilla", texte: "sellar sin carbonizar, y saber cuándo sazonar" },
        { titre: "Plancha", texte: "la molienda adecuada para no quemar nunca tus especias" },
      ],
      reparsAvec: "tus propias reglas de rub y una guía enviada por e-mail.",
      degustation: "magret de pato, vacío, aguja de cerdo y lomo bajo, cada uno con su rub.",
      format: "práctica en parejas o tríos",
    },
    lorenzo: {
      badge: "Pizza napolitana",
      presentation: "Pizzaiolo, creador de Lafrenchpizza",
      titre: "Los secretos de los pizzaiolos: la pizza napolitana",
      court: "Los secretos de los pizzaiolos: la pizza napolitana",
      accroche:
        "Una pizza napolitana depende casi por completo de su masa. Lorenzo te explica cada ingrediente y la fermentación, y luego preparas una masa que sabrás repetir en casa.",
      programme: [
        { titre: "Ingredientes", texte: "harina 00, agua, sal, levadura y sus proporciones" },
        { titre: "Fermentación", texte: "el tiempo y la temperatura que dan sabor y volumen" },
        { titre: "Formado y horneado", texte: "bolear, estirar, añadir los ingredientes, hornear en horno de pizza" },
      ],
      reparsAvec: "el método y las proporciones para repetir tu masa en casa.",
      degustation: "una auténtica Margherita napolitana, recién salida del horno.",
      format: "teoría y después práctica",
    },
    raphael: {
      badge: "Carnes argentinas",
      presentation: "Pitmaster, seguido por una de las mayores comunidades de barbacoa de Francia",
      titre: "Todo sobre el asado argentino (clase con degustación)",
      court: "Todo sobre el asado argentino (clase con degustación)",
      accroche:
        "Cortes poco habituales aquí, un sazonado mínimo y una cocción paciente. Rafa cocina el asado delante de ti, te explica cada gesto y vas probando a lo largo de la clase.",
      programme: [
        { titre: "Los cortes", texte: "reconocer los cortes del asado y saber elegirlos" },
        { titre: "El fuego y la cocción", texte: "la sal, las brasas y el reposo, explicados mientras Rafa cocina" },
        { titre: "La degustación", texte: "cada pieza cortada al momento, con su chimichurri" },
      ],
      reparsAvec: "las bases para hacer un buen asado en casa.",
      format: "clase con degustación",
    },
  },
};

const DE: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Gewürze und Rubs, neapolitanische Pizza, argentinisches Fleisch: elf Masterclasses an drei Tagen auf der Barbecue Expo, 20 Plätze pro Session, Verkostung inklusive.",
  },
  hero: {
    surtitre: "Masterclasses",
    titre: ["Koch mit den Chefs.", "Nimm ihre Geheimnisse mit."],
    texte:
      "An den drei Messetagen öffnen drei Chefs ihre Station für 20 Personen pro Session. Du schaust nicht nur zu: Du übst mit ihnen, lernst ihre Handgriffe, und jede Masterclass endet mit der Verkostung dessen, was ihr gemeinsam zubereitet habt.",
    choisir: "Masterclass wählen",
    voirProgramme: "Zum Programm",
    dates: "12. · 13. · 14. März 2027 · Parc Floral de Paris",
  },
  chiffres: [
    { valeur: "11", libelle: "Masterclasses an 3 Tagen" },
    { valeur: "20", libelle: "Plätze pro Session, höchstens" },
    { valeur: "1:30", libelle: "Stunden pro Session" },
    { valeur: "100 %", libelle: "Praxis, Verkostung inklusive" },
  ],
  liste: {
    titre: "Die Masterclasses",
    texte:
      "Gewürze und Rubs, neapolitanische Pizza, argentinisches Fleisch: drei Spezialgebiete, drei Chefs. Jeder gibt eine Masterclass pro Tag, von Freitag bis Sonntag. Wähl dein Thema, dann deinen Termin: Die Plätze sind schnell weg.",
  },
  carte: {
    reparsAvec: "Du nimmst mit",
    degustation: "Zur Verkostung",
    deuxPoints: ": ",
    duree: "1:30 Std.",
    tousNiveaux: "alle Niveaus",
    parPersonne: "pro Person",
    reserverPlace: "Meinen Platz buchen",
    des: "ab",
    sessions: "Termine",
  },
  jours: {
    vendredi: { nom: "Freitag", court: "Fr.", date: "12. März · 9:30 – 19:00 Uhr" },
    samedi: { nom: "Samstag", court: "Sa.", date: "13. März · 9:30 – 19:00 Uhr" },
    dimanche: { nom: "Sonntag", court: "So.", date: "14. März · 9:30 – 18:00 Uhr" },
  },
  heures: { separateur: ":", duree: { vendredi: "1:30 Std.", samedi: "1:30 Std.", dimanche: "1:30 Std." } },
  programme: {
    titre: "Das Programm",
    complet: "Ausgebucht",
    aConfirmer: { titre: "Chef folgt", texte: "Chef und Thema werden bald bekannt gegeben · Buchung bald möglich" },
  },
  module: { titre: "Deine Plätze", securise: "Sichere Zahlung", continuer: "Weiter" },
  bonASavoir: {
    titre: "Gut zu wissen",
    cartes: [
      {
        titre: "Praxis oder Kurs mit Verkostung",
        texte:
          "Bei Stéphane und Lorenzo zeigt der Chef jeden Schritt, dann machst du ihn an deiner Station mit seinen Tipps nach. Bei Rafa ist es ein Kurs mit Verkostung: Er grillt vor deinen Augen, erklärt alles, und du probierst jedes Stück. Ausrüstung und Zutaten werden gestellt: Du kommst mit leeren Händen, und die Verkostung ist immer inklusive.",
      },
      {
        titre: "Buchung und Eintrittskarte",
        texte:
          "Die Masterclass wird separat gebucht: Sie ist nicht im Messeticket enthalten. Pro Session gibt es höchstens 20 Plätze.",
      },
      {
        titre: "Am Tag selbst",
        texte:
          "Komm 10 Minuten vor Beginn deiner Session in den Masterclass-Bereich. Sie startet pünktlich: So hast du Zeit, dich an deiner Station einzurichten.",
      },
    ],
    billetterie: "Tickets",
  },
  masterclasses: {
    stephane: {
      badge: "Smoker · Grill · Plancha",
      presentation: "Pitmaster und Trainer, seit der ersten Ausgabe auf der Messe",
      titre: "Gewürze & Rubs: die Geheimnisse der Pitmaster",
      court: "Gewürze & Rubs: die Geheimnisse der Pitmaster",
      accroche:
        "Dieselbe Gewürzmischung kann ein Stück im Smoker veredeln und auf der Plancha in dreißig Sekunden verbrennen. Stéphane gibt dir die Regeln, um richtig zu würzen, egal wie du garst.",
      programme: [
        { titre: "Smoker", texte: "ein Rub, der den Rauch bindet und die Bark aufbaut" },
        { titre: "Grill", texte: "scharf anbraten, ohne zu verkohlen, und wissen, wann gewürzt wird" },
        { titre: "Plancha", texte: "der richtige Mahlgrad, damit deine Gewürze nie verbrennen" },
      ],
      reparsAvec: "deine eigenen Rub-Regeln und ein Merkblatt per E-Mail.",
      degustation: "Entenbrust, Flank Steak, Schweinenacken und Hochrippe, jeweils mit eigenem Rub.",
      format: "Praxis zu zweit oder zu dritt",
    },
    lorenzo: {
      badge: "Neapolitanische Pizza",
      presentation: "Pizzaiolo, Gründer von Lafrenchpizza",
      titre: "Die Geheimnisse der Pizzaioli: die neapolitanische Pizza",
      court: "Die Geheimnisse der Pizzaioli: die neapolitanische Pizza",
      accroche:
        "Bei einer neapolitanischen Pizza kommt es fast nur auf den Teig an. Lorenzo erklärt dir jede Zutat und die Gärung, dann machst du einen Teig, den du zu Hause nachmachen kannst.",
      programme: [
        { titre: "Zutaten", texte: "Mehl Typ 00, Wasser, Salz, Hefe und die richtigen Mengen" },
        { titre: "Gärung", texte: "Zeit und Temperatur für Geschmack und Volumen" },
        { titre: "Formen und Backen", texte: "Teiglinge formen, ausziehen, belegen, im Pizzaofen backen" },
      ],
      reparsAvec: "die Methode und die Mengen, um deinen Teig zu Hause nachzumachen.",
      degustation: "eine echte neapolitanische Margherita, frisch aus dem Ofen.",
      format: "erst Theorie, dann Praxis",
    },
    raphael: {
      badge: "Argentinisches Fleisch",
      presentation: "Pitmaster mit einer der größten Barbecue-Communitys Frankreichs",
      titre: "Alles über argentinisches Asado (Kurs mit Verkostung)",
      court: "Alles über argentinisches Asado (Kurs mit Verkostung)",
      accroche:
        "Zuschnitte, die man bei uns selten sieht, sparsames Würzen und geduldiges Garen. Rafa grillt das Asado vor deinen Augen, erklärt jeden Handgriff, und du probierst im Laufe des Kurses.",
      programme: [
        { titre: "Die Stücke", texte: "die Asado-Stücke erkennen und richtig auswählen" },
        { titre: "Feuer und Garen", texte: "Salz, Glut und Ruhezeit, erklärt, während Rafa grillt" },
        { titre: "Die Verkostung", texte: "jedes Stück frisch aufgeschnitten, mit Chimichurri" },
      ],
      reparsAvec: "die Grundlagen für ein gelungenes Asado zu Hause.",
      format: "Kurs mit Verkostung",
    },
  },
};

const NL: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Specerijen en rubs, Napolitaanse pizza, Argentijns vlees: elf masterclasses in drie dagen op Barbecue Expo, 20 plaatsen per sessie, proeverij inbegrepen.",
  },
  hero: {
    surtitre: "Masterclasses",
    titre: ["Kook met de chefs.", "Neem hun geheimen mee."],
    texte:
      "Tijdens de drie beursdagen openen drie chefs hun werkplek voor 20 mensen per sessie. Je kijkt niet alleen toe: je oefent met hen, leert hun technieken, en elke masterclass eindigt met een proeverij van wat jullie samen hebben bereid.",
    choisir: "Kies mijn masterclass",
    voirProgramme: "Bekijk het programma",
    dates: "12 · 13 · 14 maart 2027 · Parc Floral de Paris",
  },
  chiffres: [
    { valeur: "11", libelle: "masterclasses in 3 dagen" },
    { valeur: "20", libelle: "plaatsen per sessie, maximaal" },
    { valeur: "1u30", libelle: "per sessie" },
    { valeur: "100 %", libelle: "praktijk, proeverij inbegrepen" },
  ],
  liste: {
    titre: "De masterclasses",
    texte:
      "Specerijen en rubs, Napolitaanse pizza, Argentijns vlees: drie vakgebieden, drie chefs. Elk geeft één masterclass per dag, van vrijdag tot zondag. Kies je onderwerp en dan je tijdslot: de plaatsen gaan snel.",
  },
  carte: {
    reparsAvec: "Je gaat naar huis met",
    degustation: "Op de proeverij",
    deuxPoints: ": ",
    duree: "1u30",
    tousNiveaux: "alle niveaus",
    parPersonne: "per persoon",
    reserverPlace: "Mijn plaats reserveren",
    des: "vanaf",
    sessions: "Sessies",
  },
  jours: {
    vendredi: { nom: "Vrijdag", court: "vr", date: "12 maart · 9.30 – 19.00 uur" },
    samedi: { nom: "Zaterdag", court: "za", date: "13 maart · 9.30 – 19.00 uur" },
    dimanche: { nom: "Zondag", court: "zo", date: "14 maart · 9.30 – 18.00 uur" },
  },
  heures: { separateur: ".", duree: { vendredi: "1u30", samedi: "1u30", dimanche: "1u30" } },
  programme: {
    titre: "Het programma",
    complet: "Volgeboekt",
    aConfirmer: {
      titre: "Chef nog te bevestigen",
      texte: "Chef en onderwerp worden binnenkort bekendgemaakt · reserveren binnenkort mogelijk",
    },
  },
  module: { titre: "Jouw plaatsen", securise: "Veilig betalen", continuer: "Doorgaan" },
  bonASavoir: {
    titre: "Goed om te weten",
    cartes: [
      {
        titre: "Zelf aan de slag of les met proeverij",
        texte:
          "Bij Stéphane en Lorenzo laat de chef elke stap zien, daarna doe je het zelf op je werkplek met zijn tips. Bij Rafa is het een les met proeverij: hij grilt voor je ogen, legt alles uit en je proeft elk stuk. Materiaal en ingrediënten worden voorzien: je komt met lege handen, en de proeverij is altijd inbegrepen.",
      },
      {
        titre: "Reservering en toegangsticket",
        texte:
          "De masterclass reserveer je apart: hij zit niet bij het toegangsticket van de beurs. Er zijn maximaal 20 plaatsen per sessie.",
      },
      {
        titre: "Op de dag zelf",
        texte:
          "Kom 10 minuten voor het begin van je sessie naar de masterclassruimte. De sessie begint stipt: zo heb je tijd om je op je werkplek te installeren.",
      },
    ],
    billetterie: "Tickets",
  },
  masterclasses: {
    stephane: {
      badge: "Smoker · Grill · Plancha",
      presentation: "Pitmaster en trainer, sinds de eerste editie op de beurs",
      titre: "Specerijen & rubs: de geheimen van de pitmasters",
      court: "Specerijen & rubs: de geheimen van de pitmasters",
      accroche:
        "Eenzelfde kruidenmix kan een stuk vlees in de smoker naar een hoger niveau tillen en op een plancha in dertig seconden verbranden. Stéphane geeft je de regels om goed te kruiden, welke bereiding je ook kiest.",
      programme: [
        { titre: "Smoker", texte: "een rub die de rook vasthoudt en de bark opbouwt" },
        { titre: "Grill", texte: "dichtschroeien zonder te verkolen, en weten wanneer je kruidt" },
        { titre: "Plancha", texte: "de juiste maling, zodat je kruiden nooit verbranden" },
      ],
      reparsAvec: "je eigen rubregels en een geheugensteun per e-mail.",
      degustation: "eendenborst, bavette, varkensnek en runderribstuk, elk met zijn eigen rub.",
      format: "praktijk in duo's of trio's",
    },
    lorenzo: {
      badge: "Napolitaanse pizza",
      presentation: "Pizzaiolo, oprichter van Lafrenchpizza",
      titre: "De geheimen van de pizzaioli: de Napolitaanse pizza",
      court: "De geheimen van de pizzaioli: de Napolitaanse pizza",
      accroche:
        "Bij een Napolitaanse pizza draait bijna alles om het deeg. Lorenzo legt je elk ingrediënt en de fermentatie uit, daarna maak je een deeg dat je thuis kunt namaken.",
      programme: [
        { titre: "Ingrediënten", texte: "bloem type 00, water, zout, gist en de juiste verhoudingen" },
        { titre: "Fermentatie", texte: "de tijd en temperatuur die smaak en volume geven" },
        { titre: "Vormen en bakken", texte: "bollen draaien, uitrekken, beleggen, bakken in een pizzaoven" },
      ],
      reparsAvec: "de methode en verhoudingen om je deeg thuis na te maken.",
      degustation: "een echte Napolitaanse Margherita, vers uit de oven.",
      format: "eerst theorie, dan praktijk",
    },
    raphael: {
      badge: "Argentijns vlees",
      presentation: "Pitmaster, gevolgd door een van de grootste barbecuecommunity's van Frankrijk",
      titre: "Alles over Argentijnse asado (les met proeverij)",
      court: "Alles over Argentijnse asado (les met proeverij)",
      accroche:
        "Stukken die je hier zelden ziet, minimaal kruiden en geduldig garen. Rafa bereidt de asado voor je ogen, legt elke handeling uit en je proeft gaandeweg mee.",
      programme: [
        { titre: "De stukken", texte: "de stukken van de asado herkennen en leren kiezen" },
        { titre: "Vuur en garen", texte: "zout, houtskool en rusttijd, uitgelegd terwijl Rafa grilt" },
        { titre: "De proeverij", texte: "elk stuk vers aangesneden, met chimichurri" },
      ],
      reparsAvec: "de basis voor een geslaagde asado thuis.",
      format: "les met proeverij",
    },
  },
};

const PT: TextesMasterclasses = {
  meta: {
    titre: "Masterclasses · Barbecue Expo 2027",
    description:
      "Especiarias e rubs, pizza napolitana, carnes argentinas: onze masterclasses em três dias na Barbecue Expo, 20 lugares por sessão, degustação incluída.",
  },
  hero: {
    surtitre: "Masterclasses",
    titre: ["Cozinha com os chefs.", "Leva os segredos deles."],
    texte:
      "Durante os três dias do salão, três chefs abrem a sua bancada a 20 pessoas por sessão. Não ficas só a ver: praticas com eles, aprendes os seus gestos, e cada masterclass termina com a degustação do que prepararam juntos.",
    choisir: "Escolher a minha masterclass",
    voirProgramme: "Ver o programa",
    dates: "12 · 13 · 14 de março de 2027 · Parc Floral de Paris",
  },
  chiffres: [
    { valeur: "11", libelle: "masterclasses em 3 dias" },
    { valeur: "20", libelle: "lugares no máximo por sessão" },
    { valeur: "1h30", libelle: "por sessão" },
    { valeur: "100 %", libelle: "prática, degustação incluída" },
  ],
  liste: {
    titre: "As masterclasses",
    texte:
      "Especiarias e rubs, pizza napolitana, carnes argentinas: três especialidades, três chefs. Cada um dá uma masterclass por dia, de sexta a domingo. Escolhe o teu tema e depois o teu horário: os lugares esgotam depressa.",
  },
  carte: {
    reparsAvec: "Levas contigo",
    degustation: "Na degustação",
    deuxPoints: ": ",
    duree: "1h30",
    tousNiveaux: "todos os níveis",
    parPersonne: "por pessoa",
    reserverPlace: "Reservar o meu lugar",
    des: "desde",
    sessions: "Sessões",
  },
  jours: {
    vendredi: { nom: "Sexta-feira", court: "Sex.", date: "12 de março · 9h30 – 19h" },
    samedi: { nom: "Sábado", court: "Sáb.", date: "13 de março · 9h30 – 19h" },
    dimanche: { nom: "Domingo", court: "Dom.", date: "14 de março · 9h30 – 18h" },
  },
  heures: { separateur: "h", duree: { vendredi: "1h30", samedi: "1h30", dimanche: "1h30" } },
  programme: {
    titre: "O programa",
    complet: "Esgotado",
    aConfirmer: { titre: "Chef a confirmar", texte: "Chef e tema anunciados em breve · reservas brevemente" },
  },
  module: { titre: "Os teus lugares", securise: "Pagamento seguro", continuer: "Continuar" },
  bonASavoir: {
    titre: "Bom saber",
    cartes: [
      {
        titre: "Prática ou aula com degustação",
        texte:
          "Com o Stéphane e o Lorenzo, o chef mostra cada etapa e depois repetes na tua bancada com os conselhos dele. Com o Rafa, é uma aula com degustação: cozinha à tua frente, explica tudo e provas cada peça. Material e ingredientes fornecidos: vens de mãos livres, e a degustação está sempre incluída.",
      },
      {
        titre: "Reserva e bilhete de entrada",
        texte:
          "A masterclass reserva-se à parte: não está incluída no bilhete de entrada do salão. Os lugares estão limitados a 20 por sessão.",
      },
      {
        titre: "No dia",
        texte:
          "Chega ao espaço das masterclasses 10 minutos antes do início da tua sessão. Começa à hora certa: assim tens tempo para te instalares na tua bancada.",
      },
    ],
    billetterie: "Bilheteira",
  },
  masterclasses: {
    stephane: {
      badge: "Defumador · Grelha · Plancha",
      presentation: "Pitmaster e formador, no salão desde a primeira edição",
      titre: "Especiarias e rubs: os segredos dos pitmasters",
      court: "Especiarias e rubs: os segredos dos pitmasters",
      accroche:
        "A mesma mistura de especiarias pode realçar uma peça no defumador e queimar em trinta segundos numa plancha. O Stéphane dá-te as regras para temperar bem, seja qual for a cozedura.",
      programme: [
        { titre: "Defumador", texte: "um rub que fixa o fumo e cria a bark" },
        { titre: "Grelha", texte: "selar sem carbonizar, e saber quando temperar" },
        { titre: "Plancha", texte: "a moagem certa para nunca queimar as tuas especiarias" },
      ],
      reparsAvec: "as tuas próprias regras de rub e um resumo enviado por e-mail.",
      degustation: "peito de pato, bavette, cachaço e acém, cada um com o seu rub.",
      format: "prática em pares ou trios",
    },
    lorenzo: {
      badge: "Pizza napolitana",
      presentation: "Pizzaiolo, criador da Lafrenchpizza",
      titre: "Os segredos dos pizzaiolos: a pizza napolitana",
      court: "Os segredos dos pizzaiolos: a pizza napolitana",
      accroche:
        "Uma pizza napolitana depende quase toda da massa. O Lorenzo explica-te cada ingrediente e a fermentação, e depois fazes uma massa que vais saber repetir em casa.",
      programme: [
        { titre: "Ingredientes", texte: "farinha 00, água, sal, fermento e as doses certas" },
        { titre: "Fermentação", texte: "o tempo e a temperatura que dão sabor e volume" },
        { titre: "Moldagem e cozedura", texte: "bolear, esticar, rechear, levar ao forno de pizza" },
      ],
      reparsAvec: "o método e as doses para repetires a massa em casa.",
      degustation: "uma verdadeira Margherita napolitana, acabada de sair do forno.",
      format: "teoria e depois prática",
    },
    raphael: {
      badge: "Carnes argentinas",
      presentation: "Pitmaster, seguido por uma das maiores comunidades de barbecue de França",
      titre: "Tudo sobre o asado argentino (aula com degustação)",
      court: "Tudo sobre o asado argentino (aula com degustação)",
      accroche:
        "Cortes pouco vistos por cá, um tempero minimalista e uma cozedura paciente. O Rafa cozinha o asado à tua frente, explica cada gesto e vais provando ao longo da aula.",
      programme: [
        { titre: "Os cortes", texte: "reconhecer os cortes do asado e saber escolhê-los" },
        { titre: "O fogo e a cozedura", texte: "o sal, as brasas e o repouso, explicados enquanto o Rafa cozinha" },
        { titre: "A degustação", texte: "cada peça fatiada na hora, com o seu chimichurri" },
      ],
      reparsAvec: "as bases para fazer um bom asado em casa.",
      format: "aula com degustação",
    },
  },
};

const IT: TextesMasterclasses = {
  meta: {
    titre: "Masterclass · Barbecue Expo 2027",
    description:
      "Spezie e rub, pizza napoletana, carni argentine: undici masterclass in tre giorni al Barbecue Expo, 20 posti per sessione, degustazione inclusa.",
  },
  hero: {
    surtitre: "Masterclass",
    titre: ["Cucina con gli chef.", "Porta a casa i loro segreti."],
    texte:
      "Nei tre giorni del salone, tre chef aprono la loro postazione a 20 persone per sessione. Non stai solo a guardare: fai pratica con loro, impari i loro gesti, e ogni masterclass si chiude con la degustazione di ciò che avete preparato insieme.",
    choisir: "Scegli la mia masterclass",
    voirProgramme: "Vedi il programma",
    dates: "12 · 13 · 14 marzo 2027 · Parc Floral de Paris",
  },
  chiffres: [
    { valeur: "11", libelle: "masterclass in 3 giorni" },
    { valeur: "20", libelle: "posti al massimo per sessione" },
    { valeur: "1h30", libelle: "per sessione" },
    { valeur: "100 %", libelle: "pratica, degustazione inclusa" },
  ],
  liste: {
    titre: "Le masterclass",
    texte:
      "Spezie e rub, pizza napoletana, carni argentine: tre specialità, tre chef. Ognuno tiene una masterclass al giorno, da venerdì a domenica. Scegli il tuo tema, poi il tuo orario: i posti vanno a ruba.",
  },
  carte: {
    reparsAvec: "Porti a casa",
    degustation: "In degustazione",
    deuxPoints: ": ",
    duree: "1h30",
    tousNiveaux: "tutti i livelli",
    parPersonne: "a persona",
    reserverPlace: "Prenota il mio posto",
    des: "da",
    sessions: "Sessioni",
  },
  jours: {
    vendredi: { nom: "Venerdì", court: "Ven.", date: "12 marzo · 9:30 – 19:00" },
    samedi: { nom: "Sabato", court: "Sab.", date: "13 marzo · 9:30 – 19:00" },
    dimanche: { nom: "Domenica", court: "Dom.", date: "14 marzo · 9:30 – 18:00" },
  },
  heures: { separateur: ":", duree: { vendredi: "1h30", samedi: "1h30", dimanche: "1h30" } },
  programme: {
    titre: "Il programma",
    complet: "Esaurito",
    aConfirmer: { titre: "Chef da confermare", texte: "Chef e tema annunciati a breve · prenotazioni in arrivo" },
  },
  module: { titre: "I tuoi posti", securise: "Pagamento sicuro", continuer: "Continua" },
  bonASavoir: {
    titre: "Buono a sapersi",
    cartes: [
      {
        titre: "Pratica o corso con degustazione",
        texte:
          "Con Stéphane e Lorenzo, lo chef mostra ogni passaggio, poi lo rifai alla tua postazione con i suoi consigli. Con Rafa è un corso con degustazione: cucina davanti a te, ti spiega tutto e assaggi ogni taglio. Attrezzatura e ingredienti sono forniti: vieni a mani libere, e la degustazione è sempre compresa.",
      },
      {
        titre: "Prenotazione e biglietto d'ingresso",
        texte:
          "La masterclass si prenota a parte: non è compresa nel biglietto d'ingresso del salone. I posti sono limitati a 20 per sessione.",
      },
      {
        titre: "Il giorno stesso",
        texte:
          "Presentati all'area masterclass 10 minuti prima dell'inizio della tua sessione. Si parte puntuali: così hai il tempo di sistemarti alla tua postazione.",
      },
    ],
    billetterie: "Biglietteria",
  },
  masterclasses: {
    stephane: {
      badge: "Affumicatore · Griglia · Plancha",
      presentation: "Pitmaster e formatore, al salone dalla prima edizione",
      titre: "Spezie e rub: i segreti dei pitmaster",
      court: "Spezie e rub: i segreti dei pitmaster",
      accroche:
        "Lo stesso mix di spezie può esaltare un taglio nell'affumicatore e bruciare in trenta secondi su una plancha. Stéphane ti dà le regole per condire nel modo giusto, qualunque sia la cottura.",
      programme: [
        { titre: "Affumicatore", texte: "un rub che fissa il fumo e crea la bark" },
        { titre: "Griglia", texte: "rosolare senza carbonizzare, e sapere quando condire" },
        { titre: "Plancha", texte: "la macinatura giusta per non bruciare mai le spezie" },
      ],
      reparsAvec: "le tue regole per i rub e un promemoria inviato via e-mail.",
      degustation: "petto d'anatra, bavetta, coppa di maiale e reale di manzo, ognuno con il suo rub.",
      format: "pratica in coppia o in tre",
    },
    lorenzo: {
      badge: "Pizza napoletana",
      presentation: "Pizzaiolo, fondatore di Lafrenchpizza",
      titre: "I segreti dei pizzaioli: la pizza napoletana",
      court: "I segreti dei pizzaioli: la pizza napoletana",
      accroche:
        "Una pizza napoletana si gioca quasi tutta sull'impasto. Lorenzo ti spiega ogni ingrediente e la fermentazione, poi prepari un impasto che saprai rifare a casa.",
      programme: [
        { titre: "Ingredienti", texte: "farina 00, acqua, sale, lievito e le giuste dosi" },
        { titre: "Fermentazione", texte: "i tempi e le temperature che danno gusto e volume" },
        { titre: "Formatura e cottura", texte: "staglio, stesura, farcitura, cottura nel forno a pizza" },
      ],
      reparsAvec: "il metodo e le dosi per rifare l'impasto a casa.",
      degustation: "una vera Margherita napoletana, appena sfornata.",
      format: "teoria e poi pratica",
    },
    raphael: {
      badge: "Carni argentine",
      presentation: "Pitmaster, seguito da una delle più grandi community di barbecue in Francia",
      titre: "Tutto sull'asado argentino (corso con degustazione)",
      court: "Tutto sull'asado argentino (corso con degustazione)",
      accroche:
        "Tagli che da noi si vedono poco, un condimento essenziale e una cottura paziente. Rafa cucina l'asado davanti a te, ti spiega ogni gesto e assaggi man mano durante il corso.",
      programme: [
        { titre: "I tagli", texte: "riconoscere i tagli dell'asado e saperli scegliere" },
        { titre: "Fuoco e cottura", texte: "sale, brace e riposo, spiegati mentre Rafa cucina" },
        { titre: "La degustazione", texte: "ogni taglio affettato al momento, con il suo chimichurri" },
      ],
      reparsAvec: "le basi per un asado riuscito a casa.",
      format: "corso con degustazione",
    },
  },
};

const TEXTES: Record<string, TextesMasterclasses> = { fr: FR, en: EN, es: ES, de: DE, nl: NL, pt: PT, it: IT };

export function contenu(locale: string): TextesMasterclasses {
  return TEXTES[locale] ?? EN;
}

/* ------------------------------------------------------------------ */
/*  Page masquée : « Les masterclasses arrivent bientôt »             */
/* ------------------------------------------------------------------ */

/**
 * `false` : la page n'affiche que le message « arrivent bientôt » (ni
 * sessions, ni programme, ni module de vente). Masquée le 2026-12-07, rouverte
 * le 2026-12-10 à la demande de l'utilisateur.
 */
export const MASTERCLASSES_VISIBLES = true;

export type TextesBientot = { titre: [string, string]; texte: string; bouton: string };

const BIENTOT: Record<string, TextesBientot> = {
  fr: {
    titre: ["Les masterclasses", "arrivent bientôt."],
    texte:
      "Le programme et la réservation des masterclasses seront en ligne très prochainement. En attendant, ton billet pour le salon est déjà disponible.",
    bouton: "Prendre mon billet",
  },
  en: {
    titre: ["Masterclasses", "coming soon."],
    texte:
      "The masterclass schedule and booking will be online very soon. In the meantime, your ticket for the show is already available.",
    bouton: "Get my ticket",
  },
  es: {
    titre: ["Las masterclasses", "llegan pronto."],
    texte:
      "El programa y la reserva de las masterclasses estarán en línea muy pronto. Mientras tanto, tu entrada para el salón ya está disponible.",
    bouton: "Comprar mi entrada",
  },
  de: {
    titre: ["Die Masterclasses", "kommen bald."],
    texte:
      "Programm und Buchung der Masterclasses sind in Kürze online. Bis dahin ist dein Ticket für die Messe schon erhältlich.",
    bouton: "Mein Ticket holen",
  },
  nl: {
    titre: ["De masterclasses", "komen eraan."],
    texte:
      "Het programma en de reservering van de masterclasses staan binnenkort online. Je ticket voor de beurs is nu al beschikbaar.",
    bouton: "Mijn ticket kopen",
  },
  pt: {
    titre: ["As masterclasses", "chegam em breve."],
    texte:
      "O programa e a reserva das masterclasses estarão online muito em breve. Entretanto, o teu bilhete para o salão já está disponível.",
    bouton: "Comprar o meu bilhete",
  },
  it: {
    titre: ["Le masterclass", "arrivano presto."],
    texte:
      "Il programma e la prenotazione delle masterclass saranno online molto presto. Nel frattempo, il tuo biglietto per il salone è già disponibile.",
    bouton: "Prendi il mio biglietto",
  },
};

export function bientot(locale: string): TextesBientot {
  return BIENTOT[locale] ?? BIENTOT.en;
}
