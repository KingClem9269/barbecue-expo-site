import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import BrandLogoMarquee from "@/components/BrandLogoMarquee";
import Saisie from "@/components/geste/Saisie";
import Bouton from "@/components/marque/Bouton";
import Etiquette from "@/components/marque/Etiquette";
import pitmastersData from "@/content/pitmasters/index.json";
import { Link } from "@/i18n/navigation";
import { PALIERS, TARIFS, palierCourant, prix } from "@/lib/billets";
import { CHIFFRES, nombre } from "@/lib/chiffres";
import { PHOTOS_GALERIE } from "@/lib/galerie";
import { MODULE_BILLETTERIE_PRO } from "@/lib/module-billetterie";
import { getCountryName, type Pitmaster } from "@/lib/pitmasters-shared";
import { SALON, edition, mois } from "@/lib/salon";
import BarresBillets from "../pass/BarresBillets";
import ModuleBunnyHunter from "../pass/ModuleBunnyHunter";
import MosaiqueBilletterie from "../pass/MosaiqueBilletterie";
import OngletsPublic from "../pass/OngletsPublic";
import VideoOfficielle from "../pass/VideoOfficielle";
import { contenu } from "../pass/contenu";
import { salon } from "../pass/salon";
import { CHEFS_PRO, PHOTOS_MOSAIQUE_PRO, contenuPro, type PrixPro } from "./contenu";

/** Le module de vente pro, tant que la vente 2027 est ouverte. */
const MODULE = SALON.billetterieOuverte ? MODULE_BILLETTERIE_PRO : null;

/**
 * La billetterie des visiteurs professionnels (/billetterie/pro-b2b), sur la
 * même base que la billetterie grand public (PageBilletterie) : mosaïque de
 * photos, présentation à gauche, module de vente collant à droite avec ses
 * intercalaires « Grand public » / « Professionnels ». Le discours est celui
 * du pro : marques internationales (chiffres et logos qui défilent),
 * plateforme de rendez-vous d'affaires, chefs venus de l'étranger. Sur mobile,
 * le module vient après la présentation et un bouton collé en bas y mène.
 */
