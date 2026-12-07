/**
 * Tests de la mesure de la billetterie (lib/module-billetterie.ts,
 * lib/consentement.ts) : lecture des cookies GA4 et publicitaires, contexte
 * transmis au module (accords, UTM), filtrage des messages, envois au
 * dataLayer et bascule des barres.
 *
 *   npm run test:mesure
 *
 * Sans dépendance : node:test, lancé par tsx (déjà dans le dépôt).
 * Test dans le navigateur avec un faux module : voir module-factice.html.
 */

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DUREE_COOKIES, analyserChoix } from "../../lib/consentement";
import {
  adresseModule,
  barreAffichee,
  barrePanierVisible,
  clientIdGA,
  configModule,
  construireContexte,
  donneesDuModule,
  lireCookie,
  lirePanier,
  moduleHorsEcran,
  poussesSuivi,
  sessionIdGA,
} from "../../lib/module-billetterie";
import type { Contact } from "../../lib/provenance";

const ORIGINE = "https://expo.jpc-events.com";
const HACHE = "a".repeat(64);

describe("adresse du module", () => {
  it("prend NEXT_PUBLIC_BH_TICKET_URL en priorité, sans ses paramètres", () => {
    assert.deepEqual(configModule(" https://expo.jpc-events.com/ticket/bbq-2027?embed=1#x ", "autre"), {
      url: "https://expo.jpc-events.com/ticket/bbq-2027",
      origine: ORIGINE,
    });
  });
  it("sinon le slug, sur expo.jpc-events.com", () => {
    assert.deepEqual(configModule(undefined, "barbecue-expo-2027"), {
      url: "https://expo.jpc-events.com/ticket/barbecue-expo-2027",
      origine: ORIGINE,
    });
    assert.deepEqual(configModule("", "x y"), { url: "https://expo.jpc-events.com/ticket/x%20y", origine: ORIGINE });
  });
  it("rien sans adresse ni slug, ni pour une adresse invalide ou en http hors local", () => {
    assert.equal(configModule(undefined, null), null);
    assert.equal(configModule("pas une adresse", null), null);
    assert.equal(configModule("http://expo.jpc-events.com/ticket/x", null), null);
    assert.equal(configModule("javascript:alert(1)", null), null);
    assert.equal(configModule("http://127.0.0.1:4711/module-factice.html", null)?.origine, "http://127.0.0.1:4711");
  });
  it("paramètres de l'iframe : embed, origin, locale fr-FR ou en, color, theme", () => {
    const config = configModule(undefined, "bbq")!;
    const u = new URL(adresseModule(config, { origineSite: "https://www.barbecue-expo.fr", locale: "fr", couleur: "#F4AD3C", theme: "light" }));
    assert.equal(u.origin + u.pathname, "https://expo.jpc-events.com/ticket/bbq");
    assert.equal(u.searchParams.get("embed"), "1");
    assert.equal(u.searchParams.get("origin"), "https://www.barbecue-expo.fr");
    assert.equal(u.searchParams.get("locale"), "fr-FR");
    assert.equal(u.searchParams.get("color"), "F4AD3C");
    assert.equal(u.searchParams.get("theme"), "light");
    assert.equal(u.searchParams.get("title"), "0");
    for (const l of ["en", "de", "es", "it", "nl", "pt"]) {
      const v = new URL(adresseModule(config, { origineSite: "https://x.fr", locale: l, couleur: "F4AD3C", theme: "dark" }));
      assert.equal(v.searchParams.get("locale"), "en");
      assert.equal(v.searchParams.get("theme"), "dark");
    }
    assert.equal(u.searchParams.get("w"), null);
  });
  it("lien de diffusion : ?w=<jeton> (page Masterclasses)", () => {
    const config = { ...configModule(undefined, "bbq")!, lien: "abc123" };
    const u = new URL(adresseModule(config, { origineSite: "https://x.fr", locale: "fr", couleur: "F4AD3C", theme: "light" }));
    assert.equal(u.searchParams.get("w"), "abc123");
    assert.equal(u.searchParams.get("embed"), "1");
  });
});

