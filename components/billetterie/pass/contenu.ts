import type { IdPalier, IdPass, IdTarif } from "@/lib/billets";

/**
 * Les textes des pass et du module de vente de /billetterie, par langue (la
 * présentation du salon est dans salon.ts). Le français fait foi ; une langue
 * absente reprend le français (voir `contenu(locale)`).
 */

export type TextesPass = {
  /** nom affiché dans le module de vente */
  nom: string;
  /** pour qui, en une ligne */
  pourQui: string;
  /** les billets du pass, listés dans le module tant que la vente n'est pas ouverte (noms de Bunny Hunter) */
  liste: string[];
  /** accroche, pour la description du lien direct /billetterie/<pass> */
  accroche: string;
};

export type Textes = {
  pass: Record<IdPass, TextesPass>;
  tarifs: Record<IdTarif, { nom: string; detail: string }>;
  paliers: Record<IdPalier, string>;
  ui: {
    jusquau: (date: string) => string;
    des: string;
    gratuit: string;
    bientot: string;
    prendre: string;
    module: string;
    apercu: string;
    apercuNote: string;
    total: string;
    continuer: string;
    ouvertureProchaine: string;
    foodAlerte: string;
    questions: string;
    proQuestion: string;
    proLien: string;
    prixFinal: string;
    ajouter: string;
    retirer: string;
    /** bandeau du module de vente (Bunny Hunter, paiement Stripe) */
    securise: string;
  };
};

const FR: Textes = {
  pass: {
    individuel: {
      nom: "Pass Individuel",
      pourQui: "Seul, à deux, entre amis : un billet par personne.",
      liste: ["Pass 1 jour", "Pass 2 jours", "Pass 3 jours", "Pass 1 jour 12-17 ans", "Moins de 12 ans"],
      accroche: "Trois jours au cœur du feu, au Parc Floral de Paris.",
    },
    groupes: {
      nom: "Pass Groupes",
      pourQui: "Familles, groupes et CSE : un tarif pensé pour venir nombreux.",
      liste: ["Pass Famille 2 adultes + 2 jeunes", "Groupe & CSE dès 20 places", "Moins de 12 ans"],
      accroche: "Le barbecue, ça se partage. Le salon aussi.",
    },
    food: {
      nom: "Pass + Food",
      pourQui: "L'entrée et la street food du salon, réunies dans un seul pass.",
      liste: ["Formule en préparation"],
      accroche: "Venez le ventre vide.",
    },
  },
  tarifs: {
    jour: { nom: "Pass 1 jour", detail: "Une journée au choix : vendredi 12, samedi 13 ou dimanche 14 mars." },
    deuxJours: { nom: "Pass 2 jours", detail: "Deux jours au choix parmi vendredi 12, samedi 13 et dimanche 14 mars." },
    troisJours: { nom: "Pass 3 jours", detail: "Accès vendredi 12, samedi 13 et dimanche 14 mars." },
    jeune: { nom: "Pass 1 jour 12-17 ans", detail: "Une journée au choix : vendredi 12, samedi 13 ou dimanche 14 mars. Prix unique." },
    moins12: { nom: "Enfant moins de 12 ans", detail: "Gratuit, avec un adulte payant (4 enfants maximum par adulte). Billet à prendre à l'entrée du salon." },
    famille: { nom: "Pass Famille — 2 adultes + 2 jeunes (12-17 ans)", detail: "Une journée au choix : vendredi 12, samedi 13 ou dimanche 14 mars. En vente jusqu'à J-7, jamais sur place." },
    groupe: { nom: "Groupe & CSE", detail: "CSE, associations, entreprises, clubs : dès 20 billets, une journée au choix, vendredi 12, samedi 13 ou dimanche 14 mars. Nom et prénom de chaque participant." },
  },
  paliers: { earlyBird: "Early bird", normal: "Tarif normal" },
  ui: {
    jusquau: (date) => `jusqu'au ${date}`,
    des: "dès",
    gratuit: "Gratuit",
    bientot: "Bientôt",
    prendre: "Prendre mes billets",
    module: "Vos billets",
    apercu: "Aperçu",
    apercuNote: "Aperçu interne : le module de vente prendra cette place.",
    total: "Total",
    continuer: "Continuer",
    ouvertureProchaine: "Ouverture prochaine",
    foodAlerte: "Soyez prévenu en premier",
    questions: "Bon à savoir",
    proQuestion: "Exposant, acheteur, presse ?",
    proLien: "Billetterie pro",
    prixFinal: "Tarif normal",
    ajouter: "Ajouter un billet",
    retirer: "Retirer un billet",
    securise: "Paiement sécurisé",
  },
};

