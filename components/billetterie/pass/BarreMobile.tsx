"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { identifiantUnique, pousser } from "@/lib/mesure";
import { cn } from "@/lib/utils";
import { BAS_AU_DESSUS_DU_BANDEAU, useHauteurBandeauCookies } from "@/components/consentement/hauteurBandeau";
import { alignerCadreModule } from "./panierModule";

/**
 * Sur mobile et tablette, un seul bouton « Prendre mes billets », collé en bas
 * de l'écran, mène au module de vente. Il s'efface quand le module est à
 * l'écran, et sa flèche remonte une fois le module dépassé. Le clic pousse
 * `cta_billets_click` au dataLayer (GTM → GA4).
 *
 * Quand le module de vente Bunny Hunter a un panier, sa barre panier prend la
 * place de celle-ci (BarresBillets.tsx).
 *
 * Tant que le bandeau cookies est affiché, le bouton se pose au-dessus de lui
 * (dessous, il ne pouvait pas être touché) et le module ne compte « à l'écran »
 * qu'au-dessus du bandeau.
 */
export default function BarreMobile({
  libelle,
  detail,
  venteOuverte,
}: {
  libelle: string;
  detail?: string;
  /** vrai si le bouton mène au module de vente, faux s'il mène à l'alerte d'ouverture */
  venteOuverte: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const [auDessus, setAuDessus] = useState(false);
  const bandeau = useHauteurBandeauCookies();

  useEffect(() => {
    const cible = document.getElementById("billets");
    if (!cible) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        setVisible(!e.isIntersecting);
        setAuDessus(!e.isIntersecting && e.boundingClientRect.top < 0);
      },
      { threshold: 0.05, rootMargin: `0px 0px -${bandeau}px 0px` },
    );
    obs.observe(cible);
    return () => obs.disconnect();
  }, [bandeau]);

  const Fleche = auDessus ? ArrowUp : ArrowDown;

  return (
    <div
      style={BAS_AU_DESSUS_DU_BANDEAU}
      className={cn(
        "lg:hidden fixed inset-x-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-charbon/95 backdrop-blur-sm transition-transform duration-300 ease-sortie",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <a
        href="#billets"
        onClick={(e) => {
          pousser({ event: "cta_billets_click", event_id: identifiantUnique(), vente_ouverte: venteOuverte });
          // Haut de la colonne de vente (intercalaires compris) juste sous la navigation.
          e.preventDefault();
          alignerCadreModule(true, true);
        }}
        className="flex items-center justify-between gap-3 bg-jaune text-charbon px-5 py-2.5 font-affiche uppercase text-2xl leading-none"
      >
        {/* SansPlomb pose ses capitales 0,13 em trop bas : la marge du bas les recentre face au prix. */}
        <span className="pb-[0.26em]">{libelle}</span>
        <span className="flex items-center gap-2">
          {detail && <span className="font-sans normal-case text-sm font-semibold">{detail}</span>}
          <Fleche className="h-5 w-5" strokeWidth={2.5} />
        </span>
      </a>
    </div>
  );
}
