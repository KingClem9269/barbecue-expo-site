import { buildMetadata } from "@/lib/seo";
import { getExhibitorBrands } from "@/lib/brands";
import PageCampagnes, { type LogoExposant } from "./PageCampagnes";
import { scriptHautDePage } from "./haut-de-page";
import { META_CAMPAGNES } from "./meta";

/**
 * « Ils exposent en 2027 » : les marques inscrites dont on a le logo, dans
 * l'ordre de la liste des exposants (lue dans Bunny Hunter, voir lib/brands.ts).
 * Barbecue Mag est le magazine de la maison, pas un exposant à mettre en avant.
 */
async function logos(): Promise<LogoExposant[]> {
  return (await getExhibitorBrands())
    .filter((b) => b.logo && b.slug !== "barbecue-mag")
    .slice(0, 12)
    .map((b) => ({ nom: b.name, src: b.logo as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildMetadata(locale, "/presentation-exposants", META_CAMPAGNES[locale] ?? META_CAMPAGNES.fr);
}

export default async function PresentationExposantsPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: scriptHautDePage("/presentation-exposants") }} />
      <PageCampagnes logos={await logos()} />
    </>
  );
}
