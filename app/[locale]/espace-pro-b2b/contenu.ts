import { ORIGINE_BUNNY_HUNTER } from "@/lib/module-billetterie";

/**
 * Espace Pro & B2B (/espace-pro-b2b) : la page d'aiguillage entre les deux
 * espaces Bunny Hunter, exposant (connexion /shop/auth) et visiteur B2B
 * (/rdv : annuaire des exposants, rendez-vous d'affaires, messagerie), avec
 * pour chacun le lien « pas encore… » (devenir exposant, billets pro).
 */

/** Connexion à l'espace exposant (lien magique envoyé à l'e-mail du compte exposant). */
export const CONNEXION_EXPOSANT = `${ORIGINE_BUNNY_HUNTER}/shop/auth`;

/** Espace des visiteurs pro, en français ou en anglais (les deux langues de Bunny Hunter). */
export function connexionVisiteur(locale: string) {
  return `${ORIGINE_BUNNY_HUNTER}/rdv${locale === "fr" ? "" : "?lang=en"}`;
}

type Espace = {
  surtitre: string;
  titre: string;
  texte: string;
  aide: string;
  bouton: string;
  pasEncore: string;
  lien: string;
};

export type TextesEspacePro = {
  meta: { titre: string; description: string };
  titre: string;
  sousTitre: string;
  exposant: Espace;
  visiteur: Espace;
};

const FR: TextesEspacePro = {
  meta: {
    titre: "Espace Pro & B2B",
    description:
      "Exposants et visiteurs professionnels de Barbecue Expo 2027 : accédez à votre espace pour préparer le salon et vos rendez-vous d'affaires.",
  },
  titre: "Espace Pro & B2B",
  sousTitre: "Choisissez votre espace",
  exposant: {
    surtitre: "Espace exposant",
    titre: "Je suis exposant",
    texte: "Retrouvez votre commande, vos options de stand et votre fiche exposant pour préparer le salon.",
    aide: "Connexion avec l'e-mail de votre compte exposant.",
    bouton: "Accéder à mon espace",
    pasEncore: "Vous n'êtes pas encore exposant ?",
    lien: "Devenir exposant",
  },
  visiteur: {
    surtitre: "Espace visiteurs B2B",
    titre: "Je suis visiteur B2B",
    texte:
      "Consultez l'annuaire des exposants, demandez vos rendez-vous d'affaires et gérez votre agenda et vos messages, avant et pendant le salon.",
    aide: "Connexion avec l'e-mail de votre billet professionnel.",
    bouton: "Accéder à mon espace",
    pasEncore: "Vous n'êtes pas encore visiteur ?",
    lien: "Prenez vos billets pro",
  },
};

const EN: TextesEspacePro = {
  meta: {
    titre: "Pro & B2B Area",
    description:
      "Barbecue Expo 2027 exhibitors and trade visitors: open your space to prepare for the show and your business meetings.",
  },
  titre: "Pro & B2B area",
  sousTitre: "Choose your space",
  exposant: {
    surtitre: "Exhibitor space",
    titre: "I'm an exhibitor",
    texte: "Find your order, your stand options and your exhibitor profile to prepare for the show.",
    aide: "Sign in with the email of your exhibitor account.",
    bouton: "Go to my space",
    pasEncore: "Not an exhibitor yet?",
    lien: "Become an exhibitor",
  },
  visiteur: {
    surtitre: "B2B visitor space",
    titre: "I'm a B2B visitor",
    texte:
      "Browse the exhibitor directory, request business meetings and manage your schedule and messages, before and during the show.",
    aide: "Sign in with the email used for your trade ticket.",
    bouton: "Go to my space",
    pasEncore: "Not a visitor yet?",
    lien: "Get your trade tickets",
  },
};

const ES: TextesEspacePro = {
  meta: {
    titre: "Área Pro & B2B",
    description:
      "Expositores y visitantes profesionales de Barbecue Expo 2027: acceda a su espacio para preparar el salón y sus citas de negocios.",
  },
  titre: "Área Pro & B2B",
  sousTitre: "Elija su espacio",
  exposant: {
    surtitre: "Espacio expositor",
    titre: "Soy expositor",
    texte: "Encuentre su pedido, las opciones de su stand y su ficha de expositor para preparar el salón.",
    aide: "Inicie sesión con el email de su cuenta de expositor.",
    bouton: "Acceder a mi espacio",
    pasEncore: "¿Todavía no es expositor?",
    lien: "Ser expositor",
  },
  visiteur: {
    surtitre: "Espacio visitantes B2B",
    titre: "Soy visitante B2B",
    texte:
      "Consulte el directorio de expositores, solicite sus citas de negocios y gestione su agenda y sus mensajes, antes y durante el salón.",
    aide: "Inicie sesión con el email de su entrada profesional.",
    bouton: "Acceder a mi espacio",
    pasEncore: "¿Todavía no es visitante?",
    lien: "Compre sus entradas pro",
  },
};