const EN: Textes = {
  pass: {
    individuel: {
      nom: "Individual Pass",
      pourQui: "Solo, as a couple or with friends: one ticket per person.",
      liste: ["1-day pass", "2-day pass", "3-day pass", "1-day pass, ages 12-17", "Under 12"],
      accroche: "Three days by the fire, at the Parc Floral de Paris.",
    },
    groupes: {
      nom: "Group Pass",
      pourQui: "Families, groups and companies: pricing made for coming together.",
      liste: ["Family Pass 2 adults + 2 youths", "Group & Corporate from 20 tickets", "Under 12"],
      accroche: "Barbecue is made for sharing. So is the show.",
    },
    food: {
      nom: "Pass + Food",
      pourQui: "Entry and the show's street food, together in one pass.",
      liste: ["In the works"],
      accroche: "Come hungry.",
    },
  },
  tarifs: {
    jour: { nom: "1-day pass", detail: "One day of your choice: Friday 12, Saturday 13 or Sunday 14 March." },
    deuxJours: { nom: "2-day pass", detail: "Two days of your choice from Friday 12, Saturday 13 and Sunday 14 March." },
    troisJours: { nom: "3-day pass", detail: "Entry on Friday 12, Saturday 13 and Sunday 14 March." },
    jeune: { nom: "1-day pass, ages 12-17", detail: "One day of your choice: Friday 12, Saturday 13 or Sunday 14 March. Single price." },
    moins12: { nom: "Child under 12", detail: "Free with a paying adult (up to 4 children per adult). Ticket collected at the entrance." },
    famille: { nom: "Family pass — 2 adults + 2 youths (12-17)", detail: "One day of your choice: Friday 12, Saturday 13 or Sunday 14 March. On sale until 7 days before, never at the door." },
    groupe: { nom: "Groups & works councils", detail: "Companies, associations, works councils, clubs: from 20 tickets, one day of your choice, Friday 12, Saturday 13 or Sunday 14 March. First and last name of each participant." },
  },
  paliers: { earlyBird: "Early bird", normal: "Standard price" },
  ui: {
    jusquau: (date) => `until ${date}`,
    des: "from",
    gratuit: "Free",
    bientot: "Coming soon",
    prendre: "Get my tickets",
    module: "Your tickets",
    apercu: "Preview",
    apercuNote: "Internal preview: the ticketing module will go here.",
    total: "Total",
    continuer: "Continue",
    ouvertureProchaine: "On sale soon",
    foodAlerte: "Be the first to know",
    questions: "Good to know",
    proQuestion: "Exhibitor, buyer, press?",
    proLien: "Pro tickets",
    prixFinal: "Standard price",
    ajouter: "Add a ticket",
    retirer: "Remove a ticket",
    securise: "Secure payment",
  },
};

