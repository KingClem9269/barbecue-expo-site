"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { Lock } from "lucide-react";
import { EVENEMENT_COOKIES, choixActuel } from "@/lib/consentement";
import { pousser } from "@/lib/mesure";
import {
  MESSAGE,
  adresseModule,
  construireContexte,
  donneesDuModule,
  lirePanier,
  poussesSuivi,
  type ConfigModule,
} from "@/lib/module-billetterie";
import { dernierContact } from "@/lib/provenance";
import { alignerCadreModule, enregistrerModule, majPanier, signalerMiseEnPage } from "./panierModule";

/**
 * Le module de vente Bunny Hunter, en iframe dans la colonne de vente de
 * /billetterie (à la place du module factice), quand la vente est ouverte ou
 * en aperçu. Refait en React ce que fait le script d'intégration du module
 * (buildEmbedSnippet) :
 *  - hauteur automatique (jpc-ticketing:resize) et, sur mobile, bandeau du cadre
 *    ramené juste sous la navigation à chaque changement d'étape
 *    (jpc-ticketing:scroll-top), quelle que soit la position de départ, et refait
 *    après le changement de hauteur qui suit l'étape ; jamais au premier
 *    affichage du module (la page ne saute pas quand il se charge) ;
 *  - paiement (resize avec fit: "viewport") : l'iframe est limitée à l'écran et
 *    le module défile dedans, pour que les fenêtres de Stripe (3-D Secure, Link)
 *    tiennent dans la partie visible ; le bandeau cookies, s'il est encore là,
 *    s'efface le temps de cette fenêtre (il en cachait le bas, bouton « Valider »
 *    de la banque compris) et revient ensuite : aucun choix n'est enregistré ;
 *  - intercalaires « Grand public » / « Professionnels » posés sur le cadre
 *    (`onglets`, facultatif) : ils mènent d'une billetterie à l'autre ;
 *  - cadre jaune et bandeau « Vos billets · Paiement sécurisé » pour attirer
 *    l'œil ; sur ordinateur, le cadre reste collé sous la navigation s'il tient
 *    dans l'écran ; plus haut que l'écran, il défile avec la page jusqu'à ce que
 *    son bas soit visible, puis reste collé en bas (jamais de défilement dans
 *    le cadre) ;
 *  - panier (jpc-ticketing:cart) transmis à la barre collée en bas de l'écran
 *    mobile (BarresBillets.tsx), qui renvoie jpc-ticketing:action ;
 *  - mesure : chaque jpc-ticketing:track est poussé dans le dataLayer (GTM) ;
 *    le contexte de la visite (accords, identifiants GA4 et publicitaires
 *    selon les accords, UTM) part au module au chargement de l'iframe, à
 *    chaque choix cookies et dès qu'il change.
 * Seuls les messages de CETTE iframe et de l'origine du module sont lus ; nos
 * messages ne partent que vers cette origine.
 */

/** Couleur principale du module : le jaune du site (--color-jaune). */
const COULEUR = "#F4AD3C";
/** Navigation fixe + marge (scroll-mt-24) : au-dessus, le haut du module est caché. */
const HAUT = 96;
/** Haut du cadre collant sous la navigation fixe (px), et marge sous le cadre. */
const HAUT_COLLANT = 100;
const MARGE_BAS = 8;
const HAUTEUR_INITIALE = 640;
/** Après une remontée, les changements de hauteur de ce délai la refont. */
const DELAI_REMONTEE = 1500;
/** Paiement : hauteur minimale de l'iframe limitée à l'écran. */
const HAUTEUR_MIN_PAIEMENT = 420;

/**
 * Fenêtre de paiement (3-D Secure, Link) ouverte dans le module : le bandeau
 * cookies s'efface tant que <html> porte data-fenetre-paiement (Consentement.tsx).
 */
function signalerFenetrePaiement(ouverte: boolean) {
  const html = document.documentElement;
  if (ouverte) html.setAttribute("data-fenetre-paiement", "");
  else html.removeAttribute("data-fenetre-paiement");
}

const sansAbonnement = () => () => {};