const DE: TextesEspacePro = {
  meta: {
    titre: "Pro- & B2B-Bereich",
    description:
      "Aussteller und Fachbesucher der Barbecue Expo 2027: Öffnen Sie Ihren Bereich, um die Messe und Ihre Geschäftstermine vorzubereiten.",
  },
  titre: "Pro & B2B-Bereich",
  sousTitre: "Wählen Sie Ihren Bereich",
  exposant: {
    surtitre: "Ausstellerbereich",
    titre: "Ich bin Aussteller",
    texte: "Ihre Bestellung, Ihre Standoptionen und Ihr Ausstellerprofil, um die Messe vorzubereiten.",
    aide: "Anmeldung mit der E-Mail-Adresse Ihres Ausstellerkontos.",
    bouton: "Zu meinem Bereich",
    pasEncore: "Noch kein Aussteller?",
    lien: "Aussteller werden",
  },
  visiteur: {
    surtitre: "Bereich für B2B-Besucher",
    titre: "Ich bin B2B-Besucher",
    texte:
      "Durchsuchen Sie das Ausstellerverzeichnis, fragen Sie Geschäftstermine an und verwalten Sie Kalender und Nachrichten, vor und während der Messe.",
    aide: "Anmeldung mit der E-Mail-Adresse Ihres Fachbesuchertickets.",
    bouton: "Zu meinem Bereich",
    pasEncore: "Noch kein Besucher?",
    lien: "Fachbesuchertickets kaufen",
  },
};

const NL: TextesEspacePro = {
  meta: {
    titre: "Pro- & B2B-ruimte",
    description:
      "Exposanten en vakbezoekers van Barbecue Expo 2027: open uw ruimte om de beurs en uw zakelijke afspraken voor te bereiden.",
  },
  titre: "Pro & B2B-ruimte",
  sousTitre: "Kies uw ruimte",
  exposant: {
    surtitre: "Exposantenruimte",
    titre: "Ik ben exposant",
    texte: "Uw bestelling, uw standopties en uw exposantenprofiel om de beurs voor te bereiden.",
    aide: "Log in met het e-mailadres van uw exposantenaccount.",
    bouton: "Naar mijn ruimte",
    pasEncore: "Nog geen exposant?",
    lien: "Exposant worden",
  },
  visiteur: {
    surtitre: "Ruimte voor B2B-bezoekers",
    titre: "Ik ben B2B-bezoeker",
    texte:
      "Bekijk de exposantengids, vraag zakelijke afspraken aan en beheer uw agenda en berichten, vóór en tijdens de beurs.",
    aide: "Log in met het e-mailadres van uw vakbezoekersticket.",
    bouton: "Naar mijn ruimte",
    pasEncore: "Nog geen bezoeker?",
    lien: "Koop uw vakbezoekerstickets",
  },
};

const PT: TextesEspacePro = {
  meta: {
    titre: "Área Pro & B2B",
    description:
      "Expositores e visitantes profissionais da Barbecue Expo 2027: aceda ao seu espaço para preparar o salão e as suas reuniões de negócios.",
  },
  titre: "Área Pro & B2B",
  sousTitre: "Escolha o seu espaço",
  exposant: {
    surtitre: "Espaço expositor",
    titre: "Sou expositor",
    texte: "A sua encomenda, as opções do seu stand e a sua ficha de expositor para preparar o salão.",
    aide: "Inicie sessão com o email da sua conta de expositor.",
    bouton: "Aceder ao meu espaço",
    pasEncore: "Ainda não é expositor?",
    lien: "Ser expositor",
  },
  visiteur: {
    surtitre: "Espaço visitantes B2B",
    titre: "Sou visitante B2B",
    texte:
      "Consulte o diretório de expositores, peça reuniões de negócios e gira a sua agenda e as suas mensagens, antes e durante o salão.",
    aide: "Inicie sessão com o email do seu bilhete profissional.",
    bouton: "Aceder ao meu espaço",
    pasEncore: "Ainda não é visitante?",
    lien: "Compre os seus bilhetes pro",
  },
};

const IT: TextesEspacePro = {
  meta: {
    titre: "Area Pro & B2B",
    description:
      "Espositori e visitatori professionali di Barbecue Expo 2027: accedi al tuo spazio per preparare il salone e i tuoi incontri d'affari.",
  },
  titre: "Area Pro & B2B",
  sousTitre: "Scegli il tuo spazio",
  exposant: {
    surtitre: "Area espositori",
    titre: "Sono un espositore",
    texte: "Il tuo ordine, le opzioni del tuo stand e la tua scheda espositore per preparare il salone.",
    aide: "Accedi con l'email del tuo account espositore.",
    bouton: "Accedi al mio spazio",
    pasEncore: "Non sei ancora espositore?",
    lien: "Diventa espositore",
  },
  visiteur: {
    surtitre: "Area visitatori B2B",
    titre: "Sono un visitatore B2B",
    texte:
      "Consulta l'elenco degli espositori, richiedi incontri d'affari e gestisci agenda e messaggi, prima e durante il salone.",
    aide: "Accedi con l'email del tuo biglietto professionale.",
    bouton: "Accedi al mio spazio",
    pasEncore: "Non sei ancora visitatore?",
    lien: "Prendi i tuoi biglietti pro",
  },
};

const TEXTES: Record<string, TextesEspacePro> = { fr: FR, en: EN, es: ES, de: DE, nl: NL, pt: PT, it: IT };

export function contenu(locale: string): TextesEspacePro {
  return TEXTES[locale] ?? EN;
}
