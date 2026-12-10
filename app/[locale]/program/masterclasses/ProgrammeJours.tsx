"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import {
  A_CONFIRMER,
  CHEFS,
  DUREE_SESSION_MIN,
  ORDRE_JOURS,
  PRIX_SESSION,
  PROGRAMME,
  type IdChef,
  type IdJour,
  type TextesMasterclasses,
} from "./contenu";

type Session = { heure: string; chef: IdChef | null; complet?: boolean };

/** Sessions d'un jour dans l'ordre de la journée, avec le créneau « chef à confirmer » s'il y en a un. */
function sessionsDuJour(jour: IdJour): Session[] {
  const cle = (h: string) => h.padStart(5, "0");
  const aConfirmer = A_CONFIRMER[jour];
  return [...PROGRAMME[jour], ...(aConfirmer ? [{ heure: aConfirmer, chef: null }] : [])].sort((a, b) =>
    cle(a.heure).localeCompare(cle(b.heure)),
  );
}

/** « 10h00 » → « 10h00 » / « 10:00 » / « 10.00 » selon la langue. */
function heureLocale(heure: string, separateur: string) {
  return heure.replace("h", separateur);
}

/** Heure de fin d'une session (« 10h00 » → « 11h30 »). */
function heureFin(heure: string) {
  const [h, m] = heure.split("h").map(Number);
  const fin = h * 60 + m + DUREE_SESSION_MIN;
  return `${Math.floor(fin / 60)}h${String(fin % 60).padStart(2, "0")}`;
}

/**
 * « Le programme » : un onglet par jour, puis la journée en frise horaire
 * (heure de début et de fin, photo du chef, sujet, prix). Panneau sombre pour
 * trancher avec les cartes blanches au-dessus. La réservation se fait dans le
 * module de vente de la page.
 */
export default function ProgrammeJours({ t, locale }: { t: TextesMasterclasses; locale: string }) {
  const [jour, setJour] = useState<IdJour>("vendredi");
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const euros = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const sessions = sessionsDuJour(jour);

  // Flèches gauche/droite entre les onglets (motif « tabs » de l'ARIA).
  function clavier(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const suivant = (i + (e.key === "ArrowRight" ? 1 : -1) + ORDRE_JOURS.length) % ORDRE_JOURS.length;
    setJour(ORDRE_JOURS[suivant]);
    onglets.current[suivant]?.focus();
  }

  return (
    <div className="flex flex-col gap-7">
      <div
        role="tablist"
        aria-label={t.programme.titre}
        className="grid grid-cols-3 gap-1 rounded-md bg-white/[0.06] p-1 ring-1 ring-white/10"
      >
        {ORDRE_JOURS.map((id, i) => {
          const actif = id === jour;
          const [date, horaires] = t.jours[id].date.split(" · ");
          return (
            <button
              key={id}
              ref={(el) => {
                onglets.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`onglet-${id}`}
              aria-selected={actif}
              aria-controls="programme-jour"
              tabIndex={actif ? 0 : -1}
              onClick={() => setJour(id)}
              onKeyDown={(e) => clavier(e, i)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-[5px] px-2 pt-2.5 pb-3 text-center transition-colors duration-(--duree-ui) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jaune",
                actif ? "bg-jaune text-charbon" : "text-papier/75 hover:bg-white/[0.08] hover:text-papier",
              )}
            >
              <span className="font-affiche text-2xl uppercase leading-none sm:text-3xl">{t.jours[id].nom}</span>
              <span className={cn("text-[11px] leading-tight sm:text-xs", actif ? "text-charbon/75" : "text-papier/55")}>
                {date}
                {horaires && <span className="hidden sm:inline"> · {horaires}</span>}
              </span>
            </button>
          );
        })}
      </div>

      <ol
        key={jour}
        id="programme-jour"
        role="tabpanel"
        aria-labelledby={`onglet-${jour}`}
        className="flex flex-col motion-safe:animate-[fadeInUp_.35s_ease-out]"
      >
        {sessions.map((s, i) => {
          const m = s.chef ? t.masterclasses[s.chef] : null;
          const chef = s.chef ? CHEFS[s.chef] : null;
          const premier = i === 0;
          const dernier = i === sessions.length - 1;
          return (
            <li
              key={`${jour}-${s.heure}`}
              className="grid grid-cols-[3.4rem_1rem_minmax(0,1fr)] gap-x-2.5 sm:grid-cols-[4.5rem_1.25rem_minmax(0,1fr)] sm:gap-x-4"
            >
              {/* Heure de début, heure de fin */}
              <div className="pt-4 text-right tabular-nums sm:pt-5">
                <p className={cn("text-base font-bold leading-none sm:text-lg", s.complet ? "text-papier/45" : "text-jaune")}>
                  {heureLocale(s.heure, t.heures.separateur)}
                </p>
                <p className="mt-1.5 text-xs leading-none text-papier/50">
                  {heureLocale(heureFin(s.heure), t.heures.separateur)}
                </p>
              </div>

              {/* Frise : un trait continu, une pastille par session */}
              <div aria-hidden className="relative flex justify-center">
                <span
                  className={cn(
                    "absolute w-px bg-white/15",
                    premier ? "top-5 sm:top-6" : "top-0",
                    dernier ? "h-5 sm:h-6" : "bottom-0",
                  )}
                />
                <span
                  className={cn(
                    "relative mt-[1.05rem] size-2.5 rounded-full ring-4 ring-charbon sm:mt-[1.3rem] sm:size-3",
                    s.complet ? "bg-braise" : chef ? "bg-jaune" : "bg-papier/35",
                  )}
                />
              </div>

              {/* La session */}
              <div className={cn(!dernier && "pb-3")}>
                {m && chef && s.chef ? (
                  <div
                    className={cn(
                      "flex items-center gap-3 rounded-md bg-white/[0.06] p-3 ring-1 ring-white/10 sm:gap-4 sm:p-4",
                      s.complet && "opacity-70",
                    )}
                  >
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-full bg-white/10 ring-2 ring-white/15 sm:size-16">
                      <Image
                        src={chef.photo}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                        style={{ objectPosition: chef.position }}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="font-affiche text-lg uppercase leading-[0.95] text-papier sm:text-xl">{m.court}</p>
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-papier/65 sm:text-sm">
                        <span>{chef.nom}</span>
                        {/* Mobile : le prix sous le titre, pour laisser la largeur au sujet */}
                        <span className={cn("font-bold text-papier sm:hidden", s.complet && "line-through")}>
                          {euros.format(PRIX_SESSION[s.chef])}
                        </span>
                        {s.complet && (
                          <span className="bg-braise px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-white sm:hidden">
                            {t.programme.complet}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
                      <span className={cn("text-base font-bold tabular-nums sm:text-lg", s.complet && "line-through")}>
                        {euros.format(PRIX_SESSION[s.chef])}
                      </span>
                      {s.complet && (
                        <span className="bg-braise px-2 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.12em] text-white">
                          {t.programme.complet}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-md border border-dashed border-white/25 p-3 sm:gap-4 sm:p-4">
                    <div
                      aria-hidden
                      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-dashed border-white/30 font-affiche text-2xl leading-none text-papier/50 sm:size-16 sm:text-3xl"
                    >
                      ?
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="font-affiche text-lg uppercase leading-[0.95] text-papier/80 sm:text-xl">
                        {t.programme.aConfirmer.titre}
                      </p>
                      <p className="text-xs text-papier/55 sm:text-sm">{t.programme.aConfirmer.texte}</p>
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
