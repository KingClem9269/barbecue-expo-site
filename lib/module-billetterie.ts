/**
 * Module de vente Bunny Hunter intégré à /billetterie (iframe) : son adresse,
 * les messages échangés avec lui et le contexte de mesure qu'on lui transmet.
 * Spécification : dossiers/tracking-billetterie/demande-pierre.md (sections 2,
 * 3, 4 et 6). Référence côté module : buildEmbedSnippet (bunnyhunters,
 * src/lib/ticketing/embed.ts).
 *
 * Module → site : jpc-ticketing:resize, :scroll-top, :cart, :track.
 * Site → module : jpc-ticketing:context, :action.
 *
 * Fonctions pures (sans window) : testées par scripts/test-mesure/. Le
 * composant qui s'en sert : components/billetterie/pass/ModuleBunnyHunter.tsx.
 */

import type { Choix } from "./consentement";
import type { Contact } from "./provenance";
import { SALON } from "./salon";

export const ORIGINE_BUNNY_HUNTER = "https://expo.jpc-events.com";

export const MESSAGE = {
  resize: "jpc-ticketing:resize",
  scrollTop: "jpc-ticketing:scroll-top",
  cart: "jpc-ticketing:cart",
  track: "jpc-ticketing:track",
  action: "jpc-ticketing:action",
  context: "jpc-ticketing:context",
} as const;

/** Flux GA4 du site (chargé par GTM) : son cookie de session est _ga_<ID sans « G- »>. */
export const ID_GA4 = "G-YBVVEXBHWM";

// ─── Adresse du module ──────────────────────────────────────────────────────

/**
 * Adresse du module (sans paramètres), origine attendue de ses messages et, en
 * option, le jeton d'un lien de diffusion Bunny Hunter (?w=…) : le module ne
 * propose alors que les tarifs de ce lien (ex. « Masterclass »).
 */
export type ConfigModule = { url: string; origine: string; lien?: string };

/**
 * NEXT_PUBLIC_BH_TICKET_URL si elle est posée (aperçu, module de test, version
 * de Bunny Hunter avant fusion), sinon https://expo.jpc-events.com/ticket/<slug>.
 * null tant qu'aucune des deux n'est connue. L'origine des messages acceptés
 * est celle de cette adresse : https://expo.jpc-events.com en production.
 */
export function configModule(adresse: string | undefined, slug: string | null): ConfigModule | null {
  const brute = adresse?.trim() || (slug ? `${ORIGINE_BUNNY_HUNTER}/ticket/${encodeURIComponent(slug)}` : "");
  if (!brute) return null;
  try {
    const u = new URL(brute);
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
    if (u.protocol !== "https:" && !(local && u.protocol === "http:")) return null;
    u.search = "";
    u.hash = "";
    return { url: u.toString(), origine: u.origin };
  } catch {
    return null;
  }
}

export const MODULE_BILLETTERIE = configModule(process.env.NEXT_PUBLIC_BH_TICKET_URL, SALON.billetterieSlug);

/** Le module des visiteurs professionnels (/billetterie/pro-b2b). */
export const MODULE_BILLETTERIE_PRO = configModule(process.env.NEXT_PUBLIC_BH_TICKET_PRO_URL, SALON.billetterieProSlug);

/**
 * Adresse de l'iframe : ?embed=1&origin=…&locale=fr-FR|en&color=RRGGBB&theme=light|dark&title=0
 * (+ &w=<jeton> pour un lien de diffusion).
 * Le module n'existe qu'en français et en anglais : anglais pour les autres langues du site.
 */
export function adresseModule(
  config: ConfigModule,
  o: { origineSite: string; locale: string; couleur: string; theme: "light" | "dark" },
): string {
  const u = new URL(config.url);
  u.searchParams.set("embed", "1");
  u.searchParams.set("origin", o.origineSite);
  u.searchParams.set("locale", o.locale === "fr" ? "fr-FR" : "en");
  u.searchParams.set("color", o.couleur.replace("#", ""));
  u.searchParams.set("theme", o.theme);
  // Sans le titre de la billetterie : le bandeau « Vos billets » du site le remplace.
  u.searchParams.set("title", "0");
  if (config.lien) u.searchParams.set("w", config.lien);
  return u.toString();
}

// ─── Cookies GA4, Google Ads et Meta ────────────────────────────────────────

/** Valeur d'un cookie dans document.cookie, ou undefined. */
export function lireCookie(cookies: string, nom: string): string | undefined {
  for (const morceau of cookies.split(";")) {
    const i = morceau.indexOf("=");
    if (i < 0 || morceau.slice(0, i).trim() !== nom) continue;
    const brut = morceau.slice(i + 1).trim();
    let v = brut;
    try {
      v = decodeURIComponent(brut);
    } catch {
      /* valeur non encodée */
    }
    return v ? v.slice(0, 300) : undefined;
  }
  return undefined;
}

