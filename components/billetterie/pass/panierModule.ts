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
