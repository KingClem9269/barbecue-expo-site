import { useSyncExternalStore } from "react";
import { MESSAGE, type EtatPanier } from "@/lib/module-billetterie";

/**
 * Lien entre le module Bunny Hunter (ModuleBunnyHunter.tsx, dans la colonne de
 * vente) et la barre collée en bas de l'écran mobile (BarresBillets.tsx, en
 * bas de page) : le panier reçu du module, l'iframe et son origine.
 */

let panier: EtatPanier | null = null;
/** Vrai dès que le module a annoncé au moins un billet (jusqu’au retrait de l’iframe). */
let billetAjoute = false;
let cadre: { iframe: HTMLIFrameElement; origine: string } | null = null;
const abonnes = new Set<() => void>();

function prevenir() {
  abonnes.forEach((f) => f());
}

/** Abonnement aux changements : panier, iframe, hauteur du module. */
export function abonnerModule(f: () => void) {
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
  };
}

export function enregistrerModule(iframe: HTMLIFrameElement | null, origine = "") {
  cadre = iframe ? { iframe, origine } : null;
  if (!iframe) {
    panier = null;
    billetAjoute = false;
  }
  prevenir();
}

export function majPanier(p: EtatPanier) {
  panier = p;
  if (p.count > 0) billetAjoute = true;
  prevenir();
}

/** La mise en page du module a changé (hauteur) : la barre se recalcule. */
export function signalerMiseEnPage() {
  prevenir();
}

/** Bas de la navigation fixe du site, en px depuis le haut de l'écran (0 sans navigation fixe). */
function basNavigation() {
  for (const nav of document.querySelectorAll("nav")) {
    if (getComputedStyle(nav).position === "fixed") return Math.max(0, nav.getBoundingClientRect().bottom);
  }
  return 0;
}

/**
 * Mobile et tablette : amène le haut du cadre de vente (bandeau « Vos billets ·
 * Paiement sécurisé ») juste sous la navigation fixe, quelle que soit la
 * position de départ (changement d'étape du module). Avec `intercalaires`
 * (bouton « Prendre mes billets »), on s'arrête au-dessus des intercalaires
 * « Grand public » / « Professionnels », pour que le choix reste visible à
 * l'arrivée. Ordinateur : rien, le cadre est collant et toujours à l'écran.
 */
export function alignerCadreModule(doux: boolean, intercalaires = false) {
  if (window.matchMedia("(min-width: 1024px)").matches) return;
  const colonne = document.getElementById("billets");
  const cadreVente = (!intercalaires && colonne?.querySelector<HTMLElement>("[data-cadre-billets]")) || colonne;
  if (!cadreVente) return;
  const cible = Math.max(0, Math.round(cadreVente.getBoundingClientRect().top + window.scrollY - basNavigation()));
  if (Math.abs(window.scrollY - cible) < 2) return;
  const lisse = doux && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: cible, behavior: lisse ? "smooth" : "auto" });
}

export function iframeModule() {
  return cadre?.iframe ?? null;
}

export function panierModule() {
  return panier;
}

/** Bouton de la barre panier : le module continue (étape suivante). */
export function actionModule() {
  cadre?.iframe.contentWindow?.postMessage({ type: MESSAGE.action }, cadre.origine);
}

export function billetDejaAjoute() {
  return billetAjoute;
}

export function useBilletDejaAjoute() {
  return useSyncExternalStore(abonnerModule, billetDejaAjoute, () => false);
}

export function usePanierModule() {
  return useSyncExternalStore(abonnerModule, panierModule, () => null);
}