/** client_id GA4 du cookie _ga : GA1.1.123456789.1700000000 → 123456789.1700000000. */
export function clientIdGA(ga: string | undefined): string | null {
  const p = ga?.split(".") ?? [];
  if (p.length < 4 || !/^GA\d+$/.test(p[0])) return null;
  const id = p.slice(-2).join(".");
  return /^\d+\.\d+$/.test(id) ? id : null;
}

/**
 * session_id GA4 du cookie _ga_<ID>, dans ses deux formats :
 * GS1.1.1700000000.3.1.1700000500.0.0.0 et GS2.1.s1700000000$o3$g1$t1700000500$j0$l0$h0.
 */
export function sessionIdGA(gs: string | undefined): string | null {
  const p = gs?.split(".") ?? [];
  if (p[0] === "GS1") return /^\d+$/.test(p[2] ?? "") ? p[2] : null;
  if (p[0] === "GS2") {
    const s = p.slice(2).join(".").split("$").find((t) => /^s\d+$/.test(t));
    return s ? s.slice(1) : null;
  }
  return null;
}

// ─── Contexte transmis au module ────────────────────────────────────────────

export type ContexteModule = {
  type: typeof MESSAGE.context;
  consent: { analytics: boolean; ads: boolean };
  /** seulement avec l'accord mesure */
  ga: { client_id: string; session_id: string } | null;
  /** seulement avec l'accord publicité */
  click_ids: { gclid?: string; gcl_aw?: string; fbclid?: string; fbp?: string; fbc?: string };
  /** toujours : une commande sans accord cookies porte quand même sa provenance */
  utm: { source?: string; medium?: string; campaign?: string; term?: string; content?: string };
  landing_page?: string;
  referrer?: string;
};

/** Retire les champs vides (le module reçoit des objets sans clés undefined). */
function compact<T extends Record<string, string | undefined>>(o: T): Partial<T> {
  const r: Partial<T> = {};
  for (const [k, v] of Object.entries(o)) if (v) (r as Record<string, string>)[k] = v;
  return r;
}

/**
 * Le contexte de la visite pour le module : accords, identifiants GA4 (accord
 * mesure), identifiants de clic Google Ads et Meta (accord publicité), UTM, page
 * d'arrivée et site d'origine (toujours).
 *
 * @param cookies document.cookie
 * @param contact provenance de la visite (lib/provenance.ts, dernierContact())
 * @param origineSite https://www.barbecue-expo.fr : la page d'arrivée est gardée sans paramètres
 */
export function construireContexte(e: {
  choix: Choix;
  cookies: string;
  contact: Contact | null;
  origineSite: string;
}): ContexteModule {
  const { choix, cookies, contact } = e;
  const clientId = choix.mesure ? clientIdGA(lireCookie(cookies, "_ga")) : null;
  const sessionId = choix.mesure ? sessionIdGA(lireCookie(cookies, `_ga_${ID_GA4.replace(/^G-/, "")}`)) : null;
  const page = contact?.landing_page;
  return {
    type: MESSAGE.context,
    consent: { analytics: choix.mesure, ads: choix.pub },
    // Le client_id suffit au serveur pour l'achat GA4 ; la session est un plus (cookie
    // _ga_<flux> absent si la balise Google de GTM vise un autre flux, ou pas encore posé).
    ga: clientId ? { client_id: clientId, session_id: sessionId ?? "" } : null,
    click_ids: choix.pub
      ? compact({
          gclid: contact?.gclid,
          gcl_aw: lireCookie(cookies, "_gcl_aw"),
          fbclid: contact?.fbclid,
          fbp: lireCookie(cookies, "_fbp"),
          fbc: lireCookie(cookies, "_fbc"),
        })
      : {},
    utm: compact({
      source: contact?.utm_source,
      medium: contact?.utm_medium,
      campaign: contact?.utm_campaign,
      term: contact?.utm_term,
      content: contact?.utm_content,
    }),
    ...compact({
      landing_page: page ? (page.startsWith("/") ? `${e.origineSite}${page}` : page) : undefined,
      referrer: contact?.referrer,
    }),
  };
}

// ─── Messages du module ─────────────────────────────────────────────────────

/**
 * Les données d'un message du module, ou null s'il ne vient pas de CETTE
 * iframe (e.source) et de son origine (e.origin), ou n'est pas un message
 * jpc-ticketing:*.
 */
export function donneesDuModule(
  e: { source: unknown; origin: string; data: unknown },
  fenetreModule: unknown,
  origine: string,
): (Record<string, unknown> & { type: string }) | null {
  if (!fenetreModule || e.source !== fenetreModule || e.origin !== origine) return null;
  const d = e.data;
  if (!d || typeof d !== "object" || Array.isArray(d)) return null;
  const type = (d as { type?: unknown }).type;
  if (typeof type !== "string" || !type.startsWith("jpc-ticketing:")) return null;
  return d as Record<string, unknown> & { type: string };
}

