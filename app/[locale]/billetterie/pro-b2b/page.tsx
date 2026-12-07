import { getLocale } from "next-intl/server";
import PageBilletteriePro from "@/components/billetterie/pro/PageBilletteriePro";
import { contenuPro } from "@/components/billetterie/pro/contenu";
import { CHIFFRES, nombre } from "@/lib/chiffres";
import { buildMetadata } from "@/lib/seo";
import { SALON } from "@/lib/salon";

/**
 * Billetterie des visiteurs professionnels : même base que /billetterie
 * (mosaïque, présentation, module de vente collant), avec le discours pro et
 * le module Bunny Hunter « Billetterie Professionnels »
 * (components/billetterie/pro). Les prix suivent le palier en cours
 * (lib/billets.ts) : page régénérée toutes les heures.
 */

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const p = contenuPro(locale);
  return buildMetadata(locale, "/billetterie/pro-b2b", {
    title: `${p.meta.titre} — Barbecue Expo ${SALON.annee}`,
    description: p.meta.description({
      marques: nombre(CHIFFRES.marques2027, locale),
      pays: nombre(CHIFFRES.pays2027, locale),
    }),
  });
}

export default async function BilletterieProPage() {
  const locale = await getLocale();
  return <PageBilletteriePro locale={locale} />;
}
