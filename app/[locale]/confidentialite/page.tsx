import { getLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import BoutonCookies from "@/components/consentement/BoutonCookies";

/**
 * Politique de confidentialité et cookies, dans les 7 langues du site (le
 * français fait foi) : toute modification se reporte dans chaque langue.
 * La liste des cookies doit suivre ce que le site dépose réellement : components/consentement/Consentement.tsx,
 * balises de GTM, vidéos YouTube, stockage local et de session. La mesure de
 * la billetterie suit dossiers/tracking-billetterie/demande-pierre.md.
 */

type Bloc = { titre: string; paragraphes?: string[]; liste?: string[] };
type Cookie = { nom: string; qui: string; but: string; duree: string; accord: string };
type Contenu = {
  meta: string;
  titre: string;
  maj: string;
  intro: string;
  blocs: Bloc[];
  cookiesTitre: string;
  cookiesIntro: string;
  entetes: [string, string, string, string, string];
  cookies: Cookie[];
  gerer: string;
  droitsTitre: string;
  droits: string[];
};

const CONTACT = "info@barbecue-expo.fr";

const FR: Contenu = {
  meta: "Politique de confidentialité et cookies — Barbecue Expo",
  titre: "Confidentialité & cookies",
  maj: "Mise à jour : 20 novembre 2026",
  intro:
    "Cette page explique quelles données personnelles le site barbecue-expo.fr recueille, pourquoi, combien de temps elles sont gardées et comment exercer vos droits.",
  blocs: [
    {
      titre: "Qui est responsable de vos données",
      paragraphes: [
        `JPC EVENTS, SAS au capital de 63 080 €, RCS Nanterre 825 256 902, organisatrice de Barbecue Expo — Route de la Pyramide, 75012 Paris, France. Contact : ${CONTACT} · 09 83 90 16 15.`,
      ],
    },
    {
      titre: "Les données que nous recueillons",
      liste: [
        "Newsletter et alerte d'ouverture de la billetterie : votre adresse e-mail (base légale : votre consentement, retirable à tout moment par le lien de désinscription).",
        "Formulaire de contact : nom, prénom, e-mail, téléphone, société et message (base légale : notre intérêt légitime à répondre à votre demande).",
        "Demande de devis exposant : identité, coordonnées, adresse, société, SIRET et numéro de TVA (base légale : mesures précontractuelles prises à votre demande).",
        "Présentation exposant : l'adresse e-mail demandée pour afficher les tarifs et composer votre stand (base légale : votre consentement).",
        "Billetterie : l'achat de billets se fait dans le module de vente Bunny Hunter (expo.jpc-events.com), intégré à la page Billetterie. Vos coordonnées, vos billets et votre paiement (traité par Stripe) y sont enregistrés pour exécuter votre commande (base légale : le contrat). Les billetteries encore ouvertes sur Weezevent appliquent la politique de confidentialité de Weezevent.",
      ],
    },
    {
      titre: "Billetterie : provenance et mesure des achats",
      paragraphes: [
        "Le site transmet au module de vente la provenance de votre visite : paramètres de suivi (UTM) du lien ou de la publicité qui vous a amené, page d'arrivée et site d'origine. Ils sont enregistrés avec votre commande, même sans accord cookies, pour savoir quelles campagnes font vendre des billets (base légale : notre intérêt légitime). Le site lui transmet aussi vos choix cookies et, seulement avec votre accord, les identifiants correspondants : ceux de Google Analytics (accord « mesure d'audience »), ceux des clics sur nos publicités Google Ads et Meta (accord « publicité »).",
        "Avec votre accord « mesure d'audience », les étapes de l'achat sont mesurées dans Google Analytics, et l'achat payé (numéro de commande, billets, montant) lui est envoyé par notre serveur de billetterie, de même qu'un éventuel remboursement. Google Analytics ne reçoit jamais votre e-mail, votre nom ni votre téléphone.",
        "Avec votre accord « publicité », les étapes de l'achat et l'achat payé sont transmis à Google Ads et à Meta avec votre adresse e-mail hachée (transformée en une empreinte illisible, jamais en clair), pour savoir quelle publicité a mené à l'achat : depuis votre navigateur et, pour l'achat, aussi par notre serveur de billetterie vers Meta, avec votre adresse IP et les informations de votre navigateur.",
        "Sans votre accord, rien n'est envoyé à Google ni à Meta : la commande garde seulement la provenance de la visite.",
      ],
    },
    {
      titre: "Qui y a accès",
      paragraphes: [
        "Les équipes de JPC EVENTS et, uniquement pour les besoins du service : Brevo (envoi des e-mails), Bunny Hunter (vente des billets) et Stripe (paiement), Google Analytics (mesure d'audience, seulement avec votre accord), Google Ads, Meta et LinkedIn (mesure de nos publicités, seulement avec votre accord) et YouTube (vidéos). Google, YouTube, Meta, LinkedIn et Stripe peuvent traiter des données hors de l'Union européenne, avec les garanties prévues par le RGPD (clauses contractuelles types ou cadre de protection des données UE–États-Unis). Vos données ne sont jamais vendues.",
      ],
    },
    {
      titre: "Combien de temps nous les gardons",
      paragraphes: [
        "Les données des prospects et des abonnés sont conservées 3 ans après le dernier contact de votre part, celles des exposants pendant la relation commerciale puis le temps des obligations légales (comptables notamment).",
      ],
    },
  ],
  cookiesTitre: "Les cookies",
  cookiesIntro:
    "Les cookies de mesure d'audience et les cookies publicitaires ne sont déposés qu'avec votre accord, donné séparément pour chacune de ces deux finalités dans le bandeau. Sans accord, Google Tag Manager reçoit un signal de refus et ses balises (Google Analytics, Google Ads, Meta, LinkedIn) ne déposent aucun cookie. Le module de vente intégré à la page Billetterie ne contient aucune balise de mesure ni de publicité : il reçoit vos choix du site et les respecte. Les vidéos du site sont diffusées par YouTube en mode « confidentialité renforcée » et se lancent automatiquement : YouTube dépose alors ses propres cookies. Le site garde aussi quelques réglages dans votre navigateur, nécessaires à son fonctionnement.",
  entetes: ["Nom", "Déposé par", "À quoi il sert", "Durée", "Accord"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Mesurer l'audience du site (pages vues, sources de visite)", duree: "13 mois", accord: "Oui (mesure)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "Savoir quelles annonces vous ont fait connaître le salon et mesurer les achats de billets qui en viennent", duree: "90 jours à 13 mois", accord: "Oui (publicité)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "Savoir quelles publicités vous ont fait connaître le salon et mesurer les achats de billets qui en viennent", duree: "3 mois", accord: "Oui (publicité)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "Savoir quelles publicités nous ont permis de vous faire connaître le salon", duree: "1 jour à 1 an", accord: "Oui (publicité)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Lire les vidéos intégrées (lecture automatique)", duree: "Session à 6 mois", accord: "Non" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (stockage local)", but: "Retenir votre choix sur les cookies", duree: "6 mois", accord: "Non (nécessaire)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "Retenir la langue du site", duree: "Session", accord: "Non (nécessaire)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (stockage local)", but: "Retenir le parcours choisi (grand public ou pro)", duree: "Jusqu'à effacement", accord: "Non (nécessaire)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (stockage local)", but: "Ne pas redemander votre e-mail sur la présentation exposant", duree: "Jusqu'à effacement", accord: "Non (nécessaire)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (stockage local)", but: "Garder votre estimation de stand en cours", duree: "Jusqu'à effacement", accord: "Non (nécessaire)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (stockage de session, et stockage local avec l'accord publicité)", but: "Retenir la provenance de votre visite (lien suivi, publicité), jointe à une demande de devis ou à une commande de billets", duree: "La visite ; 90 jours avec l'accord publicité", accord: "Non pour la visite ; oui (publicité) au-delà" },
  ],
  gerer: "Vous pouvez changer d'avis à tout moment :",
  droitsTitre: "Vos droits",
  droits: [
    `Vous pouvez accéder à vos données, les faire rectifier ou effacer, vous opposer à leur traitement, en demander la limitation ou la portabilité, et retirer votre consentement à tout moment. Écrivez-nous à ${CONTACT}.`,
    "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).",
  ],
};

const EN: Contenu = {
  meta: "Privacy & cookie policy — Barbecue Expo",
  titre: "Privacy & cookies",
  maj: "Updated: 20 November 2026",
  intro:
    "This page explains what personal data barbecue-expo.fr collects, why, how long it is kept and how to exercise your rights.",
  blocs: [
    {
      titre: "Who is responsible for your data",
      paragraphes: [
        `JPC EVENTS, a French SAS with a share capital of €63,080, registered in Nanterre under no. 825 256 902, organiser of Barbecue Expo — Route de la Pyramide, 75012 Paris, France. Contact: ${CONTACT} · +33 9 83 90 16 15.`,
      ],
    },
    {
      titre: "The data we collect",
      liste: [
        "Newsletter and ticketing launch alert: your email address (legal basis: your consent, which you can withdraw at any time through the unsubscribe link).",
        "Contact form: first and last name, email, phone, company and message (legal basis: our legitimate interest in answering your request).",
        "Exhibitor quote request: identity, contact details, address, company, company registration and VAT numbers (legal basis: pre-contractual steps taken at your request).",
        "Exhibitor presentation: the email address requested to show the prices and build your booth (legal basis: your consent).",
        "Ticketing: tickets are bought in the Bunny Hunter sales module (expo.jpc-events.com), embedded in the Tickets page. Your contact details, tickets and payment (processed by Stripe) are recorded there to fulfil your order (legal basis: the contract). Ticket offices still running on Weezevent apply Weezevent's privacy policy.",
      ],
    },
    {
      titre: "Ticketing: traffic source and purchase measurement",
      paragraphes: [
        "The site passes the source of your visit to the sales module: the tracking parameters of the link or ad you followed (UTM), landing page and referring site. They are recorded with your order, even without cookie consent, so we know which campaigns sell tickets (legal basis: our legitimate interest). The site also passes your cookie choices and, only with your consent, the matching identifiers: Google Analytics ones (\"audience measurement\" consent) and those of clicks on our Google Ads and Meta ads (\"advertising\" consent).",
        "With your \"audience measurement\" consent, the purchase steps are measured in Google Analytics, and the paid purchase (order number, tickets, amount) is sent to it by our ticketing server, as is any refund. Google Analytics never receives your email, name or phone number.",
        "With your \"advertising\" consent, the purchase steps and the paid purchase are passed to Google Ads and Meta with your hashed email address (turned into an unreadable fingerprint, never in plain text), to know which ad led to the purchase: from your browser and, for the purchase, also by our ticketing server to Meta, with your IP address and browser information.",
        "Without your consent, nothing is sent to Google or Meta: the order only keeps the source of the visit.",
      ],
    },
    {
      titre: "Who has access",
      paragraphes: [
        "JPC EVENTS staff and, only as needed for the service: Brevo (email sending), Bunny Hunter (ticket sales) and Stripe (payment), Google Analytics (audience measurement, only with your consent), Google Ads, Meta and LinkedIn (measuring our ads, only with your consent) and YouTube (videos). Google, YouTube, Meta, LinkedIn and Stripe may process data outside the European Union, under the safeguards set by the GDPR (standard contractual clauses or the EU–US Data Privacy Framework). Your data is never sold.",
      ],
    },
    {
      titre: "How long we keep it",
      paragraphes: [
        "Prospect and subscriber data is kept for 3 years after your last contact with us; exhibitor data for the duration of the business relationship, then as long as legal (notably accounting) obligations require.",
      ],
    },
  ],
  cookiesTitre: "Cookies",
  cookiesIntro:
    "Audience measurement and advertising cookies are only set with your consent, given separately for each of these two purposes in the banner. Without consent, Google Tag Manager receives a refusal signal and its tags (Google Analytics, Google Ads, Meta, LinkedIn) set no cookies. The sales module embedded in the Tickets page contains no measurement or advertising tag: it receives your choices from the site and follows them. The site's videos are served by YouTube in privacy-enhanced mode and start automatically: YouTube then sets its own cookies. The site also keeps a few settings in your browser that it needs to work.",
  entetes: ["Name", "Set by", "Purpose", "Duration", "Consent"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Measure site audience (page views, traffic sources)", duree: "13 months", accord: "Yes (measurement)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "See which ads helped you discover the show and measure the ticket purchases they lead to", duree: "90 days to 13 months", accord: "Yes (advertising)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "See which ads helped you discover the show and measure the ticket purchases they lead to", duree: "3 months", accord: "Yes (advertising)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "See which ads helped you discover the show", duree: "1 day to 1 year", accord: "Yes (advertising)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Play embedded videos (autoplay)", duree: "Session to 6 months", accord: "No" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (local storage)", but: "Remember your cookie choice", duree: "6 months", accord: "No (necessary)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "Remember the site language", duree: "Session", accord: "No (necessary)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (local storage)", but: "Remember the chosen journey (public or trade)", duree: "Until cleared", accord: "No (necessary)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (local storage)", but: "Avoid asking for your email again on the exhibitor presentation", duree: "Until cleared", accord: "No (necessary)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (local storage)", but: "Keep your current booth estimate", duree: "Until cleared", accord: "No (necessary)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (session storage, and local storage with advertising consent)", but: "Remember the source of your visit (tracked link, ad), attached to a quote request or a ticket order", duree: "The visit; 90 days with advertising consent", accord: "No for the visit; yes (advertising) beyond" },
  ],
  gerer: "You can change your mind at any time:",
  droitsTitre: "Your rights",
  droits: [
    `You can access your data, have it corrected or erased, object to its processing, ask for its restriction or portability, and withdraw your consent at any time. Write to us at ${CONTACT}.`,
    "If you believe your rights are not respected, you can lodge a complaint with the French data protection authority, the CNIL (cnil.fr).",
  ],
};

const ES: Contenu = {
  meta: "Política de privacidad y cookies · Barbecue Expo",
  titre: "Privacidad y cookies",
  maj: "Última actualización: 20 de noviembre de 2026",
  intro:
    "Esta página explica qué datos personales recoge el sitio barbecue-expo.fr, con qué finalidad, durante cuánto tiempo se conservan y cómo puede ejercer sus derechos.",
  blocs: [
    {
      titre: "Responsable del tratamiento de sus datos",
      paragraphes: [
        `JPC EVENTS, SAS francesa con un capital social de 63 080 €, inscrita en el RCS de Nanterre con el n.º 825 256 902, organizadora de Barbecue Expo, Route de la Pyramide, 75012 Paris, Francia. Contacto: ${CONTACT} · +33 9 83 90 16 15.`,
      ],
    },
    {
      titre: "Datos que recogemos",
      liste: [
        "Boletín informativo y aviso de apertura de la venta de entradas: su dirección de correo electrónico (base jurídica: su consentimiento, que puede retirar en cualquier momento mediante el enlace para darse de baja).",
        "Formulario de contacto: nombre, apellidos, correo electrónico, teléfono, empresa y mensaje (base jurídica: nuestro interés legítimo en responder a su solicitud).",
        "Solicitud de presupuesto de expositor: identidad, datos de contacto, dirección, empresa, número SIRET y número de IVA (base jurídica: aplicación de medidas precontractuales adoptadas a petición suya).",
        "Presentación para expositores: la dirección de correo electrónico que se solicita para mostrar las tarifas y configurar su stand (base jurídica: su consentimiento).",
        "Venta de entradas: las entradas se compran en el módulo de venta de Bunny Hunter (expo.jpc-events.com), integrado en la página Entradas. Allí se registran sus datos de contacto, sus entradas y su pago (tramitado por Stripe) para ejecutar su pedido (base jurídica: el contrato). Las ventas de entradas que siguen abiertas en Weezevent aplican la política de privacidad de Weezevent.",
      ],
    },
    {
      titre: "Venta de entradas: procedencia y medición de las compras",
      paragraphes: [
        "El sitio transmite al módulo de venta la procedencia de su visita: los parámetros de seguimiento (UTM) del enlace o del anuncio a través del cual ha llegado, la página de llegada y el sitio de origen. Estos datos se registran con su pedido, incluso sin consentimiento de cookies, para saber qué campañas generan ventas de entradas (base jurídica: nuestro interés legítimo). El sitio también transmite al módulo de venta sus preferencias de cookies y, solo con su consentimiento, los identificadores correspondientes: los de Google Analytics (consentimiento «medición de audiencia») y los de los clics en nuestros anuncios de Google Ads y Meta (consentimiento «publicidad»).",
        "Con su consentimiento «medición de audiencia», los pasos de la compra se miden en Google Analytics, y nuestro servidor de venta de entradas envía a Google Analytics la compra pagada (número de pedido, entradas, importe), así como un posible reembolso. Google Analytics nunca recibe su correo electrónico, su nombre ni su teléfono.",
        "Con su consentimiento «publicidad», los pasos de la compra y la compra pagada se transmiten a Google Ads y a Meta junto con su dirección de correo electrónico con hash (convertida en una huella ilegible, nunca en claro), para saber qué anuncio ha dado lugar a la compra: desde su navegador y, en el caso de la compra, también desde nuestro servidor de venta de entradas hacia Meta, con su dirección IP y la información de su navegador.",
        "Sin su consentimiento, no se envía nada a Google ni a Meta: el pedido solo conserva la procedencia de la visita.",
      ],
    },
    {
      titre: "Quién tiene acceso",
      paragraphes: [
        "Los equipos de JPC EVENTS y, únicamente en la medida necesaria para el servicio: Brevo (envío de correos electrónicos), Bunny Hunter (venta de entradas) y Stripe (pago), Google Analytics (medición de audiencia, solo con su consentimiento), Google Ads, Meta y LinkedIn (medición de nuestros anuncios, solo con su consentimiento) y YouTube (vídeos). Google, YouTube, Meta, LinkedIn y Stripe pueden tratar datos fuera de la Unión Europea, con las garantías previstas por el RGPD (cláusulas contractuales tipo o Marco de Privacidad de Datos UE-EE. UU.). Sus datos nunca se venden.",
      ],
    },
    {
      titre: "Durante cuánto tiempo los conservamos",
      paragraphes: [
        "Los datos de los clientes potenciales y de los suscriptores se conservan durante 3 años a partir de su último contacto con nosotros; los de los expositores, mientras dure la relación comercial y, después, durante el tiempo que exijan las obligaciones legales (en particular, las contables).",
      ],
    },
  ],
  cookiesTitre: "Cookies",
  cookiesIntro:
    "Las cookies de medición de audiencia y las cookies publicitarias solo se instalan con su consentimiento, otorgado por separado para cada una de estas dos finalidades en el banner. Sin consentimiento, Google Tag Manager recibe una señal de rechazo y sus etiquetas (Google Analytics, Google Ads, Meta, LinkedIn) no instalan ninguna cookie. El módulo de venta integrado en la página Entradas no contiene ninguna etiqueta de medición ni de publicidad: recibe del sitio sus preferencias y las respeta. Los vídeos del sitio se difunden a través de YouTube en modo de «privacidad mejorada» y se reproducen automáticamente: YouTube instala entonces sus propias cookies. El sitio también guarda en su navegador algunos ajustes necesarios para su funcionamiento.",
  entetes: ["Nombre", "Instalada por", "Finalidad", "Duración", "Consentimiento"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Medir la audiencia del sitio (páginas vistas, fuentes de visita)", duree: "13 meses", accord: "Sí (medición)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "Saber qué anuncios le han dado a conocer el salón y medir las compras de entradas que generan", duree: "De 90 días a 13 meses", accord: "Sí (publicidad)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "Saber qué anuncios le han dado a conocer el salón y medir las compras de entradas que generan", duree: "3 meses", accord: "Sí (publicidad)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "Saber qué anuncios nos han permitido darle a conocer el salón", duree: "De 1 día a 1 año", accord: "Sí (publicidad)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Reproducir los vídeos integrados (reproducción automática)", duree: "De la sesión a 6 meses", accord: "No" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (almacenamiento local)", but: "Recordar su elección sobre las cookies", duree: "6 meses", accord: "No (necesaria)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "Recordar el idioma del sitio", duree: "Sesión", accord: "No (necesaria)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (almacenamiento local)", but: "Recordar el recorrido elegido (público general o profesional)", duree: "Hasta que se borre", accord: "No (necesaria)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (almacenamiento local)", but: "No volver a pedirle su correo electrónico en la presentación para expositores", duree: "Hasta que se borre", accord: "No (necesaria)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (almacenamiento local)", but: "Conservar su estimación de stand en curso", duree: "Hasta que se borre", accord: "No (necesaria)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (almacenamiento de sesión y, con el consentimiento de publicidad, almacenamiento local)", but: "Recordar la procedencia de su visita (enlace con seguimiento, anuncio), adjunta a una solicitud de presupuesto o a un pedido de entradas", duree: "La visita; 90 días con el consentimiento de publicidad", accord: "No durante la visita; sí (publicidad) después" },
  ],
  gerer: "Puede cambiar de opinión en cualquier momento:",
  droitsTitre: "Sus derechos",
  droits: [
    `Puede acceder a sus datos, solicitar su rectificación o supresión, oponerse a su tratamiento, solicitar la limitación del tratamiento o la portabilidad de sus datos y retirar su consentimiento en cualquier momento. Escríbanos a ${CONTACT}.`,
    "Si considera que no se respetan sus derechos, puede presentar una reclamación ante la CNIL (cnil.fr), la autoridad francesa de protección de datos.",
  ],
};