export default function PageBilletteriePro({ locale }: { locale: string }) {
  const t = contenu(locale);
  const s = salon(locale);
  const p = contenuPro(locale);

  const palier = palierCourant();
  const fin = PALIERS[palier].fin;
  const finPalier = fin
    ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", timeZone: "Europe/Paris" }).format(new Date(fin))
    : null;
  const dernier = PALIERS.length - 1;
  const prixPro: PrixPro = {
    jour: prix(TARIFS.jour[palier], locale),
    deuxJours: prix(TARIFS.deuxJours[palier], locale),
    troisJours: prix(TARIFS.troisJours[palier], locale),
    ensuite:
      finPalier && palier < dernier
        ? {
            jour: prix(TARIFS.jour[dernier], locale),
            deuxJours: prix(TARIFS.deuxJours[dernier], locale),
            troisJours: prix(TARIFS.troisJours[dernier], locale),
            fin: finPalier,
          }
        : null,
  };

  const marques = nombre(CHIFFRES.marques2027, locale);
  const pays = nombre(CHIFFRES.pays2027, locale);
  const chiffres: [string, string][] = [
    [marques, p.chiffres.marques],
    [pays, p.chiffres.pays],
    [nombre(CHIFFRES.visiteursAttendus2027, locale), p.chiffres.visiteurs],
    [`${nombre(CHIFFRES.surfaceInterieure2027 + CHIFFRES.surfaceExterieure2027, locale)} m²`, p.chiffres.surface],
  ];

  // La mosaïque d'abord, puis le reste de la galerie du site dans la visionneuse.
  const photos = [...PHOTOS_MOSAIQUE_PRO, ...PHOTOS_GALERIE.filter((photo) => !PHOTOS_MOSAIQUE_PRO.includes(photo))];

  const pitmasters = pitmastersData as Pitmaster[];
  const chefs = CHEFS_PRO.map((slug) => pitmasters.find((c) => c.slug === slug)).filter(
    (c): c is Pitmaster => !!c?.portrait,
  );
  const paysChefs = new Set(pitmasters.map((c) => c.country)).size;

  const titre = "font-affiche font-normal uppercase text-4xl md:text-5xl leading-[0.9]";

  return (
    <div className="bg-papier text-charbon">
      {/* pt = hauteur de la navigation fixe */}
      <section className="bg-charbon pt-[76px] md:pt-[82px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-3 md:pt-5 pb-5 md:pb-6">
          <MosaiqueBilletterie
            photos={photos}
            labels={{
              galerie: s.ui.galerie,
              photoAlt: s.ui.photo,
              video: s.ui.video,
              open: s.ui.agrandir,
              close: s.ui.fermer,
              prev: s.ui.precedente,
              next: s.ui.suivante,
            }}
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-8 md:pt-12 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_27rem] gap-x-14 gap-y-12">
        {/* Présentation : titre, accroche, chiffres, marques, description */}
        <div className="flex flex-col gap-8 min-w-0 lg:col-start-1">
          <header className="flex flex-col gap-4">
            <p className="text-xs md:text-sm uppercase tracking-[0.08em] text-fumee">
              {p.surTitre} · {SALON.jours} {mois(locale)} {SALON.annee} · {SALON.lieu.join(" ")}
            </p>
            <Saisie
              as="h1"
              mode="chargement"
              className="font-affiche font-normal uppercase leading-[0.82] text-[clamp(3rem,7vw,5.5rem)] pb-[0.12em] -mb-[0.12em]"
            >
              Barbecue Expo {SALON.annee}
            </Saisie>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Etiquette ton="charbon">{p.etiquette}</Etiquette>
              <Etiquette ton="contour">{edition(locale)}</Etiquette>
              {MODULE && finPalier && (
                <>
                  <Etiquette ton="jaune">{t.paliers[PALIERS[palier].id]}</Etiquette>
                  <span className="text-sm md:text-base text-charbon/80">{t.ui.jusquau(finPalier)}</span>
                </>
              )}
            </div>
          </header>

          <p className="max-w-2xl text-xl md:text-2xl leading-snug">{p.accroche({ marques, pays })}</p>

          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-charbon/15 border border-charbon/15">
            {chiffres.map(([valeur, libelle]) => (
              <li key={libelle} className="bg-papier px-3 py-4 flex flex-col gap-1">
                <span className="font-affiche text-4xl leading-none whitespace-nowrap">{valeur}</span>
                <span className="text-xs md:text-sm text-fumee">{libelle}</span>
              </li>
            ))}
          </ul>

          {/* Les principaux acteurs du secteur : logos qui défilent */}
          <section className="flex flex-col gap-3" aria-labelledby="marques-presentes">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 id="marques-presentes" className="text-xs md:text-sm uppercase tracking-[0.08em] text-fumee">
                {p.marquesPresentes}
              </h2>
              <Link href="/exposants" className="lien-marque inline-flex items-center gap-1 text-sm font-semibold">
                {p.exposants}
                <ArrowUpRight aria-hidden className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
            <BrandLogoMarquee fade="papier" taille="petit" />
          </section>

          <div className="flex flex-col gap-5 max-w-2xl">
            {p.texte.map((paragraphe, i) => (
              <p key={i} className="text-lg leading-relaxed text-charbon/85">
                {paragraphe}
              </p>
            ))}
            <div>
              <Bouton href="#film-officiel" variante="contour" className="text-base md:text-lg px-3.5 pt-1 pb-2.5">
                <Play className="h-4 w-4 translate-y-[3px]" fill="currentColor" strokeWidth={0} />
                {s.ui.voirVideo}
              </Bouton>
            </div>
          </div>
        </div>

        {/* Module de vente pro : colonne collante sur ordinateur, après la présentation sur mobile */}
        <aside id="billets" className="scroll-mt-24 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {MODULE ? (
            <ModuleBunnyHunter
              config={MODULE}
              titre={t.ui.module}
              securise={t.ui.securise}
              onglets={<OngletsPublic actif="pro" locale={locale} />}
            />
          ) : (
            <div className="lg:sticky lg:top-[100px] flex flex-col">
              <OngletsPublic actif="pro" locale={locale} />
              <div className="border-4 border-jaune bg-charbon text-papier px-5 py-8">
                <p className="font-affiche uppercase text-3xl leading-none text-jaune">{t.ui.ouvertureProchaine}</p>
                <p className="mt-3 text-papier/80">{p.bientot}</p>
              </div>
            </div>
          )}
        </aside>

        {/* Rendez-vous d'affaires, chefs, film, questions */}
        <div className="flex flex-col gap-14 md:gap-16 min-w-0 lg:col-start-1 lg:pt-2">
          <section className="flex flex-col gap-6" aria-labelledby="rendez-vous">
            <div className="flex flex-col gap-4 max-w-2xl">
              <h2 id="rendez-vous" className={titre}>
                {p.rendezVous.titre}
              </h2>
              <p className="text-lg leading-relaxed text-charbon/85">{p.rendezVous.intro}</p>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-6 border-t-2 border-charbon pt-6">
              {p.rendezVous.etapes.map((etape, i) => (
                <li key={etape.titre} className="flex sm:flex-col gap-4 sm:gap-3">
                  <Etiquette ton="jaune" className="self-start text-2xl md:text-3xl px-3 pt-2 pb-1.5">
                    {i + 1}
                  </Etiquette>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-affiche font-normal uppercase text-2xl leading-none">
                      {etape.titre}
                    </h3>
                    <p className="text-charbon/80 leading-relaxed">{etape.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-sm text-fumee">{p.rendezVous.note}</p>
          </section>

          <section className="flex flex-col gap-6" aria-labelledby="chefs">
            <div className="flex flex-col gap-4 max-w-2xl">
              <h2 id="chefs" className={titre}>
                {p.chefs.titre}
              </h2>
              <p className="text-lg leading-relaxed text-charbon/85">
                {p.chefs.texte({ chefs: String(pitmasters.length), pays: String(paysChefs) })}
              </p>
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-6">
              {chefs.map((chef) => (
                <li key={chef.slug} className="min-w-0">
                  <Link
                    href={`/pitmasters/${chef.slug}`}
                    className="group flex flex-col gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-charbon focus-visible:ring-offset-2 focus-visible:ring-offset-papier"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-charbon">
                      <Image
                        src={chef.portrait as string}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 14vw, (min-width: 640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-sortie motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="font-affiche font-normal uppercase text-xl leading-none">{chef.name}</h3>
                    <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.08em] text-fumee">
                      <Image
                        src={`/flags/${chef.country}.svg`}
                        alt=""
                        width={12}
                        height={12}
                        className="h-3 w-3 rounded-full object-cover"
                      />
                      <span className="truncate">{getCountryName(chef.country, locale)}</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              <Link href="/pitmasters" className="lien-marque inline-flex items-center gap-1 font-semibold">
                {p.chefs.tous}
                <ArrowUpRight aria-hidden className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </p>
          </section>

          {/* Cible du bouton « Voir la vidéo » (marge = navigation fixe) */}
          <section id="film-officiel" className="flex flex-col gap-5 scroll-mt-28">
            <h2 className={titre}>{s.ui.film}</h2>
            <VideoOfficielle poster="/photos-2026/zone-grill-arena.jpg" titre={s.ui.film} lancer={s.ui.lancer} />
          </section>

          <section className="flex flex-col gap-4 max-w-2xl">
            <h2 className={titre}>{t.ui.questions}</h2>
            <div className="border-t-2 border-charbon">
              {p.questions(prixPro).map((item) => (
                <details key={item.q} className="group border-b border-charbon/15 py-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-lg">
                    {item.q}
                    <span aria-hidden className="font-affiche text-2xl leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-charbon/80 leading-relaxed">{item.r}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="flex flex-col gap-2 text-sm text-fumee">
            <p>
              {p.exposer.question}{" "}
              <Link href="/presentation-exposants" className="lien-marque font-semibold text-charbon">
                {p.exposer.lien}
              </Link>
            </p>
            <p>
              {p.grandPublic.question}{" "}
              <Link href="/billetterie" className="lien-marque font-semibold text-charbon">
                {p.grandPublic.lien}
              </Link>
            </p>
          </div>
        </div>
      </div>

      <BarresBillets
        libelle={MODULE ? t.ui.prendre : t.ui.ouvertureProchaine}
        detail={MODULE ? `${t.ui.des} ${prixPro.jour}` : undefined}
        venteOuverte={!!MODULE}
        libellePanier={t.ui.module}
        continuer={t.ui.continuer}
      />
    </div>
  );
}
