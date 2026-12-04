/**
 * Des fiches de Bunny Hunter à la liste des exposants du site.
 *
 * Bunny Hunter (expo.jpc-events.com) est l'outil où chaque exposant remplit
 * ses fiches marque : logo, description, liens, catégories, photos. Sa lecture
 * publique `public_project_exhibitors` renvoie une ligne par exposant confirmé
 * du salon, avec ses marques. Ce fichier ne fait que la conversion vers le
 * format `Brand` de la liste : aucun appel réseau ici (voir lib/brands.ts),
 * pour pouvoir le tester sans rien joindre.
 */

import type { Brand, BrandSocial } from "./brands-shared";
import { TAXONOMY, type CategoryKey, type SubCategoryKey } from "./exhibitor-taxonomy";

/** Catégorie du salon cochée par l'exposant (avec sa catégorie principale). */
export type CategorieBunnyHunter = {
  slug?: string | null;
  label_fr?: string | null;
  parent_label_fr?: string | null;
};

/** Fiche marque, telle que la renvoie Bunny Hunter. */
export type MarqueBunnyHunter = {
  id?: string | null;
  name?: string | null;
  logo_url?: string | null;
  description_fr?: string | null;
  website?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
  tiktok?: string | null;
  catalog_url?: string | null;
  categories?: CategorieBunnyHunter[] | null;
  /** Photos de la marque, dans l'ordre choisi par l'exposant. */
  photos?: string[] | null;
  catalogs?: string[] | null;
};

/** Exposant confirmé du salon, avec ses marques. */
export type ExposantBunnyHunter = MarqueBunnyHunter & {
  stand_numbers?: string[] | null;
  brands?: MarqueBunnyHunter[] | null;
};

export type OptionsConversion = {
  /**
   * Début des adresses d'images acceptées : le stockage public de Bunny
   * Hunter. Une image hébergée ailleurs (lien Drive, site de la marque) n'est
   * pas affichée : `next/image` refuse un hôte non déclaré et la page tombe.
   */
  stockage: string;
  /**
   * Catégories posées à la main pour les marques qui n'en ont coché aucune
   * (content/brands/categories-2027.json). Celles de l'exposant passent devant.
   * Le nom est comparé sans casse, accent ni ponctuation : « Maison Boteh »
   * vaut pour « MAISON-BOTEH », « VESSILS® » pour « Vessils ».
   */
  categoriesFixees?: Record<string, Brand["categories"]>;
  /** Afficher le numéro de stand (SALON.standsPublies). */
  avecStands?: boolean;
};

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/* ------------------------------------------------------------------ */
/*  Liens saisis par l'exposant (URL, domaine nu ou simple « @compte ») */
/* ------------------------------------------------------------------ */

function site(v?: string | null): string | undefined {
  const s = v?.trim();
  if (!s) return undefined;
  if (/^https?:\/\/\S+$/i.test(s)) return s;
  return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(s) ? `https://${s}` : undefined;
}

function reseau(v: string | null | undefined, prefixe?: string): string | undefined {
  const s = v?.trim();
  if (!s) return undefined;
  if (/^https?:\/\/\S+$/i.test(s)) return s;
  if (/^[\w.-]+\.[a-z]{2,}\/\S*$/i.test(s)) return `https://${s}`;
  const compte = s.replace(/^@/, "");
  return prefixe && /^[\w.]+$/.test(compte) ? `${prefixe}${compte}` : undefined;
}

function reseaux(m: MarqueBunnyHunter): BrandSocial | undefined {
  const social: BrandSocial = {
    instagram: reseau(m.instagram, "https://www.instagram.com/"),
    facebook: reseau(m.facebook),
    linkedin: reseau(m.linkedin),
    youtube: reseau(m.youtube),
    tiktok: reseau(m.tiktok, "https://www.tiktok.com/@"),
  };
  const remplis = Object.fromEntries(Object.entries(social).filter(([, v]) => Boolean(v)));
  return Object.keys(remplis).length ? (remplis as BrandSocial) : undefined;
}

/* ------------------------------------------------------------------ */
/*  Catégories : libellés français de Bunny Hunter → clés du site      */
/* ------------------------------------------------------------------ */

const cle = (s: string) => s.trim().toLowerCase().replace(/’/g, "'");

/**
 * Les deux outils partagent les mêmes libellés français (« Marques de
 * barbecues » › « Gaz ») : c'est par eux que l'on retrouve les clés du site.
 * Une catégorie inconnue du site est ignorée.
 */