const DE: Contenu = {
  meta: "Datenschutz- und Cookie-Richtlinie · Barbecue Expo",
  titre: "Datenschutz & Cookies",
  maj: "Stand: 20. November 2026",
  intro:
    "Diese Seite erläutert, welche personenbezogenen Daten die Website barbecue-expo.fr erhebt, zu welchem Zweck, wie lange sie gespeichert werden und wie Sie Ihre Rechte ausüben können.",
  blocs: [
    {
      titre: "Verantwortlicher für Ihre Daten",
      paragraphes: [
        `JPC EVENTS, SAS französischen Rechts mit einem Kapital von 63.080 €, eingetragen im Handelsregister (RCS) Nanterre unter der Nr. 825 256 902, Veranstalter der Barbecue Expo, Route de la Pyramide, 75012 Paris, Frankreich. Kontakt: ${CONTACT} · +33 9 83 90 16 15.`,
      ],
    },
    {
      titre: "Welche Daten wir erheben",
      liste: [
        "Newsletter und Benachrichtigung zum Start des Ticketverkaufs: Ihre E-Mail-Adresse (Rechtsgrundlage: Ihre Einwilligung, die Sie jederzeit über den Abmeldelink widerrufen können).",
        "Kontaktformular: Vor- und Nachname, E-Mail-Adresse, Telefonnummer, Unternehmen und Nachricht (Rechtsgrundlage: unser berechtigtes Interesse, Ihre Anfrage zu beantworten).",
        "Angebotsanfrage für Aussteller: Identität, Kontaktdaten, Anschrift, Unternehmen, SIRET-Nummer und Umsatzsteuer-Identifikationsnummer (Rechtsgrundlage: Durchführung vorvertraglicher Maßnahmen, die auf Ihre Anfrage erfolgen).",
        "Ausstellerpräsentation: die E-Mail-Adresse, die abgefragt wird, um die Preise anzuzeigen und Ihren Stand zusammenzustellen (Rechtsgrundlage: Ihre Einwilligung).",
        "Ticketverkauf: Tickets werden im Verkaufsmodul von Bunny Hunter (expo.jpc-events.com) gekauft, das in die Ticketseite eingebunden ist. Ihre Kontaktdaten, Ihre Tickets und Ihre Zahlung (abgewickelt über Stripe) werden dort gespeichert, um Ihre Bestellung auszuführen (Rechtsgrundlage: Vertragserfüllung). Für Ticketverkäufe, die noch über Weezevent laufen, gilt die Datenschutzerklärung von Weezevent.",
      ],
    },
    {
      titre: "Ticketverkauf: Herkunft und Messung der Käufe",
      paragraphes: [
        "Die Website übermittelt dem Verkaufsmodul die Herkunft Ihres Besuchs: die Tracking-Parameter (UTM) des Links oder der Anzeige, über die Sie zu uns gekommen sind, die Einstiegsseite und die verweisende Website. Sie werden auch ohne Cookie-Einwilligung mit Ihrer Bestellung gespeichert, damit wir wissen, welche Kampagnen Tickets verkaufen (Rechtsgrundlage: unser berechtigtes Interesse). Außerdem übermittelt die Website dem Verkaufsmodul Ihre Cookie-Auswahl und, nur mit Ihrer Einwilligung, die zugehörigen Kennungen: die von Google Analytics (Einwilligung „Reichweitenmessung“) und die der Klicks auf unsere Anzeigen bei Google Ads und Meta (Einwilligung „Werbung“).",
        "Mit Ihrer Einwilligung „Reichweitenmessung“ werden die Schritte des Kaufs in Google Analytics gemessen, und unser Ticketing-Server sendet den bezahlten Kauf (Bestellnummer, Tickets, Betrag) an Google Analytics, ebenso wie eine etwaige Erstattung. Google Analytics erhält niemals Ihre E-Mail-Adresse, Ihren Namen oder Ihre Telefonnummer.",
        "Mit Ihrer Einwilligung „Werbung“ werden die Schritte des Kaufs und der bezahlte Kauf zusammen mit Ihrer gehashten E-Mail-Adresse (in einen unlesbaren Fingerabdruck umgewandelt, nie im Klartext) an Google Ads und Meta übermittelt, um zu erfahren, welche Anzeige zum Kauf geführt hat: von Ihrem Browser aus und, beim Kauf, zusätzlich von unserem Ticketing-Server an Meta, mit Ihrer IP-Adresse und Informationen zu Ihrem Browser.",
        "Ohne Ihre Einwilligung wird nichts an Google oder Meta gesendet: Die Bestellung enthält nur die Herkunft des Besuchs.",
      ],
    },
    {
      titre: "Wer Zugriff hat",
      paragraphes: [
        "Die Mitarbeitenden von JPC EVENTS und, ausschließlich soweit für den Dienst erforderlich: Brevo (E-Mail-Versand), Bunny Hunter (Ticketverkauf) und Stripe (Zahlung), Google Analytics (Reichweitenmessung, nur mit Ihrer Einwilligung), Google Ads, Meta und LinkedIn (Messung unserer Anzeigen, nur mit Ihrer Einwilligung) sowie YouTube (Videos). Google, YouTube, Meta, LinkedIn und Stripe können Daten außerhalb der Europäischen Union verarbeiten, mit den in der DSGVO vorgesehenen Garantien (Standardvertragsklauseln oder Datenschutzrahmen EU-USA). Ihre Daten werden niemals verkauft.",
      ],
    },
    {
      titre: "Wie lange wir sie speichern",
      paragraphes: [
        "Die Daten von Interessenten und Abonnenten werden 3 Jahre nach Ihrer letzten Kontaktaufnahme gespeichert, die Daten von Ausstellern für die Dauer der Geschäftsbeziehung und anschließend so lange, wie es gesetzliche Pflichten (insbesondere buchhalterische) erfordern.",
      ],
    },
  ],
  cookiesTitre: "Cookies",
  cookiesIntro:
    "Cookies zur Reichweitenmessung und Werbe-Cookies werden nur mit Ihrer Einwilligung gesetzt, die Sie im Banner für jeden dieser beiden Zwecke getrennt erteilen. Ohne Einwilligung erhält der Google Tag Manager ein Ablehnungssignal, und seine Tags (Google Analytics, Google Ads, Meta, LinkedIn) setzen keine Cookies. Das in die Ticketseite eingebundene Verkaufsmodul enthält keine Mess- oder Werbe-Tags: Es erhält Ihre Auswahl von der Website und hält sich daran. Die Videos der Website werden von YouTube im erweiterten Datenschutzmodus bereitgestellt und starten automatisch: YouTube setzt dann eigene Cookies. Die Website speichert außerdem einige Einstellungen in Ihrem Browser, die für ihren Betrieb erforderlich sind.",
  entetes: ["Name", "Gesetzt von", "Zweck", "Dauer", "Einwilligung"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Die Reichweite der Website messen (Seitenaufrufe, Besuchsquellen)", duree: "13 Monate", accord: "Ja (Messung)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "Erkennen, durch welche Anzeigen Sie die Messe entdeckt haben, und die daraus folgenden Ticketkäufe messen", duree: "90 Tage bis 13 Monate", accord: "Ja (Werbung)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "Erkennen, durch welche Anzeigen Sie die Messe entdeckt haben, und die daraus folgenden Ticketkäufe messen", duree: "3 Monate", accord: "Ja (Werbung)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "Erkennen, durch welche Anzeigen wir Sie auf die Messe aufmerksam machen konnten", duree: "1 Tag bis 1 Jahr", accord: "Ja (Werbung)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Eingebettete Videos abspielen (automatische Wiedergabe)", duree: "Sitzung bis 6 Monate", accord: "Nein" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (lokaler Speicher)", but: "Ihre Cookie-Auswahl speichern", duree: "6 Monate", accord: "Nein (erforderlich)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "Die Sprache der Website speichern", duree: "Sitzung", accord: "Nein (erforderlich)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (lokaler Speicher)", but: "Den gewählten Bereich speichern (Publikum oder Fachbesucher)", duree: "Bis zur Löschung", accord: "Nein (erforderlich)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (lokaler Speicher)", but: "Ihre E-Mail-Adresse in der Ausstellerpräsentation nicht erneut abfragen", duree: "Bis zur Löschung", accord: "Nein (erforderlich)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (lokaler Speicher)", but: "Ihre laufende Standkalkulation behalten", duree: "Bis zur Löschung", accord: "Nein (erforderlich)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (Sitzungsspeicher, mit Werbe-Einwilligung auch lokaler Speicher)", but: "Die Herkunft Ihres Besuchs speichern (getrackter Link, Anzeige), die einer Angebotsanfrage oder einer Ticketbestellung beigefügt wird", duree: "Der Besuch; 90 Tage mit Werbe-Einwilligung", accord: "Nein für den Besuch; danach ja (Werbung)" },
  ],
  gerer: "Sie können Ihre Entscheidung jederzeit ändern:",
  droitsTitre: "Ihre Rechte",
  droits: [
    `Sie können Auskunft über Ihre Daten verlangen, sie berichtigen oder löschen lassen, ihrer Verarbeitung widersprechen, die Einschränkung der Verarbeitung oder die Datenübertragbarkeit verlangen und Ihre Einwilligung jederzeit widerrufen. Schreiben Sie uns an ${CONTACT}.`,
    "Wenn Sie der Ansicht sind, dass Ihre Rechte nicht gewahrt werden, können Sie bei der CNIL (cnil.fr), der französischen Datenschutzaufsichtsbehörde, Beschwerde einlegen.",
  ],
};

