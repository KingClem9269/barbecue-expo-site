"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import BoutonReserver from "./BoutonReserver";
import { CHEFS, ORDRE_JOURS, PROGRAMME, type IdJour, type TextesMasterclasses } from "./contenu";

/** « Le programme » : un onglet par jour, les sessions de la journée dessous. */
export default function ProgrammeJours({ t, lien }: { t: TextesMasterclasses; lien: string }) {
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
        {PROGRAMME[jour].map((s) => {
          const m = t.masterclasses[s.chef];
          const chef = CHEFS[s.chef];
          return (
            <li
              key={`${jour}-${s.heure}`}
              className="flex flex-wrap sm:flex-nowrap items-center gap-x-6 gap-y-2 rounded-md border border-charbon/10 bg-white px-4 sm:px-6 py-4"
            >
              <p className="w-full sm:w-40 shrink-0 font-semibold text-gold-700 tabular-nums">
                {s.heure} · 1h45
              </p>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{m.court}</p>
                <p className="text-sm text-fumee">
                  {chef.nom} — {chef.compte}
                </p>
              </div>
              <BoutonReserver
                href={lien}
                chef={s.chef}
                session={`${jour} ${s.heure}`}
                className="border-2 border-charbon px-4 pt-2.5 pb-2 text-base hover:bg-charbon hover:text-papier"
              >
                {t.programme.reserver}
              </BoutonReserver>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