const ES: Textes = {
  pass: {
    individuel: {
      nom: "Pase Individual",
      pourQui: "Solo, en pareja o con amigos: una entrada por persona.",
      liste: ["Pase 1 día", "Pase 2 días", "Pase 3 días", "Pase 1 día 12-17 años", "Menores de 12 años"],
      accroche: "Tres días junto al fuego, en el Parc Floral de París.",
    },
    groupes: {
      nom: "Pase Grupos",
      pourQui: "Familias, grupos y empresas: una tarifa pensada para venir en grupo.",
      liste: ["Pase Familia 2 adultos + 2 jóvenes", "Grupo y empresa desde 20 entradas", "Menores de 12 años"],
      accroche: "La barbacoa se comparte. La feria también.",
    },
    food: {
      nom: "Pase + Food",
      pourQui: "La entrada y la street food de la feria, reunidas en un solo pase.",
      liste: ["Fórmula en preparación"],
      accroche: "Venga con hambre.",
    },
  },
  tarifs: {
    jour: { nom: "Pase 1 día", detail: "Un día a elegir: viernes 12, sábado 13 o domingo 14 de marzo." },
    deuxJours: { nom: "Pase 2 días", detail: "Dos días a elegir entre el viernes 12, el sábado 13 y el domingo 14 de marzo." },
    troisJours: { nom: "Pase 3 días", detail: "Acceso el viernes 12, el sábado 13 y el domingo 14 de marzo." },
    jeune: { nom: "Pase 1 día 12-17 años", detail: "Un día a elegir: viernes 12, sábado 13 o domingo 14 de marzo. Precio único." },
    moins12: { nom: "Menores de 12 años", detail: "Gratis con un adulto que pague entrada (máximo 4 niños por adulto). Entrada a recoger en la entrada del salón." },
    famille: { nom: "Pase Familia — 2 adultos + 2 jóvenes (12-17 años)", detail: "Un día a elegir: viernes 12, sábado 13 o domingo 14 de marzo. A la venta hasta 7 días antes, nunca en taquilla." },
    groupe: { nom: "Grupo y empresa", detail: "Empresas, asociaciones, comités de empresa, clubes: desde 20 entradas, un día a elegir, viernes 12, sábado 13 o domingo 14 de marzo. Nombre y apellido de cada participante." },
  },
  paliers: { earlyBird: "Early bird", normal: "Tarifa normal" },
  ui: {
    jusquau: (date) => `hasta el ${date}`,
    des: "desde",
    gratuit: "Gratis",
    bientot: "Próximamente",
    prendre: "Comprar mis entradas",
    module: "Sus entradas",
    apercu: "Vista previa",
    apercuNote: "Vista previa interna: aquí irá el módulo de venta.",
    total: "Total",
    continuer: "Continuar",
    ouvertureProchaine: "Próxima apertura",
    foodAlerte: "Sea el primero en saberlo",
    questions: "Conviene saber",
    proQuestion: "¿Expositor, comprador, prensa?",
    proLien: "Entradas Pro",
    prixFinal: "Tarifa normal",
    ajouter: "Añadir una entrada",
    retirer: "Quitar una entrada",
    securise: "Pago seguro",
  },
};