describe("cookies", () => {
  const cookies = "a=1; _ga=GA1.1.123456789.1700000000; _ga_YBVVEXBHWM=GS2.1.s1763550000$o4$g1$t1763550100$j60$l0$h0;_fbp=fb.1.1700000000000.42; _gcl_aw=GCL.1700000000.Cj0KCQ%3D; vide=";
  it("lit un cookie, décodé, quelle que soit l'écriture du séparateur", () => {
    assert.equal(lireCookie(cookies, "_fbp"), "fb.1.1700000000000.42");
    assert.equal(lireCookie(cookies, "_gcl_aw"), "GCL.1700000000.Cj0KCQ=");
    assert.equal(lireCookie(cookies, "_ga"), "GA1.1.123456789.1700000000");
    assert.equal(lireCookie(cookies, "vide"), undefined);
    assert.equal(lireCookie(cookies, "_fbc"), undefined);
    assert.equal(lireCookie("", "_ga"), undefined);
  });
  it("client_id GA4 depuis _ga", () => {
    assert.equal(clientIdGA("GA1.1.123456789.1700000000"), "123456789.1700000000");
    assert.equal(clientIdGA("GA1.2.987.654"), "987.654");
    assert.equal(clientIdGA("GA1.1.abc.1700000000"), null);
    assert.equal(clientIdGA("1.2.3"), null);
    assert.equal(clientIdGA(undefined), null);
  });
  it("session_id GA4 depuis _ga_<ID>, ancien (GS1) et nouveau (GS2) format", () => {
    assert.equal(sessionIdGA("GS1.1.1700000000.3.1.1700000500.0.0.0"), "1700000000");
    assert.equal(sessionIdGA("GS2.1.s1763550000$o4$g1$t1763550100$j60$l0$h0"), "1763550000");
    assert.equal(sessionIdGA("GS2.1.o4$s1763550000$g1"), "1763550000");
    assert.equal(sessionIdGA("GS3.1.s1"), null);
    assert.equal(sessionIdGA("GS1.1.abc"), null);
    assert.equal(sessionIdGA(undefined), null);
  });
});

describe("choix cookies (bbq-expo:cookies)", () => {
  const maintenant = 1_800_000_000_000;
  it("format actuel, ancien format, expiré, illisible", () => {
    assert.deepEqual(analyserChoix(JSON.stringify({ mesure: true, pub: false, date: maintenant - 1000 }), maintenant), { mesure: true, pub: false });
    assert.deepEqual(analyserChoix(JSON.stringify({ choix: "accepte", date: maintenant }), maintenant), { mesure: true, pub: true });
    assert.deepEqual(analyserChoix(JSON.stringify({ choix: "refuse", date: maintenant }), maintenant), { mesure: false, pub: false });
    assert.equal(analyserChoix(JSON.stringify({ mesure: true, pub: true, date: maintenant - DUREE_COOKIES - 1 }), maintenant), null);
    assert.equal(analyserChoix(JSON.stringify({ mesure: true, pub: true }), maintenant), null);
    assert.equal(analyserChoix("{oups", maintenant), null);
    assert.equal(analyserChoix(null, maintenant), null);
  });
});

describe("contexte transmis au module", () => {
  const cookies =
    "_ga=GA1.1.111.222; _ga_YBVVEXBHWM=GS1.1.1700000000.1.1.1700000001.0.0.0; _gcl_aw=GCL.1700000000.GCLIDCOOKIE; _fbp=fb.1.1.42; _fbc=fb.1.1.FBCLID";
  const contact: Contact = {
    at: "2026-11-19T10:00:00.000Z",
    utm_source: "meta",
    utm_medium: "paid_social",
    utm_campaign: "billetterie-2027",
    utm_content: "video-a",
    gclid: "GCLID",
    fbclid: "FBCLID",
    landing_page: "/billetterie",
    referrer: "https://l.facebook.com/",
  };
  const site = "https://www.barbecue-expo.fr";

  it("sans accord : ni identifiant GA4 ni identifiant de clic, mais les UTM et la page d'arrivée", () => {
    const c = construireContexte({ choix: { mesure: false, pub: false }, cookies, contact, origineSite: site });
    assert.deepEqual(c, {
      type: "jpc-ticketing:context",
      consent: { analytics: false, ads: false },
      ga: null,
      click_ids: {},
      utm: { source: "meta", medium: "paid_social", campaign: "billetterie-2027", content: "video-a" },
      landing_page: "https://www.barbecue-expo.fr/billetterie",
      referrer: "https://l.facebook.com/",
    });
  });
  it("accord mesure seul : client_id et session_id GA4, pas d'identifiant de clic", () => {
    const c = construireContexte({ choix: { mesure: true, pub: false }, cookies, contact, origineSite: site });
    assert.deepEqual(c.ga, { client_id: "111.222", session_id: "1700000000" });
    assert.deepEqual(c.click_ids, {});
  });
  it("accord publicité seul : gclid, _gcl_aw, fbclid, _fbp, _fbc, pas d'identifiant GA4", () => {
    const c = construireContexte({ choix: { mesure: false, pub: true }, cookies, contact, origineSite: site });
    assert.equal(c.ga, null);
    assert.deepEqual(c.click_ids, {
      gclid: "GCLID",
      gcl_aw: "GCL.1700000000.GCLIDCOOKIE",
      fbclid: "FBCLID",
      fbp: "fb.1.1.42",
      fbc: "fb.1.1.FBCLID",
    });
  });
  it("accord mesure sans cookie de session GA4 : le client_id part quand même (session vide)", () => {
    const c = construireContexte({ choix: { mesure: true, pub: true }, cookies: "_ga=GA1.1.111.222", contact: null, origineSite: site });
    assert.deepEqual(c.ga, { client_id: "111.222", session_id: "" });
    assert.deepEqual(c.utm, {});
    assert.equal("landing_page" in c, false);
    assert.equal("referrer" in c, false);
  });
});

