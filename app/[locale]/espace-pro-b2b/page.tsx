import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Bouton from "@/components/marque/Bouton";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { CONNEXION_EXPOSANT, connexionVisiteur, contenu } from "./contenu";

/**
 * Espace Pro & B2B : page d'aiguillage en deux moitiés, « Je suis exposant »
 * (connexion à l'espace exposant de Bunny Hunter, ou devenir exposant) et
 * « Je suis visiteur B2B » (espace des visiteurs pro de Bunny Hunter, ou
 * billets pro). Remplace la présentation du matchmaking (MatchmakingHero,
 * RetailerWall, MatchmakingHowItWorks, toujours dans components/pro).
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = contenu(locale);
  return buildMetadata(locale, "/espace-pro-b2b", {
    title: `${t.meta.titre} · Barbecue Expo 2027`,
    description: t.meta.description,
  });
}

function Moitie({
  id,
  photo,
  position,
  textes,
  connexion,
  lien,
}: {
  id: string;
  photo: string;
  position: string;
  textes: ReturnType<typeof contenu>["exposant"];
  connexion: string;
  lien: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "group relative isolate flex min-h-[34rem] flex-col items-start justify-end gap-5 overflow-hidden px-6 py-12 sm:px-10 md:px-14 md:py-16",
        // Ordinateur : les deux moitiés partagent les lignes de la grille (subgrid),
        // pour aligner titres, textes et boutons d'une colonne à l'autre.
        "lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:justify-items-start",
      )}
    >
      <Image
        src={photo}
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charbon via-charbon/75 to-charbon/35" aria-hidden />
      <div aria-hidden />
      <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-jaune">{textes.surtitre}</p>
      <h2 id={id} className="max-w-xl font-affiche font-normal uppercase leading-[0.9] text-[clamp(2.6rem,5vw,4.5rem)]">
        {textes.titre}
      </h2>
      <p className="max-w-xl text-base md:text-lg leading-relaxed text-papier/90">{textes.texte}</p>
      <div className="flex flex-col items-start gap-2">
        <Bouton href={connexion} externe memeOnglet>
          {textes.bouton}
          <ArrowRight aria-hidden className="h-5 w-5 translate-y-[3px]" strokeWidth={2.5} />
        </Bouton>
        <p className="text-sm text-papier/70">{textes.aide}</p>
      </div>
      <p className="flex w-full max-w-xl flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-papier/20 pt-4 text-base text-papier/85">
        {textes.pasEncore}
        <Link
          href={lien}
          className="inline-flex items-center gap-1 font-semibold text-jaune underline decoration-jaune/50 underline-offset-4 transition-colors hover:decoration-jaune"
        >
          {textes.lien}
          <ArrowRight aria-hidden className="h-4 w-4 translate-y-px" strokeWidth={2.5} />
        </Link>
      </p>
    </section>
  );
}

export default async function EspaceProB2BPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = contenu(locale);
  return (
    <div className="bg-charbon text-papier">
      <header className="flex flex-col items-center gap-2 px-5 pt-28 pb-8 text-center md:pt-32 md:pb-10">
        <h1 className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-jaune">{t.titre}</h1>
        <p className="font-affiche uppercase leading-none text-3xl md:text-4xl">{t.sousTitre}</p>
      </header>
      <div className="grid grid-cols-1 gap-px bg-papier/15 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-2 lg:grid-rows-[1fr_repeat(5,auto)]">
        <Moitie
          id="espace-exposant"
          photo="/photos-2026/bbq-expo-268.jpg"
          position="50% 50%"
          textes={t.exposant}
          connexion={CONNEXION_EXPOSANT}
          lien="/presentation-exposants"
        />
        <Moitie
          id="espace-visiteur"
          photo="/photos-2026/bbq-expo-184.jpg"
          position="50% 40%"
          textes={t.visiteur}
          connexion={connexionVisiteur(locale)}
          lien="/billetterie/pro-b2b"
        />
      </div>
    </div>
  );
}