const DE: Textes = {
  pass: {
    individuel: {
      nom: "Einzelpass",
      pourQui: "Allein, zu zweit oder mit Freunden: ein Ticket pro Person.",
      liste: ["1-Tages-Pass", "2-Tages-Pass", "3-Tages-Pass", "1-Tages-Pass 12–17 Jahre", "Unter 12 Jahren"],
      accroche: "Drei Tage mitten im Feuer, im Parc Floral de Paris.",
    },
    groupes: {
      nom: "Gruppenpass",
      pourQui: "Familien, Gruppen und Firmen: ein Tarif für alle, die gemeinsam kommen.",
      liste: ["Familienpass 2 Erwachsene + 2 Jugendliche", "Gruppen & Firmen ab 20 Tickets", "Unter 12 Jahren"],
      accroche: "Grillen verbindet. Die Messe auch.",
    },
    food: {
      nom: "Pass + Food",
      pourQui: "Eintritt und Street Food der Messe in einem einzigen Pass.",
      liste: ["Angebot in Vorbereitung"],
      accroche: "Kommen Sie hungrig.",
    },
  },
  tarifs: {
    jour: { nom: "1-Tages-Pass", detail: "Ein Tag nach Wahl: Freitag, 12., Samstag, 13., oder Sonntag, 14. März." },
    deuxJours: { nom: "2-Tages-Pass", detail: "Zwei Tage nach Wahl aus Freitag, 12., Samstag, 13., und Sonntag, 14. März." },
    troisJours: { nom: "3-Tages-Pass", detail: "Eintritt am Freitag, 12., Samstag, 13., und Sonntag, 14. März." },
    jeune: { nom: "1-Tages-Pass 12–17 Jahre", detail: "Ein Tag nach Wahl: Freitag, 12., Samstag, 13., oder Sonntag, 14. März. Einheitspreis." },
    moins12: { nom: "Kinder unter 12 Jahren", detail: "Kostenlos in Begleitung eines zahlenden Erwachsenen (maximal 4 Kinder pro Erwachsenem). Ticket am Eingang der Messe." },
    famille: { nom: "Familienpass — 2 Erwachsene + 2 Jugendliche (12–17 Jahre)", detail: "Ein Tag nach Wahl: Freitag, 12., Samstag, 13., oder Sonntag, 14. März. Erhältlich bis 7 Tage vorher, nie vor Ort." },
    groupe: { nom: "Gruppen & Firmen", detail: "Firmen, Vereine, Betriebsräte, Clubs: ab 20 Tickets, ein Tag nach Wahl, Freitag, 12., Samstag, 13., oder Sonntag, 14. März. Vor- und Nachname jedes Teilnehmers." },
  },
  paliers: { earlyBird: "Early Bird", normal: "Normalpreis" },
  ui: {
    jusquau: (date) => `bis ${date}`,
    des: "ab",
    gratuit: "Kostenlos",
    bientot: "Demnächst",
    prendre: "Tickets sichern",
    module: "Ihre Tickets",
    apercu: "Vorschau",
    apercuNote: "Interne Vorschau: Hier erscheint das Verkaufsmodul.",
    total: "Gesamt",
    continuer: "Weiter",
    ouvertureProchaine: "Bald im Verkauf",
    foodAlerte: "Zuerst informiert werden",
    questions: "Gut zu wissen",
    proQuestion: "Aussteller, Einkäufer, Presse?",
    proLien: "Pro-Tickets",
    prixFinal: "Normalpreis",
    ajouter: "Ticket hinzufügen",
    retirer: "Ticket entfernen",
    securise: "Sichere Zahlung",
  },
};

const NL: Textes = {
  pass: {
    individuel: {
      nom: "Individuele Pass",
      pourQui: "Alleen, met z'n tweeën of met vrienden: één ticket per persoon.",
      liste: ["1-dagpas", "2-dagenpas", "3-dagenpas", "1-dagpas 12-17 jaar", "Onder 12 jaar"],
      accroche: "Drie dagen in het hart van het vuur, in het Parc Floral de Paris.",
    },
    groupes: {
      nom: "Groepspass",
      pourQui: "Gezinnen, groepen en bedrijven: een tarief om met velen te komen.",
      liste: ["Gezinspass 2 volwassenen + 2 jongeren", "Groep & bedrijf vanaf 20 plaatsen", "Onder 12 jaar"],
      accroche: "Barbecue is om te delen. De beurs ook.",
    },
    food: {
      nom: "Pass + Food",
      pourQui: "Toegang en de street food van de beurs, samen in één pass.",
      liste: ["Formule in voorbereiding"],
      accroche: "Kom met een lege maag.",
    },
  },
  tarifs: {
    jour: { nom: "1-dagpas", detail: "Eén dag naar keuze: vrijdag 12, zaterdag 13 of zondag 14 maart." },
    deuxJours: { nom: "2-dagenpas", detail: "Twee dagen naar keuze uit vrijdag 12, zaterdag 13 en zondag 14 maart." },
    troisJours: { nom: "3-dagenpas", detail: "Toegang op vrijdag 12, zaterdag 13 en zondag 14 maart." },
    jeune: { nom: "1-dagpas 12-17 jaar", detail: "Eén dag naar keuze: vrijdag 12, zaterdag 13 of zondag 14 maart. Vaste prijs." },
    moins12: { nom: "Kinderen onder 12 jaar", detail: "Gratis met een betalende volwassene (maximaal 4 kinderen per volwassene). Ticket bij de ingang van de beurs." },
    famille: { nom: "Gezinspass — 2 volwassenen + 2 jongeren (12-17 jaar)", detail: "Eén dag naar keuze: vrijdag 12, zaterdag 13 of zondag 14 maart. Te koop tot 7 dagen vooraf, nooit ter plaatse." },
    groupe: { nom: "Groep & bedrijf", detail: "Bedrijven, verenigingen, ondernemingsraden, clubs: vanaf 20 tickets, één dag naar keuze, vrijdag 12, zaterdag 13 of zondag 14 maart. Voor- en achternaam van elke deelnemer." },
  },
  paliers: { earlyBird: "Early bird", normal: "Normaal tarief" },
  ui: {
    jusquau: (date) => `t/m ${date}`,
    des: "vanaf",
    gratuit: "Gratis",
    bientot: "Binnenkort",
    prendre: "Mijn tickets kopen",
    module: "Uw tickets",
    apercu: "Voorbeeld",
    apercuNote: "Interne preview: hier komt de verkoopmodule.",
    total: "Totaal",
    continuer: "Doorgaan",
    ouvertureProchaine: "Binnenkort te koop",
    foodAlerte: "Hoor het als eerste",
    questions: "Goed om te weten",
    proQuestion: "Exposant, inkoper, pers?",
    proLien: "Pro-tickets",
    prixFinal: "Normaal tarief",
    ajouter: "Ticket toevoegen",
    retirer: "Ticket verwijderen",
    securise: "Veilig betalen",
  },
};