export default function ModuleBunnyHunter({
  config,
  titre,
  securise,
  onglets,
}: {
  config: ConfigModule;
  titre: string;
  securise: string;
  /** intercalaires posés au-dessus du cadre (OngletsPublic) */
  onglets?: ReactNode;
}) {
  const locale = useLocale();
  // L'origine du site (production, préversion, local) n'est connue que dans le
  // navigateur : l'iframe est posée après l'hydratation.
  const origineSite = useSyncExternalStore(sansAbonnement, () => window.location.origin, () => null);
  const [hauteur, setHauteur] = useState(HAUTEUR_INITIALE);
  const ref = useRef<HTMLIFrameElement>(null);
  const bandeau = useRef<HTMLDivElement>(null);
  const zoneOnglets = useRef<HTMLDivElement>(null);
  const cadre = useRef<HTMLDivElement>(null);
  // Position collante : sous la navigation si le cadre tient dans l'écran, sinon
  // négative (le bas du cadre reste à l'écran et tout le module s'atteint en
  // faisant défiler la page, sans défilement intérieur).
  const [haut, setHaut] = useState(HAUT_COLLANT);
  useEffect(() => {
    const el = cadre.current;
    if (!el) return;
    const calculer = () => setHaut(Math.min(HAUT_COLLANT, window.innerHeight - el.offsetHeight - MARGE_BAS));
    calculer();
    const observateur = new ResizeObserver(calculer);
    observateur.observe(el);
    window.addEventListener("resize", calculer);
    return () => {
      observateur.disconnect();
      window.removeEventListener("resize", calculer);
    };
  }, []);
  const surChargement = useRef<() => void>(() => {});

  // Le module (~800 Ko avec Bunny Hunter) ne se charge qu'à l'approche du cadre : sur
  // mobile, il est sous la présentation, la page s'affiche sans l'attendre (sur
  // ordinateur, il est à l'écran et se charge tout de suite).
  const [proche, setProche] = useState(false);
  useEffect(() => {
    const el = cadre.current;
    if (!el || proche) return;
    if (typeof IntersectionObserver === "undefined") {
      setProche(true);
      return;
    }
    const io = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) setProche(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [proche]);

  const src =
    origineSite && proche ? adresseModule(config, { origineSite, locale, couleur: COULEUR, theme: "light" }) : null;

  // useLayoutEffect : l'écoute est posée dans le même rendu que l'iframe, avant
  // tout message du module (sa première hauteur n'est envoyée qu'une fois).
  useLayoutEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;
    enregistrerModule(iframe, config.origine);

    let dernier = "";
    let attendPremierMessage = true;
    let remonteeA = 0;
    // Le module envoie scroll-top à son premier affichage (étape « billets ») :
    // ignoré, la page ne doit pas sauter quand il se charge à l'approche.
    let premiereRemontee = true;
    let minuterie: number | undefined;

    const envoyerContexte = (forcer: boolean) => {
      const fenetre = iframe.contentWindow;
      if (!fenetre) return;
      const contexte = construireContexte({
        choix: choixActuel(),
        cookies: document.cookie,
        contact: dernierContact(),
        origineSite: window.location.origin,
      });
      const brut = JSON.stringify(contexte);
      if (!forcer && brut === dernier) return;
      dernier = brut;
      fenetre.postMessage(contexte, config.origine);
    };
    // Les cookies _ga, _ga_*, _gcl_aw, _fbp… sont posés par les balises de GTM
    // peu après le chargement ou l'accord : on revérifie chaque seconde, 10 s.
    const surveiller = () => {
      window.clearInterval(minuterie);
      let n = 0;
      minuterie = window.setInterval(() => {
        envoyerContexte(false);
        if (++n >= 10) window.clearInterval(minuterie);
      }, 1000);
    };

    // Chargement (ou rechargement, ex. retour 3-D Secure) du module.
    surChargement.current = () => {
      signalerFenetrePaiement(false);
      attendPremierMessage = true;
      envoyerContexte(true);
      surveiller();
    };
    const surConsentement = () => {
      envoyerContexte(false);
      surveiller();
    };
    const surMessage = (e: MessageEvent) => {
      const d = donneesDuModule(e, iframe.contentWindow, config.origine);
      if (!d) return;
      // Premier message après un chargement : le module écoute, il reçoit le
      // contexte (de nouveau) ; ensuite, seulement s'il a changé.
      envoyerContexte(attendPremierMessage);
      attendPremierMessage = false;
      switch (d.type) {
        case MESSAGE.resize: {
          const contenu = typeof d.height === "number" ? Math.ceil(d.height) : 0;
          if (contenu > 0 && contenu < 20000) {
            // Écran moins la navigation, le bandeau et le cadre (2 × 4 px) ; sur
            // ordinateur, les intercalaires restent à l'écran au-dessus du cadre.
            const intercalaires = window.matchMedia("(min-width: 1024px)").matches
              ? (zoneOnglets.current?.offsetHeight ?? 0)
              : 0;
            const reserve = HAUT + 16 + intercalaires + (bandeau.current?.offsetHeight ?? 0) + 8;
            const ecran = Math.max(HAUTEUR_MIN_PAIEMENT, window.innerHeight - reserve);
            const h = d.fit === "viewport" ? Math.min(contenu, ecran) : contenu;
            signalerFenetrePaiement(d.fit === "viewport");
            iframe.style.height = `${h}px`;
            setHauteur(h);
            signalerMiseEnPage();
            if (Date.now() - remonteeA < DELAI_REMONTEE) alignerCadreModule(false);
          }
          break;
        }
        case MESSAGE.scrollTop:
          if (premiereRemontee) {
            premiereRemontee = false;
            break;
          }
          remonteeA = Date.now();
          alignerCadreModule(true);
          break;
        case MESSAGE.cart:
          majPanier(lirePanier(d));
          break;
        case MESSAGE.track:
          poussesSuivi(d).forEach(pousser);
          break;
      }
    };

    window.addEventListener("message", surMessage);
    window.addEventListener(EVENEMENT_COOKIES, surConsentement);
    // Choix fait dans un autre onglet.
    window.addEventListener("storage", surConsentement);
    return () => {
      window.removeEventListener("message", surMessage);
      window.removeEventListener(EVENEMENT_COOKIES, surConsentement);
      window.removeEventListener("storage", surConsentement);
      window.clearInterval(minuterie);
      surChargement.current = () => {};
      signalerFenetrePaiement(false);
      enregistrerModule(null);
    };
  }, [src, config.origine]);

  // Cadre jaune et bandeau pour attirer l'œil (téléphone : d'un bord à l'autre de
  // l'écran, pour garder la largeur du module). Ordinateur : cadre collant, voir
  // `haut` (top n'a pas d'effet tant que le cadre n'est pas collant, sur mobile).
  return (
    <div ref={cadre} style={{ top: haut }} className="lg:sticky -mx-4 sm:mx-0 flex flex-col">
      {onglets && <div ref={zoneOnglets}>{onglets}</div>}
      {/* data-cadre-billets : repère de l'alignement sous la navigation (panierModule.ts) */}
      <div
        data-cadre-billets
        className="flex flex-col border-y-4 sm:border-x-4 border-jaune bg-[#fffdf8] shadow-[0_2px_8px_rgba(12,11,10,0.16),0_18px_48px_rgba(12,11,10,0.3),0_40px_90px_-20px_rgba(12,11,10,0.45)]"
      >
        <div ref={bandeau} className="shrink-0 bg-jaune text-charbon px-4 pt-3 pb-2 flex items-center justify-between gap-3">
          <p className="font-affiche uppercase text-3xl leading-none pt-1 whitespace-nowrap">{titre}</p>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-right">
            <Lock aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
            {securise}
          </p>
        </div>
        <div>
          {src ? (
            <iframe
              ref={ref}
              src={src}
              title={titre}
              allow="payment"
              onLoad={() => surChargement.current()}
              className="block w-full border-0 overflow-hidden scroll-mt-24"
              style={{ height: hauteur }}
            />
          ) : (
            <div aria-hidden className="w-full bg-charbon/5" style={{ height: HAUTEUR_INITIALE }} />
          )}
        </div>
      </div>
    </div>
  );
}
