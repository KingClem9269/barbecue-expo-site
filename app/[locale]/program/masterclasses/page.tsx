import Image from "next/image";
import BarresBillets from "@/components/billetterie/pass/BarresBillets";
import ModuleBunnyHunter from "@/components/billetterie/pass/ModuleBunnyHunter";
import Etiquette from "@/components/marque/Etiquette";
import { Link } from "@/i18n/navigation";
import { MODULE_BILLETTERIE } from "@/lib/module-billetterie";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import ProgrammeJours from "./ProgrammeJours";
import {
  CHEFS,
  LIEN_DIFFUSION,
  ORDRE_CHEFS,
  ORDRE_JOURS,
  PRIX_MINI,
  PRIX_SESSION,
  MASTERCLASSES_VISIBLES,
  PROGRAMME,
  bientot,
  contenu,
  lienReservation,
  type IdChef,
} from "./contenu";

/**
 * Page Masterclasses (maquette de décembre 2026, sans ses parties masquées) :
 * hero, chiffres, les trois masterclasses en cartes, le programme par jour
 * (frise horaire sur fond sombre) et « Bon à savoir ». Réservation : le module de vente de /billetterie, limité au
 * lien de diffusion « Masterclass » (contenu.ts), à droite sur ordinateur.
 */

/** Module de la billetterie grand public, limité au lien « Masterclass ». */
const MODULE = MODULE_BILLETTERIE ? { ...MODULE_BILLETTERIE, lien: LIEN_DIFFUSION } : null;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = contenu(locale);
  return buildMetadata(locale, "/program/masterclasses", {
    title: t.meta.titre,
    description: MASTERCLASSES_VISIBLES ? t.meta.description : bientot(locale).texte,
  });
}

/**
 * Page masquée (MASTERCLASSES_VISIBLES à false) : le hero seul, avec le
 * message « les masterclasses arrivent bientôt » et un lien vers la billetterie.
 */
function Bientot({ locale }: { locale: string }) {
  const t = contenu(locale);
  const b = bientot(locale);
  return (
    <section className="relative isolate overflow-hidden bg-charbon text-papier">
      <Image
        src="/masterclasses/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[50%_40%]"
      />
      <div className="absolute inset-0 -z-10 bg-charbon/70" aria-hidden />
      <div className="mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-center gap-6 px-5 pt-32 pb-16 text-center">
        <p className="flex items-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-jaune">
          <span aria-hidden className="h-px w-8 bg-jaune/70" />
          {t.hero.surtitre}
          <span aria-hidden className="h-px w-8 bg-jaune/70" />
        </p>
        <h1 className="font-affiche font-normal uppercase leading-[0.9] text-[clamp(2.6rem,7vw,5.25rem)]">
          {b.titre[0]}
          <br />
          {b.titre[1]}
        </h1>
        <p className="max-w-2xl text-base md:text-lg leading-relaxed text-papier/90">{b.texte}</p>
        <Link
          href="/billetterie"
          className="inline-flex items-center justify-center bg-jaune px-5 pt-2 pb-3.5 font-affiche text-lg md:text-xl uppercase leading-none text-charbon transition-colors hover:bg-gold-300"
        >
          {b.bouton}
        </Link>
        <p className="text-sm text-papier/75">{t.hero.dates}</p>
      </div>
    </section>
  );
}

const SURTITRE = "text-xs font-bold uppercase tracking-[0.14em] text-gold-700";

/** Sessions d'un chef sur les trois jours, dans l'ordre (« Ven. 10h00 », …), complètes comprises. */
function sessionsDuChef(chef: IdChef) {
  return ORDRE_JOURS.flatMap((jour) =>
    PROGRAMME[jour].filter((s) => s.chef === chef).map((s) => ({ jour, heure: s.heure, complet: !!s.complet })),
  );
}