const NL: Contenu = {
  meta: "Privacy- en cookiebeleid · Barbecue Expo",
  titre: "Privacy & cookies",
  maj: "Bijgewerkt: 20 november 2026",
  intro:
    "Op deze pagina leest u welke persoonsgegevens de website barbecue-expo.fr verzamelt, waarom, hoe lang ze worden bewaard en hoe u uw rechten kunt uitoefenen.",
  blocs: [
    {
      titre: "Wie is verantwoordelijk voor uw gegevens",
      paragraphes: [
        `JPC EVENTS, Franse SAS met een maatschappelijk kapitaal van € 63.080, ingeschreven in het handelsregister (RCS) van Nanterre onder nr. 825 256 902, organisator van Barbecue Expo, Route de la Pyramide, 75012 Paris, Frankrijk. Contact: ${CONTACT} · +33 9 83 90 16 15.`,
      ],
    },
    {
      titre: "De gegevens die wij verzamelen",
      liste: [
        "Nieuwsbrief en melding bij de opening van de ticketverkoop: uw e-mailadres (grondslag: uw toestemming, die u op elk moment kunt intrekken via de afmeldlink).",
        "Contactformulier: voornaam, achternaam, e-mailadres, telefoonnummer, bedrijf en bericht (grondslag: ons gerechtvaardigd belang om uw vraag te beantwoorden).",
        "Offerteaanvraag voor exposanten: identiteit, contactgegevens, adres, bedrijf, SIRET-nummer en btw-nummer (grondslag: maatregelen die op uw verzoek vóór de sluiting van een overeenkomst worden genomen).",
        "Exposantenpresentatie: het e-mailadres dat wordt gevraagd om de tarieven te tonen en uw stand samen te stellen (grondslag: uw toestemming).",
        "Ticketverkoop: tickets worden gekocht in de verkoopmodule van Bunny Hunter (expo.jpc-events.com), die in de pagina Tickets is geïntegreerd. Uw contactgegevens, uw tickets en uw betaling (verwerkt door Stripe) worden daar vastgelegd om uw bestelling uit te voeren (grondslag: de overeenkomst). Voor ticketverkopen die nog via Weezevent lopen, geldt het privacybeleid van Weezevent.",
      ],
    },
    {
      titre: "Ticketverkoop: herkomst en meting van aankopen",
      paragraphes: [
        "De website geeft de herkomst van uw bezoek door aan de verkoopmodule: de trackingparameters (UTM) van de link of advertentie waarlangs u bij ons bent gekomen, de landingspagina en de verwijzende website. Deze worden ook zonder cookietoestemming bij uw bestelling vastgelegd, zodat we weten welke campagnes tickets verkopen (grondslag: ons gerechtvaardigd belang). De website geeft de verkoopmodule ook uw cookiekeuzes door en, alleen met uw toestemming, de bijbehorende identificatoren: die van Google Analytics (toestemming ‘bezoekersmeting’) en die van klikken op onze advertenties bij Google Ads en Meta (toestemming ‘advertenties’).",
        "Met uw toestemming ‘bezoekersmeting’ worden de stappen van de aankoop gemeten in Google Analytics, en stuurt onze ticketserver de betaalde aankoop (bestelnummer, tickets, bedrag) naar Google Analytics, net als een eventuele terugbetaling. Google Analytics ontvangt nooit uw e-mailadres, naam of telefoonnummer.",
        "Met uw toestemming ‘advertenties’ worden de stappen van de aankoop en de betaalde aankoop doorgegeven aan Google Ads en Meta, samen met uw gehashte e-mailadres (omgezet in een onleesbare vingerafdruk, nooit als leesbare tekst), om te weten welke advertentie tot de aankoop heeft geleid: vanuit uw browser en, voor de aankoop, ook door onze ticketserver aan Meta, met uw IP-adres en informatie over uw browser.",
        "Zonder uw toestemming wordt er niets naar Google of Meta gestuurd: de bestelling bewaart alleen de herkomst van het bezoek.",
      ],
    },
    {
      titre: "Wie heeft toegang",
      paragraphes: [
        "De medewerkers van JPC EVENTS en, uitsluitend voor zover nodig voor de dienstverlening: Brevo (verzending van e-mails), Bunny Hunter (ticketverkoop) en Stripe (betaling), Google Analytics (bezoekersmeting, alleen met uw toestemming), Google Ads, Meta en LinkedIn (meting van onze advertenties, alleen met uw toestemming) en YouTube (video's). Google, YouTube, Meta, LinkedIn en Stripe kunnen gegevens buiten de Europese Unie verwerken, met de waarborgen waarin de AVG voorziet (standaardcontractbepalingen of het kader voor gegevensbescherming EU-VS). Uw gegevens worden nooit verkocht.",
      ],
    },
    {
      titre: "Hoe lang wij ze bewaren",
      paragraphes: [
        "Gegevens van prospects en abonnees worden bewaard gedurende 3 jaar na uw laatste contact met ons; gegevens van exposanten zolang de zakelijke relatie duurt en daarna zolang wettelijke verplichtingen (met name boekhoudkundige) dat vereisen.",
      ],
    },
  ],
  cookiesTitre: "Cookies",
  cookiesIntro:
    "Cookies voor bezoekersmeting en advertentiecookies worden alleen geplaatst met uw toestemming, die u in de banner voor elk van deze twee doeleinden afzonderlijk geeft. Zonder toestemming ontvangt Google Tag Manager een weigeringssignaal en plaatsen de bijbehorende tags (Google Analytics, Google Ads, Meta, LinkedIn) geen cookies. De verkoopmodule op de pagina Tickets bevat geen meet- of advertentietags: deze ontvangt uw keuzes van de website en volgt ze. De video's op de website worden door YouTube geleverd in de modus voor verbeterde privacy en starten automatisch: YouTube plaatst dan eigen cookies. De website bewaart ook enkele instellingen in uw browser die nodig zijn om te werken.",
  entetes: ["Naam", "Geplaatst door", "Doel", "Duur", "Toestemming"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Het websitebezoek meten (paginaweergaven, bezoekbronnen)", duree: "13 maanden", accord: "Ja (meting)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "Zien via welke advertenties u de beurs hebt ontdekt en de ticketaankopen meten die eruit voortkomen", duree: "90 dagen tot 13 maanden", accord: "Ja (advertenties)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "Zien via welke advertenties u de beurs hebt ontdekt en de ticketaankopen meten die eruit voortkomen", duree: "3 maanden", accord: "Ja (advertenties)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "Zien via welke advertenties wij u de beurs hebben laten ontdekken", duree: "1 dag tot 1 jaar", accord: "Ja (advertenties)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Ingesloten video's afspelen (automatisch afspelen)", duree: "Sessie tot 6 maanden", accord: "Nee" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (lokale opslag)", but: "Uw cookiekeuze onthouden", duree: "6 maanden", accord: "Nee (noodzakelijk)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "De taal van de website onthouden", duree: "Sessie", accord: "Nee (noodzakelijk)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (lokale opslag)", but: "Het gekozen traject onthouden (publiek of vakbezoeker)", duree: "Tot verwijdering", accord: "Nee (noodzakelijk)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (lokale opslag)", but: "Niet opnieuw om uw e-mailadres vragen in de exposantenpresentatie", duree: "Tot verwijdering", accord: "Nee (noodzakelijk)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (lokale opslag)", but: "Uw lopende standraming bewaren", duree: "Tot verwijdering", accord: "Nee (noodzakelijk)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (sessieopslag, en lokale opslag met toestemming voor advertenties)", but: "De herkomst van uw bezoek onthouden (getrackte link, advertentie), toegevoegd aan een offerteaanvraag of een ticketbestelling", duree: "Het bezoek; 90 dagen met toestemming voor advertenties", accord: "Nee voor het bezoek; daarna ja (advertenties)" },
  ],
  gerer: "U kunt uw keuze op elk moment wijzigen:",
  droitsTitre: "Uw rechten",
  droits: [
    `U kunt uw gegevens inzien, laten corrigeren of wissen, bezwaar maken tegen de verwerking ervan, om beperking van de verwerking of om overdraagbaarheid vragen, en uw toestemming op elk moment intrekken. Neem contact met ons op via ${CONTACT}.`,
    "Als u vindt dat uw rechten niet worden gerespecteerd, kunt u een klacht indienen bij de CNIL (cnil.fr), de Franse toezichthouder voor gegevensbescherming.",
  ],
};