const PT: Textes = {
  pass: {
    individuel: {
      nom: "Passe Individual",
      pourQui: "Sozinho, a dois ou entre amigos: um bilhete por pessoa.",
      liste: ["Passe 1 dia", "Passe 2 dias", "Passe 3 dias", "Passe 1 dia 12-17 anos", "Menores de 12 anos"],
      accroche: "Três dias no coração do fogo, no Parc Floral de Paris.",
    },
    groupes: {
      nom: "Passe Grupos",
      pourQui: "Famílias, grupos e empresas: uma tarifa pensada para vir em grupo.",
      liste: ["Passe Família 2 adultos + 2 jovens", "Grupo e empresa a partir de 20 lugares", "Menores de 12 anos"],
      accroche: "O barbecue é para partilhar. O salão também.",
    },
    food: {
      nom: "Passe + Food",
      pourQui: "A entrada e a street food do salão, reunidas num só passe.",
      liste: ["Fórmula em preparação"],
      accroche: "Venha de estômago vazio.",
    },
  },
  tarifs: {
    jour: { nom: "Passe 1 dia", detail: "Um dia à escolha: sexta-feira 12, sábado 13 ou domingo 14 de março." },
    deuxJours: { nom: "Passe 2 dias", detail: "Dois dias à escolha entre sexta-feira 12, sábado 13 e domingo 14 de março." },
    troisJours: { nom: "Passe 3 dias", detail: "Entrada na sexta-feira 12, no sábado 13 e no domingo 14 de março." },
    jeune: { nom: "Passe 1 dia 12-17 anos", detail: "Um dia à escolha: sexta-feira 12, sábado 13 ou domingo 14 de março. Preço único." },
    moins12: { nom: "Menores de 12 anos", detail: "Gratuito com um adulto pagante (máximo 4 crianças por adulto). Bilhete a levantar à entrada do salão." },
    famille: { nom: "Passe Família — 2 adultos + 2 jovens (12-17 anos)", detail: "Um dia à escolha: sexta-feira 12, sábado 13 ou domingo 14 de março. À venda até 7 dias antes, nunca no local." },
    groupe: { nom: "Grupo e empresa", detail: "Empresas, associações, comissões de trabalhadores, clubes: a partir de 20 bilhetes, um dia à escolha, sexta-feira 12, sábado 13 ou domingo 14 de março. Nome e apelido de cada participante." },
  },
  paliers: { earlyBird: "Early bird", normal: "Tarifa normal" },
  ui: {
    jusquau: (date) => `até ${date}`,
    des: "desde",
    gratuit: "Gratuito",
    bientot: "Em breve",
    prendre: "Comprar bilhetes",
    module: "Os seus bilhetes",
    apercu: "Pré-visualização",
    apercuNote: "Pré-visualização interna: o módulo de venda ficará aqui.",
    total: "Total",
    continuer: "Continuar",
    ouvertureProchaine: "Abertura em breve",
    foodAlerte: "Seja o primeiro a saber",
    questions: "Bom saber",
    proQuestion: "Expositor, comprador, imprensa?",
    proLien: "Bilhetes Pro",
    prixFinal: "Tarifa normal",
    ajouter: "Adicionar um bilhete",
    retirer: "Retirar um bilhete",
    securise: "Pagamento seguro",
  },
};