describe("messages du module", () => {
  const fenetre = {};
  const message = (data: unknown, source: unknown = fenetre, origin = ORIGINE) => ({ source, origin, data });

  it("n'accepte que CETTE iframe, l'origine du module et les messages jpc-ticketing:*", () => {
    assert.ok(donneesDuModule(message({ type: "jpc-ticketing:resize", height: 900 }), fenetre, ORIGINE));
    assert.equal(donneesDuModule(message({ type: "jpc-ticketing:resize" }, {}), fenetre, ORIGINE), null);
    assert.equal(donneesDuModule(message({ type: "jpc-ticketing:resize" }, fenetre, "https://evil.example"), fenetre, ORIGINE), null);
    assert.equal(donneesDuModule(message({ type: "jpc-ticketing:resize" }, fenetre, "https://expo.jpc-events.com.evil.example"), fenetre, ORIGINE), null);
    assert.equal(donneesDuModule(message({ type: "jpc-ticketing:resize" }, null), null, ORIGINE), null);
    assert.equal(donneesDuModule(message({ type: "autre" }), fenetre, ORIGINE), null);
    assert.equal(donneesDuModule(message("jpc-ticketing:resize"), fenetre, ORIGINE), null);
    assert.equal(donneesDuModule(message([1]), fenetre, ORIGINE), null);
    assert.equal(donneesDuModule(message(null), fenetre, ORIGINE), null);
  });
});

describe("jpc-ticketing:track → dataLayer", () => {
  const ecommerce = {
    currency: "EUR",
    value: 36,
    tax: 6,
    items: [{ item_id: "journee", item_name: "Journée", item_category: "Grand public", item_variant: "early-bird", price: 18, quantity: 2 }],
  };

  it("événement e-commerce : { ecommerce: null } d'abord, puis l'événement complet", () => {
    const pousses = poussesSuivi({
      type: "jpc-ticketing:track",
      event: "add_to_cart",
      event_id: "e-1",
      ticketing: "bbq-2027",
      ecommerce,
      params: { pass: "grand-public" },
    });
    assert.deepEqual(pousses, [
      { ecommerce: null },
      { event: "add_to_cart", event_id: "e-1", ticketing: "bbq-2027", ecommerce, user_data: undefined, pass: "grand-public" },
    ]);
  });
  it("sans ecommerce : un seul envoi, qui efface ecommerce et user_data précédents", () => {
    const pousses = poussesSuivi({
      type: "jpc-ticketing:track",
      event: "ticket_details",
      event_id: "e-2",
      ticketing: "bbq-2027",
      params: { tranche_age: "25-34", departement: "75" },
    });
    assert.equal(pousses.length, 1);
    assert.deepEqual(pousses[0], {
      event: "ticket_details",
      event_id: "e-2",
      ticketing: "bbq-2027",
      ecommerce: undefined,
      user_data: undefined,
      tranche_age: "25-34",
      departement: "75",
    });
    assert.ok("ecommerce" in pousses[0] && "user_data" in pousses[0]);
  });
  it("user_data : seulement l'e-mail haché SHA-256, jamais autre chose", () => {
    const base = { event: "ticket_email", event_id: "e-3", ticketing: "bbq-2027" };
    assert.deepEqual(poussesSuivi({ ...base, user_data: { sha256_email_address: HACHE, email: "x@y.fr" } })[0].user_data, { sha256_email_address: HACHE });
    assert.equal(poussesSuivi({ ...base, user_data: { sha256_email_address: "jean@exemple.fr" } })[0].user_data, undefined);
    assert.equal(poussesSuivi({ ...base, user_data: { sha256_email_address: HACHE.toUpperCase() } })[0].user_data, undefined);
  });
  it("params : clés réservées, noms invalides, objets et e-mails en clair écartés", () => {
    const [e] = poussesSuivi({
      event: "purchase",
      event_id: "purchase-42",
      ticketing: "bbq-2027",
      params: {
        event: "gtm.js",
        event_id: "autre",
        ticketing: "autre",
        ecommerce: "x",
        user_data: "x",
        "gtm.uniqueEventId": 1,
        "nom avec espace": 1,
        objet: { a: 1 },
        infini: Infinity,
        email: "jean.dupont@exemple.fr",
        nombre: 3,
        vrai: true,
        long: "x".repeat(150),
      },
    });
    assert.deepEqual(e, {
      event: "purchase",
      event_id: "purchase-42",
      ticketing: "bbq-2027",
      ecommerce: undefined,
      user_data: undefined,
      nombre: 3,
      vrai: true,
      long: "x".repeat(100),
    });
  });
  it("message invalide : rien n'est poussé", () => {
    assert.deepEqual(poussesSuivi({ event: "gtm.js", event_id: "1", ticketing: "t" }), []);
    assert.deepEqual(poussesSuivi({ event: "Purchase", event_id: "1", ticketing: "t" }), []);
    assert.deepEqual(poussesSuivi({ event: "purchase", event_id: "", ticketing: "t" }), []);
    assert.deepEqual(poussesSuivi({ event: "purchase", event_id: "1" }), []);
    assert.deepEqual(poussesSuivi({ event_id: "1", ticketing: "t" }), []);
  });
});

