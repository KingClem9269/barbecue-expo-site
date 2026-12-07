import Image from "next/image";
import BarresBillets from "@/components/billetterie/pass/BarresBillets";
import ModuleBunnyHunter from "@/components/billetterie/pass/ModuleBunnyHunter";
import Etiquette from "@/components/marque/Etiquette";
import { Link } from "@/i18n/navigation";
import { MODULE_BILLETTERIE } from "@/lib/module-billetterie";
import { buildMetadata } from "@/lib/seo";
import ProgrammeJours from "./ProgrammeJours";
import {
  CHEFS,
  LIEN_DIFFUSION,
  ORDRE_CHEFS,
  ORDRE_JOURS,
  PRIX_SESSION,
  PROGRAMME,
  contenu,
  lienReservation,
  type IdChef,
} from "./contenu";

/**
 * Page Masterclasses (maquette de décembre 2026, sans ses parties masquées) :
 * hero, chiffres, les trois masterclasses en cartes, le programme par jour et
 * « Bon à savoir ». Réservation : le module de vente de /billetterie, limité au
 * lien de diffusion « Masterclass » (contenu.ts), à droite sur ordinateur.
 */

/** Module de la billetterie grand public, limité au lien « Masterclass ». */
const MODULE = MODULE_BILLETTERIE ? { ...MODULE_BILLETTERIE, lien: LIEN_DIFFUSION } : null;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = contenu(locale);
  return buildMetadata(locale, "/program/masterclasses", {
    title: t.meta.titre,
    description: t.meta.description,
  });
}

/** Sessions d'un chef sur les trois jours, dans l'ordre : « Ven. 10h00 », … */
function sessionsDuChef(chef: IdChef) {
  return ORDRE_JOURS.flatMap((jour) =>
    PROGRAMME[jour].filter((s) => s.chef === chef).map((s) => ({ jour, heure: s.heure })),
  );
}

const SURTITRE = "text-xs font-bold uppercase tracking-[0.14em] text-gold-700";