const PT: Contenu = {
  meta: "Política de privacidade e cookies · Barbecue Expo",
  titre: "Privacidade e cookies",
  maj: "Última atualização: 20 de novembro de 2026",
  intro:
    "Esta página explica que dados pessoais o site barbecue-expo.fr recolhe, para que fins, durante quanto tempo são conservados e como pode exercer os seus direitos.",
  blocs: [
    {
      titre: "Quem é responsável pelos seus dados",
      paragraphes: [
        `JPC EVENTS, SAS de direito francês com um capital social de 63 080 €, registada no RCS de Nanterre sob o n.º 825 256 902, organizadora do Barbecue Expo, Route de la Pyramide, 75012 Paris, França. Contacto: ${CONTACT} · +33 9 83 90 16 15.`,
      ],
    },
    {
      titre: "Os dados que recolhemos",
      liste: [
        "Newsletter e alerta de abertura da bilheteira: o seu endereço de e-mail (fundamento jurídico: o seu consentimento, que pode retirar a qualquer momento através da ligação para cancelar a subscrição).",
        "Formulário de contacto: nome, apelido, e-mail, telefone, empresa e mensagem (fundamento jurídico: o nosso interesse legítimo em responder ao seu pedido).",
        "Pedido de orçamento de expositor: identidade, dados de contacto, morada, empresa, número SIRET e número de IVA (fundamento jurídico: diligências pré-contratuais tomadas a seu pedido).",
        "Apresentação para expositores: o endereço de e-mail pedido para mostrar os preços e compor o seu stand (fundamento jurídico: o seu consentimento).",
        "Bilheteira: a compra de bilhetes é feita no módulo de venda da Bunny Hunter (expo.jpc-events.com), integrado na página Bilheteira. Os seus dados de contacto, os seus bilhetes e o seu pagamento (processado pela Stripe) são aí registados para executar a sua encomenda (fundamento jurídico: o contrato). As bilheteiras ainda abertas na Weezevent aplicam a política de privacidade da Weezevent.",
      ],
    },
    {
      titre: "Bilheteira: origem e medição das compras",
      paragraphes: [
        "O site transmite ao módulo de venda a origem da sua visita: os parâmetros de seguimento (UTM) da ligação ou do anúncio através do qual chegou até nós, a página de entrada e o site de origem. Estes dados são registados com a sua encomenda, mesmo sem consentimento de cookies, para sabermos que campanhas vendem bilhetes (fundamento jurídico: o nosso interesse legítimo). O site transmite também ao módulo de venda as suas escolhas de cookies e, apenas com o seu consentimento, os identificadores correspondentes: os do Google Analytics (consentimento «medição de audiência») e os dos cliques nos nossos anúncios do Google Ads e da Meta (consentimento «publicidade»).",
        "Com o seu consentimento «medição de audiência», as etapas da compra são medidas no Google Analytics, e a compra paga (número da encomenda, bilhetes, montante) é enviada ao Google Analytics pelo nosso servidor de bilheteira, tal como um eventual reembolso. O Google Analytics nunca recebe o seu e-mail, o seu nome nem o seu telefone.",
        "Com o seu consentimento «publicidade», as etapas da compra e a compra paga são transmitidas ao Google Ads e à Meta juntamente com o seu endereço de e-mail com hash (transformado numa impressão digital ilegível, nunca em texto simples), para saber que anúncio levou à compra: a partir do seu navegador e, no caso da compra, também pelo nosso servidor de bilheteira à Meta, com o seu endereço IP e as informações do seu navegador.",
        "Sem o seu consentimento, nada é enviado à Google nem à Meta: a encomenda guarda apenas a origem da visita.",
      ],
    },
    {
      titre: "Quem tem acesso",
      paragraphes: [
        "As equipas da JPC EVENTS e, apenas na medida do necessário para o serviço: Brevo (envio de e-mails), Bunny Hunter (venda de bilhetes) e Stripe (pagamento), Google Analytics (medição de audiência, apenas com o seu consentimento), Google Ads, Meta e LinkedIn (medição dos nossos anúncios, apenas com o seu consentimento) e YouTube (vídeos). A Google, o YouTube, a Meta, o LinkedIn e a Stripe podem tratar dados fora da União Europeia, com as garantias previstas pelo RGPD (cláusulas contratuais-tipo ou Quadro de Privacidade de Dados UE-EUA). Os seus dados nunca são vendidos.",
      ],
    },
    {
      titre: "Durante quanto tempo os conservamos",
      paragraphes: [
        "Os dados de potenciais clientes e de subscritores são conservados durante 3 anos após o seu último contacto connosco; os dos expositores, durante a relação comercial e, depois, pelo tempo exigido pelas obrigações legais (nomeadamente contabilísticas).",
      ],
    },
  ],
  cookiesTitre: "Cookies",
  cookiesIntro:
    "Os cookies de medição de audiência e os cookies publicitários só são instalados com o seu consentimento, dado separadamente para cada uma destas duas finalidades no banner. Sem consentimento, o Google Tag Manager recebe um sinal de recusa e as respetivas etiquetas (Google Analytics, Google Ads, Meta, LinkedIn) não instalam nenhum cookie. O módulo de venda integrado na página Bilheteira não contém nenhuma etiqueta de medição nem de publicidade: recebe do site as suas escolhas e respeita-as. Os vídeos do site são disponibilizados pelo YouTube no modo de «privacidade melhorada» e iniciam-se automaticamente: o YouTube instala então os seus próprios cookies. O site guarda também no seu navegador algumas definições necessárias ao funcionamento do site.",
  entetes: ["Nome", "Instalado por", "Finalidade", "Duração", "Consentimento"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Medir a audiência do site (páginas vistas, fontes de visita)", duree: "13 meses", accord: "Sim (medição)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "Saber que anúncios lhe deram a conhecer o salão e medir as compras de bilhetes que deles resultam", duree: "90 dias a 13 meses", accord: "Sim (publicidade)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "Saber que anúncios lhe deram a conhecer o salão e medir as compras de bilhetes que deles resultam", duree: "3 meses", accord: "Sim (publicidade)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "Saber que anúncios nos permitiram dar-lhe a conhecer o salão", duree: "1 dia a 1 ano", accord: "Sim (publicidade)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Reproduzir os vídeos incorporados (reprodução automática)", duree: "Sessão a 6 meses", accord: "Não" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (armazenamento local)", but: "Memorizar a sua escolha sobre os cookies", duree: "6 meses", accord: "Não (necessário)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "Memorizar o idioma do site", duree: "Sessão", accord: "Não (necessário)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (armazenamento local)", but: "Memorizar o percurso escolhido (grande público ou profissional)", duree: "Até ser apagado", accord: "Não (necessário)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (armazenamento local)", but: "Não voltar a pedir o seu e-mail na apresentação para expositores", duree: "Até ser apagado", accord: "Não (necessário)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (armazenamento local)", but: "Guardar a sua estimativa de stand em curso", duree: "Até ser apagado", accord: "Não (necessário)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (armazenamento de sessão e, com o consentimento de publicidade, armazenamento local)", but: "Memorizar a origem da sua visita (ligação rastreada, anúncio), anexada a um pedido de orçamento ou a uma encomenda de bilhetes", duree: "A visita; 90 dias com o consentimento de publicidade", accord: "Não durante a visita; sim (publicidade) para além dela" },
  ],
  gerer: "Pode mudar de ideias a qualquer momento:",
  droitsTitre: "Os seus direitos",
  droits: [
    `Pode aceder aos seus dados, pedir a sua retificação ou apagamento, opor-se ao seu tratamento, pedir a limitação do tratamento ou a portabilidade dos dados e retirar o seu consentimento a qualquer momento. Escreva-nos para ${CONTACT}.`,
    "Se considerar que os seus direitos não são respeitados, pode apresentar uma reclamação à CNIL (cnil.fr), a autoridade francesa de proteção de dados.",
  ],
};