export function categories(liste?: CategorieBunnyHunter[] | null): Brand["categories"] {
  const out: Partial<Record<CategoryKey, SubCategoryKey[]>> = {};
  for (const c of liste ?? []) {
    const principale = c.parent_label_fr || c.label_fr;
    if (!principale) continue;
    const cat = TAXONOMY.find((t) => cle(t.labels.fr) === cle(principale));
    if (!cat) continue;
    const sous = (out[cat.key] ??= []);
    if (!c.parent_label_fr || !c.label_fr) continue;
    const sub = cat.sub.find((x) => cle(x.labels.fr) === cle(c.label_fr as string))?.key;
    if (sub && !sous.includes(sub)) sous.push(sub);
  }
  return Object.keys(out).length ? out : undefined;
}

/* ------------------------------------------------------------------ */
/*  Conversion                                                         */
/* ------------------------------------------------------------------ */

/**
 * L'exposant et sa marque portent-ils le même nom ? Oui quand tous les mots de
 * l'un sont dans l'autre : « Livwise (Barbecook) » et « Barbecook », « Coeo
 * Design » et « COEO ». Le nom de l'exposant n'apprend alors rien de plus au
 * visiteur et n'est pas répété sous la marque.
 */
function memeNom(a: string, b: string): boolean {
  const mots = (s: string) => new Set(slugify(s).split("-").filter(Boolean));
  const [court, long] = [mots(a), mots(b)].sort((x, y) => x.size - y.size);
  return court.size > 0 && [...court].every((m) => long.has(m));
}

const IMAGE = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

function texte(v?: string | null): string | undefined {
  const s = v?.trim();
  return s || undefined;
}

function fiche(
  m: MarqueBunnyHunter,
  exposant: ExposantBunnyHunter,
  options: OptionsConversion,
  categoriesFixees: Map<string, Brand["categories"]>,
): Brand | null {
  const name = texte(m.name);
  if (!name) return null;
  const slug = slugify(name);
  if (!slug) return null;

  // Une image du stockage de Bunny Hunter, et bien une image : un logo déposé
  // en PDF ne s'affiche pas, le nom de la marque le remplace.
  const image = (v?: string | null) => {
    const s = v?.trim();
    return s && s.startsWith(options.stockage) && IMAGE.test(s.split(/[?#]/)[0]) ? s : undefined;
  };
  const nomExposant = texte(exposant.name);
  const description = texte(m.description_fr);
  const stands = (exposant.stand_numbers ?? []).map((s) => s.trim()).filter(Boolean);
  const fixees = categoriesFixees.get(slug);

  const brand: Brand = {
    slug,
    name,
    company: nomExposant && !memeNom(nomExposant, name) ? nomExposant : undefined,
    // Les catégories cochées par l'exposant ; à défaut, celles posées à la main.
    categories: categories(m.categories) ?? (fixees && Object.keys(fixees).length ? fixees : undefined),
    tier: "bronze",
    logo: image(m.logo_url),
    coverImage: (m.photos ?? []).map(image).find(Boolean),
    // Texte d'essai (« ohodajoda ») : au moins trois mots pour être publié.
    description: description && description.split(/\s+/).length >= 3 ? description : undefined,
    website: site(m.website),
    social: reseaux(m),
    catalogUrl: [...(m.catalogs ?? []), m.catalog_url].map(site).find(Boolean),
    stand: options.avecStands && stands.length ? stands.join(" · ") : undefined,
  };
  // Une clé absente plutôt qu'à `undefined` : la liste passe du serveur au navigateur.
  return Object.fromEntries(Object.entries(brand).filter(([, v]) => v !== undefined)) as Brand;
}

/**
 * Une fiche par marque ; un exposant sans marque déclarée garde une fiche à
 * son nom (avec ce qu'il a rempli pour sa société). Triée par nom.
 */
export function marquesDepuisBunnyHunter(
  exposants: ExposantBunnyHunter[],
  options: OptionsConversion,
): Brand[] {
  const liste: Brand[] = [];
  const pris = new Set<string>();
  const categoriesFixees = new Map(
    Object.entries(options.categoriesFixees ?? {}).map(([nom, c]) => [slugify(nom), c] as const),
  );

  for (const e of exposants) {
    const marques = (e.brands ?? []).filter((m) => texte(m.name));
    for (const m of marques.length ? marques : [e]) {
      const b = fiche(m, e, options, categoriesFixees);
      if (!b) continue;
      // Deux exposants peuvent présenter la même marque : une adresse par fiche.
      if (pris.has(b.slug)) {
        const base = `${b.slug}-${slugify(e.name ?? "") || "exposant"}`;
        let slug = base;
        for (let n = 2; pris.has(slug); n++) slug = `${base}-${n}`;
        b.slug = slug;
      }
      pris.add(b.slug);
      liste.push(b);
    }
  }

  return liste.sort((a, b) => a.name.localeCompare(b.name, "fr", { sensitivity: "base" }));
}
