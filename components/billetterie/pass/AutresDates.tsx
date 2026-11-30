"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Etiquette from "@/components/marque/Etiquette";
import { identifiantUnique, pousser } from "@/lib/mesure";

/**
 * « Nos autres dates » en bas de /billetterie : les autres événements de la
 * saison 2027 (Barbecue Fest Normandie et Paris, Coupe de France de Barbecue,
 * Piment d'Or), en cartes façon articles. Chaque clic pousse
 * `outbound_ecosystem` au dataLayer (GTM → GA4), comme l'ancien bloc.
 * Dates et lieux : site Barbecue Fest (src/data/editions.ts, pages Coupe de
 * France et Piment d'Or).
 */

type IdDate = "fest-normandie" | "fest-paris" | "coupe" | "piment";

type Carte = { id: IdDate; nom: string; url: string; image: string };

const CARTES: readonly Carte[] = [
  {
    id: "fest-normandie",
    nom: "Barbecue Fest Normandie",
    url: "https://www.barbecue-fest.com/normandie/",
    image: "/autres-dates/fest-normandie.webp",
  },
  {
    id: "fest-paris",
    nom: "Barbecue Fest Paris",
    url: "https://www.barbecue-fest.com/paris/",
    image: "/autres-dates/fest-paris.webp",
  },
  {
    id: "coupe",
    nom: "Coupe de France de Barbecue",
    url: "https://www.barbecue-fest.com/paris/coupe-de-france-de-bbq/",
    image: "/autres-dates/coupe-de-france.webp",
  },
  {
    id: "piment",
    nom: "Piment d'Or",
    url: "https://www.barbecue-fest.com/paris/piment-dor/",
    image: "/autres-dates/piment-dor.webp",
  },
];

type Textes = {
  titre: string;
  decouvrir: string;
  cartes: Record<IdDate, { date: string; lieu: string; texte: string }>;
};

