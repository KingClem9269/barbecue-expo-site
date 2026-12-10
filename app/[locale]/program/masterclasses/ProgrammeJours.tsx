"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { A_CONFIRMER, CHEFS, ORDRE_JOURS, PROGRAMME, type IdChef, type IdJour, type TextesMasterclasses } from "./contenu";

/** Sessions d'un jour dans l'ordre de la journée, avec le créneau « chef à confirmer » s'il y en a un. */
function sessionsDuJour(jour: IdJour): { heure: string; chef: IdChef | null; complet?: boolean }[] {
  const cle = (h: string) => h.padStart(5, "0");
  const aConfirmer = A_CONFIRMER[jour];
  return [...PROGRAMME[jour], ...(aConfirmer ? [{ heure: aConfirmer, chef: null }] : [])].sort((a, b) =>
    cle(a.heure).localeCompare(cle(b.heure)),
  );
}

/**
 * « Le programme » : un onglet par jour, les sessions de la journée dessous.
 * La réservation se fait dans le module de vente de la page (colonne de droite).
 */
export default function ProgrammeJours({ t }: { t: TextesMasterclasses }) {
  const [jour, setJour] = useState<IdJour>("vendredi");
  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label={t.programme.titre} className="grid grid-cols-3 gap-2 sm:gap-3">
        {ORDRE_JOURS.map((id) => {
          const actif = id === jour;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`onglet-${id}`}
              aria-selected={actif}
              aria-controls={`jour-${id}`}
              onClick={() => setJour(id)}
              className={cn(
                "rounded-md border-2 px-3 sm:px-5 py-3 text-left transition-colors duration-(--duree-ui)",
                actif ? "border-braise bg-braise/10 text-braise" : "border-charbon/10 bg-white hover:border-charbon/30",
              )}
            >
              <span className="block text-base sm:text-xl font-semibold leading-tight">{t.jours[id].nom}</span>
              <span className={cn("mt-0.5 block text-[11px] sm:text-xs", actif ? "text-braise/80" : "text-fumee")}>
                {t.jours[id].date}
              </span>
            </button>
          );
        })}
      </div>

      <ul id={`jour-${jour}`} role="tabpanel" aria-labelledby={`onglet-${jour}`} className="flex flex-col gap-3">
        {sessionsDuJour(jour).map((s) => {
          const m = s.chef ? t.masterclasses[s.chef] : null;
          const chef = s.chef ? CHEFS[s.chef] : null;
          return (
            <li
              key={`${jour}-${s.heure}`}
              className="flex flex-wrap sm:flex-nowrap items-center gap-x-6 gap-y-1 rounded-md border border-charbon/10 bg-white px-4 sm:px-6 py-4"
            >
              <p className="w-full sm:w-36 shrink-0 font-semibold text-gold-700 tabular-nums">
                {s.heure.replace("h", t.heures.separateur)} · {t.heures.duree[jour]}
              </p>
              <div className="min-w-0 flex-1">
                {m && chef ? (
                  <>
                    <p className="font-semibold leading-snug">{m.court}</p>
                    <p className="text-sm text-fumee">
                      {chef.nom} · {chef.compte}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold leading-snug text-charbon/70">{t.programme.aConfirmer.titre}</p>
                    <p className="text-sm text-fumee">{t.programme.aConfirmer.texte}</p>
                  </>
                )}
              </div>
              {s.complet && (
                <span className="shrink-0 bg-braise px-2.5 py-1.5 text-xs font-semibold uppercase leading-none tracking-[0.12em] text-white">
                  {t.programme.complet}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
