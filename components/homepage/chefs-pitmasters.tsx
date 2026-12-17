import { useTranslations } from "next-intl";
import { ComponentRenderer } from "@/lib/ComponentRenderer";
import {
  ChefCardBlok,
  ChefsAndPitmastersBlok,
  StoryblokComponentBase,
} from "@/types/storyblok";
import Carousel from "../primitives/Carousel";
import ChefCard from "../cards/ChefCard";

export function ChefsPitmasters({
  blok,
}: {
  blok: ChefsAndPitmastersBlok & StoryblokComponentBase;
}) {
  const t = useTranslations("chefsPitmasters");
  return (
    <div
      className="w-full py-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* Colonne 1: Description */}
        <div className="flex flex-col justify-start  element-basic-padding">
          {blok.content?.map((content: any) => (
            <ComponentRenderer blok={content} key={content._uid} />
          ))}
        </div>

        {/* Colonne 2: Chefs Carousel */}
        <div className="col-span-1 md:col-span-1 lg:col-span-2 overflow-x-hidden md:pt-16">
          {/*
            Les chefs affichés sont ceux de l'édition 2026 : on le dit au-dessus
            du carrousel (et pas sur les cartes), avec la programmation 2027 en
            cours de finalisation.
          */}
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 pb-4 text-sm leading-snug text-papier md:px-0 md:pb-5 md:text-base">
            <span className="inline-flex items-center gap-2 rounded-full bg-jaune px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-charbon">
              <span aria-hidden className="size-1.5 rounded-full bg-braise" />
              {t("badge")}
            </span>
            <span className="text-papier/80">{t("texte")}</span>
          </p>
          <div className="w-full">
            <Carousel>
              {blok.chefs?.map((chef: ChefCardBlok, index: number) => (
                <ChefCard
                  blok={chef}
                  index={index}
                  key={chef._uid || "chef-card"}
                />
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
}