const TEXTES: Record<string, Textes> = {
  fr: {
    titre: "Nos autres dates",
    decouvrir: "Découvrir",
    cartes: {
      "fest-normandie": {
        date: "15-16 mai 2027",
        lieu: "Hippodrome de Deauville-Clairefontaine",
        texte: "Deux jours de barbecue et de musique : street food, concerts, villages et championnats.",
      },
      "fest-paris": {
        date: "5-6 juin 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "Le festival barbecue aux portes de Paris : street food, chefs, concerts et DJ sets.",
      },
      coupe: {
        date: "5-6 juin 2027",
        lieu: "Au Barbecue Fest Paris, Chatou",
        texte: "60 équipes, deux jours de compétition sur kettle, gaz et fumoir.",
      },
      piment: {
        date: "16 mai et 5 juin 2027",
        lieu: "Deauville, puis Chatou",
        texte: "Le championnat de France des sauces piquantes : demi-finale en Normandie, finale à Paris.",
      },
    },
  },
  en: {
    titre: "Our other dates",
    decouvrir: "Discover",
    cartes: {
      "fest-normandie": {
        date: "15-16 May 2027",
        lieu: "Deauville-Clairefontaine Racecourse",
        texte: "Two days of barbecue and music: street food, concerts, themed villages and championships.",
      },
      "fest-paris": {
        date: "5-6 June 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "The barbecue festival on the edge of Paris: street food, chefs, concerts and DJ sets.",
      },
      coupe: {
        date: "5-6 June 2027",
        lieu: "At Barbecue Fest Paris, Chatou",
        texte: "60 teams, two days of competition on kettle, gas and smoker grills.",
      },
      piment: {
        date: "16 May and 5 June 2027",
        lieu: "Deauville, then Chatou",
        texte: "France's hot sauce championship: semi-final in Normandy, final in Paris.",
      },
    },
  },
  es: {
    titre: "Nuestras otras fechas",
    decouvrir: "Descubrir",
    cartes: {
      "fest-normandie": {
        date: "15-16 de mayo de 2027",
        lieu: "Hipódromo de Deauville-Clairefontaine",
        texte: "Dos días de barbacoa y música: street food, conciertos, espacios temáticos y campeonatos.",
      },
      "fest-paris": {
        date: "5-6 de junio de 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "El festival de barbacoa a las puertas de París: street food, chefs, conciertos y DJ sets.",
      },
      coupe: {
        date: "5-6 de junio de 2027",
        lieu: "En el Barbecue Fest Paris, Chatou",
        texte: "60 equipos, dos días de competición en kettle, gas y ahumador.",
      },
      piment: {
        date: "16 de mayo y 5 de junio de 2027",
        lieu: "Deauville y después Chatou",
        texte: "El campeonato de Francia de salsas picantes: semifinal en Normandía, final en París.",
      },
    },
  },
  de: {
    titre: "Unsere weiteren Termine",
    decouvrir: "Entdecken",
    cartes: {
      "fest-normandie": {
        date: "15.–16. Mai 2027",
        lieu: "Pferderennbahn Deauville-Clairefontaine",
        texte: "Zwei Tage Barbecue und Musik: Streetfood, Konzerte, Themenbereiche und Meisterschaften.",
      },
      "fest-paris": {
        date: "5.–6. Juni 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "Das Barbecue-Festival vor den Toren von Paris: Streetfood, Köche, Konzerte und DJ-Sets.",
      },
      coupe: {
        date: "5.–6. Juni 2027",
        lieu: "Beim Barbecue Fest Paris, Chatou",
        texte: "60 Teams, zwei Wettkampftage auf Kugelgrill, Gasgrill und Smoker.",
      },
      piment: {
        date: "16. Mai und 5. Juni 2027",
        lieu: "Deauville, dann Chatou",
        texte: "Die französische Meisterschaft der scharfen Saucen: Halbfinale in der Normandie, Finale in Paris.",
      },
    },
  },
  nl: {
    titre: "Onze andere data",
    decouvrir: "Ontdekken",
    cartes: {
      "fest-normandie": {
        date: "15-16 mei 2027",
        lieu: "Renbaan van Deauville-Clairefontaine",
        texte: "Twee dagen barbecue en muziek: streetfood, concerten, themadorpen en kampioenschappen.",
      },
      "fest-paris": {
        date: "5-6 juni 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "Het barbecuefestival aan de rand van Parijs: streetfood, chefs, concerten en dj-sets.",
      },
      coupe: {
        date: "5-6 juni 2027",
        lieu: "Op Barbecue Fest Paris, Chatou",
        texte: "60 teams, twee wedstrijddagen op kettle, gas en smoker.",
      },
      piment: {
        date: "16 mei en 5 juni 2027",
        lieu: "Deauville, daarna Chatou",
        texte: "Het Franse kampioenschap hete sauzen: halve finale in Normandië, finale in Parijs.",
      },
    },
  },
  pt: {
    titre: "As nossas outras datas",
    decouvrir: "Descobrir",
    cartes: {
      "fest-normandie": {
        date: "15-16 de maio de 2027",
        lieu: "Hipódromo de Deauville-Clairefontaine",
        texte: "Dois dias de churrasco e música: street food, concertos, aldeias temáticas e campeonatos.",
      },
      "fest-paris": {
        date: "5-6 de junho de 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "O festival de churrasco às portas de Paris: street food, chefs, concertos e DJ sets.",
      },
      coupe: {
        date: "5-6 de junho de 2027",
        lieu: "No Barbecue Fest Paris, Chatou",
        texte: "60 equipas, dois dias de competição em kettle, gás e fumeiro.",
      },
      piment: {
        date: "16 de maio e 5 de junho de 2027",
        lieu: "Deauville e depois Chatou",
        texte: "O campeonato de França de molhos picantes: meia-final na Normandia, final em Paris.",
      },
    },
  },
  it: {
    titre: "Le nostre altre date",
    decouvrir: "Scopri",
    cartes: {
      "fest-normandie": {
        date: "15-16 maggio 2027",
        lieu: "Ippodromo di Deauville-Clairefontaine",
        texte: "Due giorni di barbecue e musica: street food, concerti, villaggi a tema e campionati.",
      },
      "fest-paris": {
        date: "5-6 giugno 2027",
        lieu: "Île des Impressionnistes, Chatou",
        texte: "Il festival del barbecue alle porte di Parigi: street food, chef, concerti e DJ set.",
      },
      coupe: {
        date: "5-6 giugno 2027",
        lieu: "Al Barbecue Fest Paris, Chatou",
        texte: "60 squadre, due giorni di gara su kettle, gas e affumicatore.",
      },
      piment: {
        date: "16 maggio e 5 giugno 2027",
        lieu: "Deauville, poi Chatou",
        texte: "Il campionato francese delle salse piccanti: semifinale in Normandia, finale a Parigi.",
      },
    },
  },
};

export default function AutresDates({ locale }: { locale: string }) {
  const t = TEXTES[locale] ?? TEXTES.en;
  return (
    <section aria-labelledby="autres-dates" className="flex flex-col gap-6 md:gap-8">
      <h2 id="autres-dates" className="font-affiche font-normal uppercase text-4xl md:text-5xl leading-[0.9]">
        {t.titre}
      </h2>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-8">
        {CARTES.map((c) => {
          const x = t.cartes[c.id];
          return (
            <li key={c.id} className="min-w-0">
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  pousser({
                    event: "outbound_ecosystem",
                    event_id: identifiantUnique(),
                    site: c.id,
                    location: window.location.pathname,
                  })
                }
                className="group flex h-full flex-col gap-3"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-charbon">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 290px, (min-width: 1024px) 22vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-sortie group-hover:scale-[1.04]"
                  />
                </div>
                <Etiquette ton="jaune" className="self-start text-xs md:text-sm">
                  {x.date}
                </Etiquette>
                <h3 className="font-affiche font-normal uppercase text-xl md:text-2xl leading-none">{c.nom}</h3>
                <p className="text-xs md:text-sm text-fumee -mt-1">{x.lieu}</p>
                <p className="text-[13px] md:text-sm leading-snug text-charbon/80">{x.texte}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-charbon">
                  <span className="lien-marque">{t.decouvrir}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-(--duree-ui) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