const IT: Textes = {
  pass: {
    individuel: {
      nom: "Pass Individuale",
      pourQui: "Da solo, in coppia o con gli amici: un biglietto a persona.",
      liste: ["Pass 1 giorno", "Pass 2 giorni", "Pass 3 giorni", "Pass 1 giorno 12-17 anni", "Under 12"],
      accroche: "Tre giorni nel cuore del fuoco, al Parc Floral de Paris.",
    },
    groupes: {
      nom: "Pass Gruppi",
      pourQui: "Famiglie, gruppi e aziende: una tariffa pensata per venire in tanti.",
      liste: ["Pass Famiglia 2 adulti + 2 ragazzi", "Gruppi & CRAL da 20 posti", "Under 12"],
      accroche: "Il barbecue si condivide. Anche il salone.",
    },
    food: {
      nom: "Pass + Food",
      pourQui: "L'ingresso e lo street food del salone, riuniti in un solo pass.",
      liste: ["Formula in arrivo"],
      accroche: "Vieni a stomaco vuoto.",
    },
  },
  tarifs: {
    jour: { nom: "Pass 1 giorno", detail: "Un giorno a scelta: venerdì 12, sabato 13 o domenica 14 marzo." },
    deuxJours: { nom: "Pass 2 giorni", detail: "Due giorni a scelta tra venerdì 12, sabato 13 e domenica 14 marzo." },
    troisJours: { nom: "Pass 3 giorni", detail: "Ingresso venerdì 12, sabato 13 e domenica 14 marzo." },
    jeune: { nom: "Pass 1 giorno 12-17 anni", detail: "Un giorno a scelta: venerdì 12, sabato 13 o domenica 14 marzo. Prezzo unico." },
    moins12: { nom: "Bambini sotto i 12 anni", detail: "Gratis con un adulto pagante (massimo 4 bambini per adulto). Biglietto da ritirare all'ingresso del salone." },
    famille: { nom: "Pass Famiglia — 2 adulti + 2 ragazzi (12-17 anni)", detail: "Un giorno a scelta: venerdì 12, sabato 13 o domenica 14 marzo. In vendita fino a 7 giorni prima, mai sul posto." },
    groupe: { nom: "Gruppi & CRAL", detail: "Aziende, associazioni, CRAL, club: da 20 biglietti, un giorno a scelta, venerdì 12, sabato 13 o domenica 14 marzo. Nome e cognome di ogni partecipante." },
  },
  paliers: { earlyBird: "Early bird", normal: "Tariffa normale" },
  ui: {
    jusquau: (date) => `fino al ${date}`,
    des: "da",
    gratuit: "Gratis",
    bientot: "Presto",
    prendre: "Prendi i biglietti",
    module: "I tuoi biglietti",
    apercu: "Anteprima",
    apercuNote: "Anteprima interna: qui comparirà il modulo di vendita.",
    total: "Totale",
    continuer: "Continua",
    ouvertureProchaine: "Apertura a breve",
    foodAlerte: "Scoprilo per primo",
    questions: "Buono a sapersi",
    proQuestion: "Espositore, buyer, stampa?",
    proLien: "Biglietti Pro",
    prixFinal: "Tariffa normale",
    ajouter: "Aggiungi un biglietto",
    retirer: "Rimuovi un biglietto",
    securise: "Pagamento sicuro",
  },
};

const TEXTES: Record<string, Textes> = { fr: FR, en: EN, es: ES, de: DE, nl: NL, pt: PT, it: IT };

export function contenu(locale: string): Textes {
  return TEXTES[locale] || FR;
}