export default async function MasterclassesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = contenu(locale);
  const prix = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(
    PRIX_SESSION,
  );

  return (
    <div className="bg-papier text-charbon">
      {/* ───────── Hero ───────── */}
      <section className="relative isolate overflow-hidden bg-charbon text-papier">
        <Image
          src="/masterclasses/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-charbon/65" aria-hidden />
        <div className="mx-auto flex min-h-[78svh] max-w-4xl flex-col items-center justify-center gap-6 px-5 pt-32 pb-16 text-center">
          <p className="flex items-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-jaune">
            <span aria-hidden className="h-px w-8 bg-jaune/70" />
            {t.hero.surtitre}
            <span aria-hidden className="h-px w-8 bg-jaune/70" />
          </p>
          <h1 className="font-affiche font-normal uppercase leading-[0.9] text-[clamp(2.6rem,7vw,5.25rem)]">
            {t.hero.titre[0]}
            <br />
            {t.hero.titre[1]}
          </h1>
          <p className="max-w-2xl text-base md:text-lg leading-relaxed text-papier/90">{t.hero.texte}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#masterclasses"
              className="inline-flex items-center justify-center bg-jaune px-5 pt-3 pb-2.5 font-affiche text-lg md:text-xl uppercase leading-none text-charbon transition-colors hover:bg-gold-300"
            >
              {t.hero.choisir}
            </a>
            <a
              href="#programme"
              className="inline-flex items-center justify-center border-2 border-papier/70 px-5 pt-3 pb-2.5 font-affiche text-lg md:text-xl uppercase leading-none text-papier transition-colors hover:bg-papier hover:text-charbon"
            >
              {t.hero.voirProgramme}
            </a>
          </div>
          <p className="text-sm text-papier/75">{t.hero.dates}</p>
        </div>
      </section>

      {/* ───────── Chiffres ───────── */}
      <section className="bg-charbon px-4 pb-12 sm:px-6 md:px-12">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-md bg-white/10 lg:grid-cols-4">
          {t.chiffres.map((c) => (
            <li key={c.libelle} className="flex flex-col gap-1 bg-[#161514] px-5 py-6">
              <span className="font-affiche text-5xl leading-none text-jaune">{c.valeur}</span>
              <span className="text-sm text-papier/85">{c.libelle}</span>
            </li>
          ))}
        </ul>
      </section>

      {/*
        Masterclasses, programme et « Bon à savoir » à gauche, module de vente
        collant à droite (comme /billetterie). Mobile : le module vient après
        les cartes, et la barre collée en bas de l'écran y mène.
      */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-14 gap-y-12 px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:grid-cols-[minmax(0,1fr)_27rem]">
        <section id="masterclasses" className="flex min-w-0 scroll-mt-24 flex-col gap-8 lg:col-start-1">
          <header className="flex max-w-2xl flex-col gap-4">
            <h2 className="font-affiche font-normal uppercase text-4xl md:text-5xl leading-[0.9]">{t.liste.titre}</h2>
            <p className="text-base md:text-lg leading-relaxed text-charbon/80">{t.liste.texte}</p>
          </header>

          {ORDRE_CHEFS.map((id) => {
            const m = t.masterclasses[id];
            const chef = CHEFS[id];
            return (
              <article
                key={id}
                aria-labelledby={`mc-${id}`}
                className="grid overflow-hidden rounded-lg border border-charbon/10 bg-white md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[14rem_minmax(0,1fr)]"
              >
                {/* Photo à côté du texte, sauf entre 1024 et 1280 px (colonne étroite à côté du module) : au-dessus */}
                <div className="relative aspect-[4/5] bg-charbon md:aspect-auto md:min-h-[320px] lg:aspect-[16/10] lg:min-h-0 xl:aspect-auto xl:min-h-[320px]">
                  <Image
                    src={chef.photo}
                    alt={chef.nom}
                    fill
                    sizes="(min-width: 1280px) 224px, (min-width: 1024px) 680px, (min-width: 768px) 208px, 100vw"
                    className="object-cover"
                    style={{ objectPosition: chef.position }}
                  />
                  <Etiquette ton="jaune" className="absolute left-4 top-4 text-xs md:text-sm">
                    {m.badge}
                  </Etiquette>
                </div>

                <div className="flex min-w-0 flex-col gap-5 p-6 md:p-8">
                  <div className="flex flex-col gap-1">
                    <p className={SURTITRE}>
                      {chef.nom} — {chef.compte}
                    </p>
                    <p className="text-sm text-fumee">{m.presentation}</p>
                  </div>
                  <h3 id={`mc-${id}`} className="font-affiche font-normal uppercase text-3xl leading-[0.92]">
                    {m.titre}
                  </h3>
                  <p className="text-base leading-relaxed">{m.accroche}</p>

                  <div className="flex flex-col gap-3">
                    <p className={SURTITRE}>{t.carte.auProgramme}</p>
                    <ul className="flex flex-col gap-3">
                      {m.programme.map((p) => (
                        <li key={p.titre} className="flex gap-3 text-sm md:text-[15px] leading-relaxed">
                          <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-jaune" />
                          <span>
                            <strong className="font-semibold">{p.titre}</strong> — {p.texte}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                    <div className="flex flex-col gap-1.5 rounded-md bg-jaune/15 p-4">
                      <p className={SURTITRE}>{t.carte.reparsAvec}</p>
                      <p className="text-sm leading-relaxed">{m.reparsAvec}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 rounded-md bg-jaune/15 p-4">
                      <p className={SURTITRE}>{t.carte.degustation}</p>
                      <p className="text-sm leading-relaxed">{m.degustation}</p>
                    </div>
                  </div>

                  <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    <span>
                      <strong className="font-semibold">{t.carte.duree}</strong> 1h45 {t.carte.dureeDimanche}
                    </span>
                    <span>
                      <strong className="font-semibold">{t.carte.format}</strong> {m.format}
                    </span>
                    <span>
                      <strong className="font-semibold">{t.carte.niveau}</strong> {t.carte.tousNiveaux}
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-sm font-semibold">{t.carte.sessions}</span>
                    {sessionsDuChef(id).map((s) => (
                      <span
                        key={`${s.jour}-${s.heure}`}
                        className="rounded-full border border-charbon/15 px-3 py-1 text-xs font-semibold tabular-nums"
                      >
                        {t.jours[s.jour].court} {s.heure}
                      </span>
                    ))}
                  </div>

                  <p className="mt-auto border-t border-charbon/10 pt-5 text-sm text-fumee">
                    <span className="mr-1 text-2xl font-bold text-charbon">{prix}</span>
                    {t.carte.parPersonne}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Module de vente : colonne collante sur ordinateur, après les cartes sur mobile */}
        <aside id="billets" className="scroll-mt-24 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {MODULE ? (
            <ModuleBunnyHunter config={MODULE} titre={t.module.titre} securise={t.module.securise} />
          ) : (
            <a
              href={lienReservation(locale)}
              className="flex items-center justify-center bg-charbon px-5 pt-3 pb-2.5 font-affiche text-xl uppercase leading-none text-papier lg:sticky lg:top-[100px]"
            >
              {t.carte.reserverPlace}
            </a>
          )}
        </aside>

        <div className="flex min-w-0 flex-col gap-14 md:gap-16 lg:col-start-1">
          <section id="programme" className="flex scroll-mt-24 flex-col gap-6 rounded-lg bg-jaune/10 px-4 py-8 sm:px-6 md:px-8 md:py-10">
            <h2 className="font-affiche font-normal uppercase text-4xl md:text-5xl leading-[0.9]">{t.programme.titre}</h2>
            <ProgrammeJours t={t} />
          </section>

          <section className="flex flex-col gap-6">
            <h2 className="font-affiche font-normal uppercase text-4xl md:text-5xl leading-[0.9]">{t.bonASavoir.titre}</h2>
            <ul className="flex flex-col gap-4">
              {t.bonASavoir.cartes.map((c, i) => (
                <li key={c.titre} className="flex flex-col gap-2 rounded-lg border border-charbon/10 bg-white p-6">
                  <h3 className="text-lg font-semibold">{c.titre}</h3>
                  <p className="text-sm leading-relaxed text-charbon/85">
                    {c.texte}
                    {i === 1 && (
                      <>
                        {" "}
                        <Link href="/billetterie" className="font-semibold underline underline-offset-2">
                          {t.bonASavoir.billetterie}
                        </Link>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Mobile : « Réserver ma place » collé en bas de l'écran, vers le module, puis la barre panier du module */}
      <BarresBillets
        libelle={t.carte.reserverPlace}
        detail={prix}
        venteOuverte
        libellePanier={t.module.titre}
        continuer={t.module.continuer}
      />
    </div>
  );
}