const IT: Contenu = {
  meta: "Informativa sulla privacy e sui cookie · Barbecue Expo",
  titre: "Privacy e cookie",
  maj: "Ultimo aggiornamento: 20 novembre 2026",
  intro:
    "Questa pagina spiega quali dati personali raccoglie il sito barbecue-expo.fr, per quali finalità, per quanto tempo vengono conservati e come può esercitare i suoi diritti.",
  blocs: [
    {
      titre: "Titolare del trattamento",
      paragraphes: [
        `JPC EVENTS, SAS di diritto francese con capitale sociale di 63.080 €, iscritta al RCS di Nanterre con il n. 825 256 902, organizzatrice di Barbecue Expo, Route de la Pyramide, 75012 Paris, Francia. Contatti: ${CONTACT} · +33 9 83 90 16 15.`,
      ],
    },
    {
      titre: "I dati che raccogliamo",
      liste: [
        "Newsletter e avviso di apertura della biglietteria: il suo indirizzo e-mail (base giuridica: il suo consenso, revocabile in qualsiasi momento tramite il link di disiscrizione).",
        "Modulo di contatto: nome, cognome, e-mail, telefono, società e messaggio (base giuridica: il nostro legittimo interesse a rispondere alla sua richiesta).",
        "Richiesta di preventivo espositore: identità, recapiti, indirizzo, società, numero SIRET e partita IVA (base giuridica: misure precontrattuali adottate su sua richiesta).",
        "Presentazione per espositori: l'indirizzo e-mail richiesto per mostrare i prezzi e comporre il suo stand (base giuridica: il suo consenso).",
        "Biglietteria: i biglietti si acquistano nel modulo di vendita Bunny Hunter (expo.jpc-events.com), integrato nella pagina Biglietteria. I suoi recapiti, i suoi biglietti e il suo pagamento (gestito da Stripe) vi vengono registrati per eseguire il suo ordine (base giuridica: il contratto). Le biglietterie ancora aperte su Weezevent applicano l'informativa sulla privacy di Weezevent.",
      ],
    },
    {
      titre: "Biglietteria: provenienza e misurazione degli acquisti",
      paragraphes: [
        "Il sito trasmette al modulo di vendita la provenienza della sua visita: i parametri di tracciamento (UTM) del link o dell'annuncio all'origine della visita, la pagina di arrivo e il sito di provenienza. Questi dati vengono registrati con il suo ordine, anche senza consenso ai cookie, per sapere quali campagne fanno vendere biglietti (base giuridica: il nostro legittimo interesse). Il sito trasmette al modulo di vendita anche le sue scelte sui cookie e, solo con il suo consenso, i relativi identificativi: quelli di Google Analytics (consenso «misurazione dell'audience») e quelli dei clic sui nostri annunci Google Ads e Meta (consenso «pubblicità»).",
        "Con il suo consenso «misurazione dell'audience», le fasi dell'acquisto vengono misurate in Google Analytics, e l'acquisto pagato (numero d'ordine, biglietti, importo) viene inviato a Google Analytics dal nostro server di biglietteria, così come un eventuale rimborso. Google Analytics non riceve mai il suo indirizzo e-mail, il suo nome né il suo numero di telefono.",
        "Con il suo consenso «pubblicità», le fasi dell'acquisto e l'acquisto pagato vengono trasmessi a Google Ads e a Meta insieme al suo indirizzo e-mail sottoposto a hash (trasformato in un'impronta illeggibile, mai in chiaro), per sapere quale annuncio ha portato all'acquisto: dal suo browser e, per l'acquisto, anche dal nostro server di biglietteria verso Meta, con il suo indirizzo IP e le informazioni del suo browser.",
        "Senza il suo consenso, nulla viene inviato a Google né a Meta: l'ordine conserva solo la provenienza della visita.",
      ],
    },
    {
      titre: "Chi vi ha accesso",
      paragraphes: [
        "Il personale di JPC EVENTS e, esclusivamente per le esigenze del servizio: Brevo (invio delle e-mail), Bunny Hunter (vendita dei biglietti) e Stripe (pagamento), Google Analytics (misurazione dell'audience, solo con il suo consenso), Google Ads, Meta e LinkedIn (misurazione dei nostri annunci, solo con il suo consenso) e YouTube (video). Google, YouTube, Meta, LinkedIn e Stripe possono trattare dati al di fuori dell'Unione europea, con le garanzie previste dal GDPR (clausole contrattuali tipo o quadro UE-USA per la protezione dei dati personali). I suoi dati non vengono mai venduti.",
      ],
    },
    {
      titre: "Per quanto tempo li conserviamo",
      paragraphes: [
        "I dati dei potenziali clienti e degli iscritti sono conservati per 3 anni dal suo ultimo contatto con noi; quelli degli espositori per la durata del rapporto commerciale e, successivamente, per il tempo richiesto dagli obblighi di legge (in particolare contabili).",
      ],
    },
  ],
  cookiesTitre: "Cookie",
  cookiesIntro:
    "I cookie di misurazione dell'audience e i cookie pubblicitari vengono installati solo con il suo consenso, espresso separatamente per ciascuna di queste due finalità nel banner. Senza consenso, Google Tag Manager riceve un segnale di rifiuto e i relativi tag (Google Analytics, Google Ads, Meta, LinkedIn) non installano alcun cookie. Il modulo di vendita integrato nella pagina Biglietteria non contiene alcun tag di misurazione né pubblicitario: riceve dal sito le sue scelte e le rispetta. I video del sito sono diffusi da YouTube in modalità di privacy avanzata e partono automaticamente: YouTube installa allora i propri cookie. Il sito conserva inoltre nel suo browser alcune impostazioni necessarie al funzionamento del sito.",
  entetes: ["Nome", "Installato da", "Finalità", "Durata", "Consenso"],
  cookies: [
    { nom: "_ga, _ga_*", qui: "Google Analytics", but: "Misurare l'audience del sito (pagine viste, fonti di visita)", duree: "13 mesi", accord: "Sì (misurazione)" },
    { nom: "_gcl_au, _gcl_aw, IDE…", qui: "Google Ads", but: "Capire quali annunci le hanno fatto conoscere il salone e misurare gli acquisti di biglietti che ne derivano", duree: "Da 90 giorni a 13 mesi", accord: "Sì (pubblicità)" },
    { nom: "_fbp, _fbc", qui: "Meta (Facebook, Instagram)", but: "Capire quali annunci le hanno fatto conoscere il salone e misurare gli acquisti di biglietti che ne derivano", duree: "3 mesi", accord: "Sì (pubblicità)" },
    { nom: "li_gc, li_fat_id, lidc, bcookie…", qui: "LinkedIn", but: "Capire quali annunci ci hanno permesso di farle conoscere il salone", duree: "Da 1 giorno a 1 anno", accord: "Sì (pubblicità)" },
    { nom: "YSC, VISITOR_INFO1_LIVE, VISITOR_PRIVACY_METADATA…", qui: "YouTube (Google)", but: "Riprodurre i video incorporati (riproduzione automatica)", duree: "Da sessione a 6 mesi", accord: "No" },
    { nom: "bbq-expo:cookies", qui: "barbecue-expo.fr (archiviazione locale)", but: "Ricordare la sua scelta sui cookie", duree: "6 mesi", accord: "No (necessario)" },
    { nom: "NEXT_LOCALE", qui: "barbecue-expo.fr", but: "Ricordare la lingua del sito", duree: "Sessione", accord: "No (necessario)" },
    { nom: "bbq-expo-audience", qui: "barbecue-expo.fr (archiviazione locale)", but: "Ricordare il percorso scelto (grande pubblico o professionisti)", duree: "Fino alla cancellazione", accord: "No (necessario)" },
    { nom: "bbq-expo:presentation-exposants:email", qui: "barbecue-expo.fr (archiviazione locale)", but: "Non richiedere di nuovo il suo indirizzo e-mail nella presentazione per espositori", duree: "Fino alla cancellazione", accord: "No (necessario)" },
    { nom: "bbq-estimator-v1, bbq-stand-v1", qui: "barbecue-expo.fr (archiviazione locale)", but: "Conservare la sua stima di stand in corso", duree: "Fino alla cancellazione", accord: "No (necessario)" },
    { nom: "bbq-expo:provenance", qui: "barbecue-expo.fr (archiviazione di sessione e, con il consenso alla pubblicità, archiviazione locale)", but: "Ricordare la provenienza della sua visita (link tracciato, annuncio), allegata a una richiesta di preventivo o a un ordine di biglietti", duree: "La visita; 90 giorni con il consenso alla pubblicità", accord: "No durante la visita; sì (pubblicità) oltre" },
  ],
  gerer: "Può cambiare idea in qualsiasi momento:",
  droitsTitre: "I suoi diritti",
  droits: [
    `Può accedere ai suoi dati, ottenerne la rettifica o la cancellazione, opporsi al loro trattamento, chiederne la limitazione o la portabilità e revocare il suo consenso in qualsiasi momento. Ci scriva a ${CONTACT}.`,
    "Se ritiene che i suoi diritti non siano rispettati, può proporre reclamo alla CNIL (cnil.fr), l'autorità francese per la protezione dei dati.",
  ],
};