describe("barres en bas de l'écran mobile", () => {
  const panier = (count: number) =>
    lirePanier({ type: "jpc-ticketing:cart", count, total: "36,00 €", summary: "2 billets", label: "Continuer", disabled: false, ctaTop: 500, ctaBottom: 548 });

  it("lit le panier du module sans faire confiance aux types", () => {
    assert.deepEqual(lirePanier({ count: "3", total: 12, disabled: "oui", ctaTop: NaN }), {
      count: 0,
      total: "",
      summary: "",
      label: "",
      disabled: false,
      ctaTop: 0,
      ctaBottom: 0,
    });
    assert.equal(lirePanier({ count: 2.7 }).count, 2);
    assert.equal(lirePanier({ count: -1 }).count, 0);
  });
  it("barre du site tant que le panier est vide, barre panier dès le premier billet", () => {
    assert.equal(barreAffichee(null), "site");
    assert.equal(barreAffichee(panier(0)), "site");
    assert.equal(barreAffichee(panier(1)), "panier");
    assert.equal(barreAffichee(panier(0)), "site");
    // Une fois un billet ajouté, la barre du site ne revient plus (étapes e-mail et paiement).
    assert.equal(barreAffichee(panier(0), true), "aucune");
    assert.equal(barreAffichee(null, true), "aucune");
    assert.equal(barreAffichee(panier(2), true), "panier");
  });
  it("barre panier cachée quand le bouton du module est à l'écran, visible sinon", () => {
    const ecran = 800;
    // Haut du module à 100 px : bouton entre 600 et 648, à l'écran.
    assert.equal(barrePanierVisible(panier(2), { top: 100, bottom: 1300 }, ecran), false);
    // Bouton sous la barre (top + ctaTop ≥ écran − barre).
    assert.equal(barrePanierVisible(panier(2), { top: 300, bottom: 1500 }, ecran), true);
    // Bouton passé au-dessus de l'écran.
    assert.equal(barrePanierVisible(panier(2), { top: -600, bottom: 600 }, ecran), true);
    // Module entièrement hors de l'écran : la barre panier remplace celle du site.
    assert.equal(barrePanierVisible(panier(2), { top: 900, bottom: 2100 }, ecran), true);
    assert.equal(barrePanierVisible(panier(2), { top: -1300, bottom: -100 }, ecran), true);
    // Panier vide : jamais.
    assert.equal(barrePanierVisible(panier(0), { top: 300, bottom: 1500 }, ecran), false);
    assert.equal(barrePanierVisible(null, { top: 300, bottom: 1500 }, ecran), false);
  });
  it("module hors de l'écran (le bouton de la barre y ramène)", () => {
    assert.equal(moduleHorsEcran({ top: 900, bottom: 2000 }, 800), true);
    assert.equal(moduleHorsEcran({ top: -1200, bottom: 0 }, 800), true);
    assert.equal(moduleHorsEcran({ top: 100, bottom: 1200 }, 800), false);
  });
});