export default async function MasterclassesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = contenu(locale);
  if (!MASTERCLASSES_VISIBLES) return <Bientot locale={locale} />;
  const euros = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  // Les chefs n'ont pas tous le même prix : « dès … » sur le bouton mobile, sauf prix unique.
  const prixUnique = ORDRE_CHEFS.every((id) => PRIX_SESSION[id] === PRIX_MINI);
  const prixBouton = prixUnique ? euros.format(PRIX_MINI) : `${t.carte.des} ${euros.format(PRIX_MINI)}`;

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
              className="inline-flex items-center justify-center bg-jaune px-5 pt-2 pb-3.5 font-affiche text-lg md:text-xl uppercase leading-none text-charbon transition-colors hover:bg-gold-300"
            >
              {t.hero.choisir}
            </a>
            <a
              href="#programme"
              className="inline-flex items-center justify-center border-2 border-papier/70 px-5 pt-2 pb-3.5 font-affiche text-lg md:text-xl uppercase leading-none text-papier transition-colors hover:bg-papier hover:text-charbon"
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
                className="flex flex-col gap-4 rounded-lg border border-charbon/10 bg-white p-5 md:p-6"
              >
                {/*
                  En-tête : la photo du chef en vignette, toujours au même format (4/5), pour
                  un cadrage identique sur tous les écrans. Mobile : le titre passe dessous.
                */}
                <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-x-4 gap-y-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-5 xl:grid-cols-[9rem_minmax(0,1fr)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-charbon sm:row-span-2">
                    <Image
                      src={chef.photo}
                      alt={chef.nom}
                      fill
                      sizes="(min-width: 1280px) 144px, (min-width: 640px) 128px, 96px"
                      className="object-cover"
                      style={{ objectPosition: chef.position }}
                    />
                  </div>
                  <div className="flex min-w-0 flex-col items-start gap-1.5">
                    <Etiquette ton="jaune" className="text-xs">
                      {m.badge}
                    </Etiquette>
                    <p className={SURTITRE}>
                      {chef.nom} · {chef.compte}
                    </p>
                    <p className="text-sm leading-snug text-fumee">{m.presentation}</p>
                  </div>
                  <h3
                    id={`mc-${id}`}
                    className="col-span-2 font-affiche font-normal uppercase text-2xl md:text-[1.75rem] leading-[0.95] sm:col-span-1 sm:col-start-2"
                  >
                    {m.titre}
                  </h3>
                </div>

                <p className="text-[15px] leading-relaxed">{m.accroche}</p>

                <ul className="flex flex-col gap-1.5 text-sm leading-snug">
                  {m.programme.map((p) => (
                    <li key={p.titre} className="flex gap-2.5">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-jaune" />
                      <span>
                        <strong className="font-semibold">{p.titre}</strong>
                        {t.carte.deuxPoints}
                        {p.texte}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-1 rounded-md bg-jaune/15 px-4 py-3 text-sm leading-snug">
                  <p>
                    <strong className="font-semibold">{t.carte.reparsAvec}</strong>
                    {t.carte.deuxPoints}
                    {m.reparsAvec}
                  </p>
                  {m.degustation && (
                    <p>
                      <strong className="font-semibold">{t.carte.degustation}</strong>
                      {t.carte.deuxPoints}
                      {m.degustation}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-sm font-semibold">{t.carte.sessions}</span>
                  {sessionsDuChef(id).map((s) => {
                    const creneau = `${t.jours[s.jour].court} ${s.heure.replace("h", t.heures.separateur)}`;
                    return (
                      <span
                        key={`${s.jour}-${s.heure}`}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs font-semibold tabular-nums",
                          s.complet ? "border-braise/30 text-braise" : "border-charbon/15",
                        )}
                      >
                        {s.complet ? (
                          <>
                            <s>{creneau}</s> · {t.programme.complet}
                          </>
                        ) : (
                          creneau
                        )}
                      </span>
                    );
                  })}
                </div>

                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-charbon/10 pt-4 text-sm text-fumee">
                  <span className="text-lg font-bold text-charbon">{euros.format(PRIX_SESSION[id])}</span>
                  <span>{t.carte.parPersonne}</span>
                  <span aria-hidden>·</span>
                  <span>{t.carte.duree}</span>
                  <span aria-hidden>·</span>
                  <span>{m.format}</span>
                  <span aria-hidden>·</span>
                  <span>{t.carte.tousNiveaux}</span>
                </p>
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
              className="flex items-center justify-center bg-charbon px-5 pt-2 pb-3.5 font-affiche text-xl uppercase leading-none text-papier lg:sticky lg:top-[100px]"
            >
              {t.carte.reserverPlace}
            </a>
          )}
        </aside>

        <div className="flex min-w-0 flex-col gap-14 md:gap-16 lg:col-start-1">
          <section
            id="programme"
            className="flex scroll-mt-24 flex-col gap-6 rounded-lg bg-charbon px-4 py-8 text-papier sm:px-6 md:px-8 md:py-10"
          >
            <h2 className="font-affiche font-normal uppercase text-4xl md:text-5xl leading-[0.9]">{t.programme.titre}</h2>
            <ProgrammeJours t={t} locale={locale} />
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
        detail={prixBouton}
        venteOuverte
        libellePanier={t.module.titre}
        continuer={t.module.continuer}
      />
    </div>
  );
}