const estObjet = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Noms d'événements GA4 (jamais « gtm.* », réservé à GTM). */
const NOM_EVENEMENT = /^[a-z][a-z0-9_]{0,39}$/;
const NOM_PARAMETRE = /^[A-Za-z][A-Za-z0-9_]{0,39}$/;
const CLES_RESERVEES = new Set(["event", "event_id", "ticketing", "ecommerce", "user_data"]);
/** Jamais d'e-mail en clair vers GTM : un paramètre qui en contient un est écarté. */
const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/;

/**
 * Ce que le site pousse dans le dataLayer pour un jpc-ticketing:track :
 * `{ ecommerce: null }` d'abord si l'événement a un `ecommerce`, puis
 * `{ event, event_id, ticketing, ecommerce, user_data, ...params }`.
 * ecommerce et user_data sont toujours présents (undefined s'ils manquent) pour
 * effacer ceux de l'événement précédent dans le modèle de données de GTM.
 * Message invalide : rien.
 */
export function poussesSuivi(d: Record<string, unknown>): Record<string, unknown>[] {
  const { event, event_id, ticketing, ecommerce, user_data, params } = d;
  if (typeof event !== "string" || !NOM_EVENEMENT.test(event)) return [];
  if (typeof event_id !== "string" || !event_id || event_id.length > 100) return [];
  if (typeof ticketing !== "string" || !ticketing || ticketing.length > 100) return [];
  const ecom = estObjet(ecommerce) ? ecommerce : undefined;
  const hache = estObjet(user_data) ? user_data.sha256_email_address : undefined;
  const donneesUtilisateur =
    typeof hache === "string" && /^[a-f0-9]{64}$/.test(hache) ? { sha256_email_address: hache } : undefined;
  const autres: Record<string, string | number | boolean> = {};
  if (estObjet(params)) {
    for (const [k, v] of Object.entries(params)) {
      if (CLES_RESERVEES.has(k) || !NOM_PARAMETRE.test(k)) continue;
      if (typeof v === "string" && !EMAIL.test(v)) autres[k] = v.slice(0, 100);
      else if (typeof v === "boolean" || (typeof v === "number" && Number.isFinite(v))) autres[k] = v;
    }
  }
  const evenement = { event, event_id, ticketing, ecommerce: ecom, user_data: donneesUtilisateur, ...autres };
  return ecom ? [{ ecommerce: null }, evenement] : [evenement];
}

/** État du panier du module (jpc-ticketing:cart), pour la barre panier mobile du site. */
export type EtatPanier = {
  count: number;
  /** « 36,00 € » */
  total: string;
  /** « 3 billets » */
  summary: string;
  /** « Continuer », « Continuer vers le paiement »… */
  label: string;
  disabled: boolean;
  /** position du bouton d'action du module, depuis le haut de l'iframe */
  ctaTop: number;
  ctaBottom: number;
};

export function lirePanier(d: Record<string, unknown>): EtatPanier {
  const nombre = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
  const texte = (v: unknown) => (typeof v === "string" ? v.slice(0, 80) : "");
  return {
    count: Math.max(0, Math.floor(nombre(d.count))),
    total: texte(d.total),
    summary: texte(d.summary),
    label: texte(d.label),
    disabled: d.disabled === true,
    ctaTop: nombre(d.ctaTop),
    ctaBottom: nombre(d.ctaBottom),
  };
}

/**
 * Une seule barre en bas de l'écran mobile : celle du site tant qu'aucun
 * billet n'a été ajouté, puis celle du module. Une fois un billet ajouté, la
 * barre du site ne revient plus, même quand le module annonce un panier vide
 * (étapes e-mail et paiement) : le module garde alors ses propres boutons.
 */
export function barreAffichee(panier: EtatPanier | null, billetDejaAjoute = false): "site" | "panier" | "aucune" {
  if (panier && panier.count > 0) return "panier";
  return billetDejaAjoute ? "aucune" : "site";
}

/** Hauteur de la barre collée en bas de l'écran (px). */
export const HAUTEUR_BARRE = 80;

/** Vrai si l'iframe est entièrement au-dessus de l'écran ou sous la barre. */
export function moduleHorsEcran(cadre: { top: number; bottom: number }, hauteurEcran: number): boolean {
  return cadre.bottom <= 0 || cadre.top >= hauteurEcran - HAUTEUR_BARRE;
}

/**
 * La barre panier s'affiche (panier non vide) tant que le bouton d'action du
 * module n'est pas à l'écran. Contrairement au script d'intégration générique,
 * elle reste aussi quand le module est hors de l'écran : elle remplace alors la
 * barre du site, qui y menait.
 */
export function barrePanierVisible(
  panier: EtatPanier | null,
  cadre: { top: number; bottom: number },
  hauteurEcran: number,
): boolean {
  if (!panier || panier.count <= 0) return false;
  const boutonVisible =
    cadre.top + panier.ctaTop < hauteurEcran - HAUTEUR_BARRE && cadre.top + panier.ctaBottom > 0;
  return !boutonVisible;
}
