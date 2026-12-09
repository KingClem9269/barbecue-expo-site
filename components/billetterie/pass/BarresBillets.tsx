"use client";

import { useSyncExternalStore } from "react";
import {
  barreAffichee,
  barrePanierVisible,
  moduleHorsEcran,
  type EtatPanier,
} from "@/lib/module-billetterie";
import { cn } from "@/lib/utils";
import {
  BAS_AU_DESSUS_DU_BANDEAU,
  abonnerHauteurBandeau,
  hauteurBandeauCookies,
} from "@/components/consentement/hauteurBandeau";
import BarreMobile from "./BarreMobile";
import {
  abonnerModule,
  actionModule,
  alignerCadreModule,
  iframeModule,
  panierModule,
  useBilletDejaAjoute,
  usePanierModule,
} from "./panierModule";

/**
 * La barre collée en bas de l'écran mobile de /billetterie, une seule à la
 * fois : celle du site (« Prendre mes billets », vers le module) tant que le
 * panier du module Bunny Hunter est vide, puis celle du panier (total,
 * « Continuer ») dès le premier billet. Sans module (vente pas ouverte, module
 * factice), toujours celle du site.
 *
 * Tant que le bandeau cookies est affiché, la barre se pose au-dessus de lui
 * (il est devant : dessous, son bouton ne pouvait pas être touché), et l'écran
 * utile s'arrête au haut du bandeau.
 */
export default function BarresBillets({
  libelle,
  detail,
  venteOuverte,
  libellePanier,
  continuer,
}: {
  libelle: string;
  detail?: string;
  venteOuverte: boolean;
  /** nom de la région « panier » pour les lecteurs d'écran */
  libellePanier: string;
  /** libellé du bouton si le module n'en donne pas */
  continuer: string;
}) {
  const panier = usePanierModule();
  const dejaAjoute = useBilletDejaAjoute();
  const barre = barreAffichee(panier, dejaAjoute);
  if (barre === "aucune") return null;
  return panier && barre === "panier" ? (
    <BarrePanier panier={panier} libelle={libellePanier} continuer={continuer} />
  ) : (
    <BarreMobile libelle={libelle} detail={detail} venteOuverte={venteOuverte} />
  );
}

function abonnerVue(f: () => void) {
  window.addEventListener("scroll", f, { passive: true });
  window.addEventListener("resize", f);
  const fin = abonnerModule(f);
  const finBandeau = abonnerHauteurBandeau(f);
  return () => {
    window.removeEventListener("scroll", f);
    window.removeEventListener("resize", f);
    fin();
    finBandeau();
  };
}

/** Hauteur d'écran utile : le bandeau cookies, tant qu'il est là, cache le bas. */
function hauteurEcranUtile() {
  return window.innerHeight - hauteurBandeauCookies();
}

function barreVisible() {
  const iframe = iframeModule();
  return !!iframe && barrePanierVisible(panierModule(), iframe.getBoundingClientRect(), hauteurEcranUtile());
}

/**
 * Barre panier : visible tant que le bouton d'action du module n'est pas à
 * l'écran ; son bouton envoie jpc-ticketing:action au module (étape suivante).
 */
function BarrePanier({ panier, libelle, continuer }: { panier: EtatPanier; libelle: string; continuer: string }) {
  const visible = useSyncExternalStore(abonnerVue, barreVisible, () => false);

  const agir = () => {
    actionModule();
    // Module hors de l'écran : on y va (bandeau sous la navigation), pour voir
    // l'étape suivante ; le changement d'étape réaligne ensuite au même endroit.
    const iframe = iframeModule();
    if (iframe && moduleHorsEcran(iframe.getBoundingClientRect(), hauteurEcranUtile())) alignerCadreModule(true);
  };

  return (
    <div
      role="region"
      aria-label={libelle}
      inert={!visible}
      style={BAS_AU_DESSUS_DU_BANDEAU}
      className={cn(
        "lg:hidden fixed inset-x-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-charbon/95 backdrop-blur-sm transition-transform duration-300 ease-sortie",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 text-papier">
          <span className="block font-affiche text-2xl leading-none pt-1">{panier.total}</span>
          <span className="block truncate text-sm text-papier/75">{panier.summary}</span>
        </p>
        <button
          type="button"
          onClick={agir}
          disabled={panier.disabled}
          className="shrink-0 bg-jaune text-charbon px-5 pt-2.5 pb-4 font-affiche uppercase text-xl leading-none transition-opacity disabled:opacity-50"
        >
          {panier.label || continuer}
        </button>
      </div>
    </div>
  );
}
