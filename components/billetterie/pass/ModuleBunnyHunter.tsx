"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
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
import { cn } from "@/lib/utils";
import { enregistrerModule, majPanier, signalerMiseEnPage } from "./panierModule";

/**
 * Le module de vente Bunny Hunter, en iframe dans la colonne de vente de
 * /billetterie (à la place du module factice), quand la vente est ouverte ou
 * en aperçu. Refait en React ce que fait le script d'intégration du module
 * (buildEmbedSnippet) :
 *  - hauteur automatique (jpc-ticketing:resize) et remontée en haut du module
 *    à chaque étape (jpc-ticketing:scroll-top), refaite après le changement de
 *    hauteur qui suit l'étape (sinon la page, raccourcie, laisse le visiteur en
 *    bas) ;
 *  - paiement (resize avec fit: "viewport") : l'iframe est limitée à l'écran et
 *    le module défile dedans, pour que les fenêtres de Stripe (3-D Secure, Link)
 *    tiennent dans la partie visible ;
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
const HAUTEUR_INITIALE = 640;
/** Après une remontée, les changements de hauteur de ce délai la refont. */
const DELAI_REMONTEE = 1500;
/** Paiement : hauteur minimale de l'iframe limitée à l'écran. */
const HAUTEUR_MIN_PAIEMENT = 420;

const sansAbonnement = () => () => {};
function abonnerFenetre(f: () => void) {
  window.addEventListener("resize", f);
  return () => window.removeEventListener("resize", f);
}

export default function ModuleBunnyHunter({ config, titre }: { config: ConfigModule; titre: string }) {
  const locale = useLocale();
  // L'origine du site (production, préversion, local) n'est connue que dans le
  // navigateur : l'iframe est posée après l'hydratation.
  const origineSite = useSyncExternalStore(sansAbonnement, () => window.location.origin, () => null);
  const hauteurEcran = useSyncExternalStore(abonnerFenetre, () => window.innerHeight, () => 0);
  const [hauteur, setHauteur] = useState(HAUTEUR_INITIALE);
  const ref = useRef<HTMLIFrameElement>(null);
  const surChargement = useRef<() => void>(() => {});

  const src = origineSite ? adresseModule(config, { origineSite, locale, couleur: COULEUR, theme: "light" }) : null;

  // useLayoutEffect : l'écoute est posée dans le même rendu que l'iframe, avant
  // tout message du module (sa première hauteur n'est envoyée qu'une fois).
  useLayoutEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;
    enregistrerModule(iframe, config.origine);

    let dernier = "";
    let attendPremierMessage = true;
    let remonteeA = 0;

    // Haut du module sous la navigation fixe, s'il est caché au-dessus ou trop bas.
    const aligner = (doux: boolean) => {
      const haut = iframe.getBoundingClientRect().top;
      if (haut >= HAUT - 1 && haut <= window.innerHeight * 0.4) return;
      const lisse = doux && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      iframe.scrollIntoView({ behavior: lisse ? "smooth" : "auto", block: "start" });
    };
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
            const ecran = Math.max(HAUTEUR_MIN_PAIEMENT, window.innerHeight - HAUT - 16);
            const h = d.fit === "viewport" ? Math.min(contenu, ecran) : contenu;
            iframe.style.height = `${h}px`;
            setHauteur(h);
            signalerMiseEnPage();
            if (Date.now() - remonteeA < DELAI_REMONTEE) aligner(false);
          }
          break;
        }
        case MESSAGE.scrollTop:
          remonteeA = Date.now();
          aligner(true);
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
      enregistrerModule(null);
    };
  }, [src, config.origine]);

  // Colonne collante sur ordinateur seulement si le module tient dans l'écran :
  // sinon son bas resterait hors d'atteinte.
  const colle = hauteurEcran > 0 && hauteur + HAUT + 24 <= hauteurEcran;

  return (
    <div className={cn(colle && "lg:sticky lg:top-[100px]")}>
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
  );
}
