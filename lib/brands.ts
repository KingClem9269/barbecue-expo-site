/**
 * Brand data loader — feeds the public exhibitor list (/exposants) and the
 * logo wall of /presentation-exposants.
 *
 * Source : Bunny Hunter, EN DIRECT. Chaque exposant remplit ses fiches marque
 * dans son espace exposant (expo.jpc-events.com) ; le site lit la lecture
 * publique de Bunny Hunter et se rafraîchit tout seul : une fiche modifiée
 * apparaît ici en une minute environ (DELAI_EXPOSANTS), sans import ni
 * redéploiement. Les logos et photos restent dans le stockage de Bunny Hunter.
 *
 * ── Réglage (Vercel + .env.local) ──
 *   BH_SUPABASE_ANON_KEY   clé publique de Bunny Hunter (la même que celle de
 *                          son application web). Sans elle, le site garde la
 *                          liste figée ci-dessous.
 *   BH_SUPABASE_URL        (facultatif) adresse du projet Bunny Hunter.
 *
 * Liste de secours : `content/brands/exposants-2027.json`, dernier import du
 * Drive (`npm run exposants`). Elle ne sert que si la clé n'est pas réglée, ou
 * si Bunny Hunter ne répond pas alors que le site n'a encore rien lu : dès
 * qu'une lecture a réussi, Next la garde et continue de la servir pendant une
 * panne (voir `getExhibitorBrands`).
 */

import type { Brand } from "./brands-shared";
import { marquesDepuisBunnyHunter, type ExposantBunnyHunter } from "./exposants-bunny-hunter";
import { SALON } from "./salon";
import { translateMany } from "./translate";
import exposantsFiges from "@/content/brands/exposants-2027.json";
import categoriesFixees from "@/content/brands/categories-2027.json";

const BUNNY_HUNTER = (process.env.BH_SUPABASE_URL || "https://mfgounaqnyzwkkjthntq.supabase.co").replace(/\/+$/, "");

/** Délai (secondes) avant qu'une fiche modifiée dans Bunny Hunter apparaisse ici. */
export const DELAI_EXPOSANTS = 60;

async function lireBunnyHunter(cle: string): Promise<Brand[]> {
  const url = `${BUNNY_HUNTER}/rest/v1/rpc/public_project_exhibitors?p_project_id=${SALON.bunnyHunterProjet}`;
  const res = await fetch(url, {
    headers: { apikey: cle, Authorization: `Bearer ${cle}`, Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
    // Au plus une lecture de Bunny Hunter par DELAI_EXPOSANTS, quel que soit le trafic.
    next: { revalidate: DELAI_EXPOSANTS, tags: ["exposants"] },
  });
  if (!res.ok) throw new Error(`Bunny Hunter a répondu ${res.status}`);

  const lignes: unknown = await res.json();
  if (!Array.isArray(lignes)) throw new Error("réponse de Bunny Hunter illisible");
  const liste = marquesDepuisBunnyHunter(lignes as ExposantBunnyHunter[], {
    stockage: `${BUNNY_HUNTER}/storage/v1/object/public/`,
    categoriesFixees: categoriesFixees as Record<string, Brand["categories"]>,
    avecStands: SALON.standsPublies,
  });
  // Un salon sans aucun exposant confirmé : plutôt une erreur de réglage.
  if (liste.length === 0) throw new Error("Bunny Hunter n'a renvoyé aucun exposant");
  return liste;
}

/**
 * Les marques exposantes, descriptions dans la langue de l'exposant.
 *
 * Les pages du site sont rendues à chaque visite : la lecture de Bunny Hunter
 * passe par le cache de données de Next. Passé DELAI_EXPOSANTS, la visite
 * suivante reçoit encore la liste en cache et déclenche une relecture en
 * arrière-plan ; si elle échoue, la liste en cache reste (seule une réponse
 * 200 la remplace). On n'arrive donc à la liste de secours que sans rien en
 * cache : jamais de page en erreur pour le visiteur.
 */
export async function getExhibitorBrands(): Promise<Brand[]> {
  const cle = process.env.BH_SUPABASE_ANON_KEY;
  if (!cle) return exposantsFiges as Brand[];
  try {
    return await lireBunnyHunter(cle);
  } catch (err) {
    console.warn("[exposants] lecture de Bunny Hunter impossible : liste de secours.", err);
    return exposantsFiges as Brand[];
  }
}

export async function getBrands(locale: string = "fr"): Promise<Brand[]> {
  return localizeDescriptions(await getExhibitorBrands(), locale);
}

/**
 * Translate each brand's description into `locale` (AI, batched + cached).
 * Source language is auto-detected by the model; already-in-locale text is
 * returned unchanged. Falls back to the original text on any failure.
 */
async function localizeDescriptions(brands: Brand[], locale: string): Promise<Brand[]> {
  const descriptions = brands.map((b) => b.description);
  const translated = await translateMany(descriptions, locale);
  return brands.map((b, i) => {
    const description = translated[i] ?? b.description;
    return description === undefined ? b : { ...b, description };
  });
}