const TEXTES: Record<string, Contenu> = { fr: FR, en: EN, es: ES, de: DE, nl: NL, pt: PT, it: IT };

/** Langue affichée : celle de l'URL si la page existe dans cette langue, sinon l'anglais. */
const langue = (locale: string) => (Object.hasOwn(TEXTES, locale) ? locale : "en");
const contenu = (locale: string) => TEXTES[langue(locale)];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = contenu(locale);
  return buildMetadata(locale, "/confidentialite", { title: c.meta, description: c.intro });
}

export default async function ConfidentialitePage() {
  const locale = await getLocale();
  const c = contenu(locale);

  return (
    <div className="bg-cream-50 text-ink-900 pt-32 md:pt-40 pb-20" lang={langue(locale)}>
      <article className="max-w-3xl mx-auto px-6 md:px-12">
        <p className="text-xs uppercase tracking-widest text-ink-500">{c.maj}</p>
        <h1 className="mt-4 text-5xl md:text-7xl leading-[0.95]" style={{ fontFamily: "SansPlomb-98, sans-serif" }}>
          {c.titre}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-700">{c.intro}</p>

        {c.blocs.map((b) => (
          <section key={b.titre} className="mt-12">
            <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "SansPlomb-98, sans-serif" }}>{b.titre}</h2>
            {b.paragraphes?.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink-700">{p}</p>
            ))}
            {b.liste && (
              <ul className="mt-4 list-disc pl-5 space-y-2 leading-relaxed text-ink-700">
                {b.liste.map((l) => <li key={l}>{l}</li>)}
              </ul>
            )}
          </section>
        ))}

        <section id="cookies" className="mt-12 scroll-mt-28">
          <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "SansPlomb-98, sans-serif" }}>{c.cookiesTitre}</h2>
          <p className="mt-4 leading-relaxed text-ink-700">{c.cookiesIntro}</p>
          <div className="mt-6 overflow-x-auto border border-ink-900/15">
            <table className="w-full text-sm text-left">
              <thead className="bg-ink-900/5">
                <tr>{c.entetes.map((e) => <th key={e} scope="col" className="px-3 py-2 font-semibold">{e}</th>)}</tr>
              </thead>
              <tbody>
                {c.cookies.map((k) => (
                  <tr key={k.nom} className="border-t border-ink-900/10 align-top">
                    <td className="px-3 py-2 font-mono text-xs break-all">{k.nom}</td>
                    <td className="px-3 py-2">{k.qui}</td>
                    <td className="px-3 py-2">{k.but}</td>
                    <td className="px-3 py-2 whitespace-nowrap">{k.duree}</td>
                    <td className="px-3 py-2">{k.accord}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-ink-700">
            {c.gerer} <BoutonCookies />
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "SansPlomb-98, sans-serif" }}>{c.droitsTitre}</h2>
          {c.droits.map((d) => <p key={d} className="mt-4 leading-relaxed text-ink-700">{d}</p>)}
        </section>
      </article>
    </div>
  );
}
