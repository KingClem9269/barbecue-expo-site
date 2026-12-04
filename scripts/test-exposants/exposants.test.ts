/**
 * Conversion des fiches de Bunny Hunter vers la liste des exposants du site
 * (lib/exposants-bunny-hunter.ts). Aucun appel réseau : `npm run test:exposants`.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  categories,
  marquesDepuisBunnyHunter,
  slugify,
  type ExposantBunnyHunter,
} from "../../lib/exposants-bunny-hunter";

const STOCKAGE = "https://bh.example/storage/v1/object/public/";
const options = { stockage: STOCKAGE };

const exposant = (surcharge: Partial<ExposantBunnyHunter> = {}): ExposantBunnyHunter => ({
  id: "e1",
  name: "Favex",
  stand_numbers: ["A10", "A12"],
  brands: [
    {
      id: "m1",
      name: "Enders",
      logo_url: `${STOCKAGE}exhibitor-assets/logos/enders.png`,
      description_fr: "Enders fabrique des barbecues à gaz depuis 1883.",
      website: "enders-france.fr",
      instagram: "@enders_france",
      facebook: "",
      linkedin: "https://www.linkedin.com/company/enders",
      youtube: null,
      tiktok: "enders",
      categories: [
        { slug: "bbq-marques", label_fr: "Marques de barbecues", parent_label_fr: null },
        { slug: "bbq-gaz", label_fr: "Gaz", parent_label_fr: "Marques de barbecues" },
        { slug: "bbq-plancha", label_fr: "Plancha", parent_label_fr: "Marques de barbecues" },
        { slug: "comb-gaz", label_fr: "Gaz", parent_label_fr: "Combustibles" },
      ],
      photos: ["https://drive.google.com/file/d/abc/view", `${STOCKAGE}exhibitor-assets/brands/m1/photos/stand.jpg`],
      catalogs: [`${STOCKAGE}exhibitor-assets/brands/m1/catalogue.pdf`],
    },
  ],
  ...surcharge,
});

describe("une fiche marque de Bunny Hunter", () => {
  const [b] = marquesDepuisBunnyHunter([exposant()], options);

  it("garde le nom de la marque, et l'exposant quand il porte un autre nom", () => {
    assert.equal(b.name, "Enders");
    assert.equal(b.slug, "enders");
    assert.equal(b.company, "Favex");
    assert.equal(b.tier, "bronze");
  });

  it("reprend le logo et la première photo du stockage de Bunny Hunter, pas une image hébergée ailleurs", () => {
    assert.equal(b.logo, `${STOCKAGE}exhibitor-assets/logos/enders.png`);
    assert.equal(b.coverImage, `${STOCKAGE}exhibitor-assets/brands/m1/photos/stand.jpg`);
    const [ailleurs] = marquesDepuisBunnyHunter(
      [exposant({ brands: [{ name: "Enders", logo_url: "https://autre.example/logo.png", photos: ["https://drive.google.com/x"] }] })],
      options,
    );
    assert.equal(ailleurs.logo, undefined);
    assert.equal(ailleurs.coverImage, undefined);
  });

  it("n'affiche pas un logo déposé en PDF : le nom de la marque le remplace", () => {
    const [pdf] = marquesDepuisBunnyHunter(
      [exposant({ brands: [{ name: "Biogrill", logo_url: `${STOCKAGE}logos/logo_1.pdf`, photos: [`${STOCKAGE}photos/Stand.JPG?v=2`] }] })],
      options,
    );
    assert.equal(pdf.logo, undefined);
    assert.equal(pdf.coverImage, `${STOCKAGE}photos/Stand.JPG?v=2`);
  });

  it("complète les liens saisis à moitié (domaine nu, @compte) et laisse de côté les champs vides", () => {
    assert.equal(b.website, "https://enders-france.fr");
    assert.deepEqual(b.social, {
      instagram: "https://www.instagram.com/enders_france",
      linkedin: "https://www.linkedin.com/company/enders",
      tiktok: "https://www.tiktok.com/@enders",
    });
    assert.equal(b.catalogUrl, `${STOCKAGE}exhibitor-assets/brands/m1/catalogue.pdf`);
  });

  it("écarte un lien qui n'en est pas un", () => {
    const [x] = marquesDepuisBunnyHunter(
      [exposant({ brands: [{ name: "Taille de Pierre 17", website: "Taille de pierre 17", instagram: "La forge de xav" }] })],
      options,
    );
    assert.equal(x.website, undefined);
    assert.equal(x.social, undefined);
    assert.equal("social" in x, false);
  });

  it("range les catégories du salon sous les clés du site, catégorie principale d'abord", () => {
    assert.deepEqual(b.categories, { barbecue: ["gas", "plancha"], fuels: ["gas"] });
    assert.deepEqual(Object.keys(b.categories ?? {}), ["barbecue", "fuels"]);
  });

  it("n'affiche le stand que si le salon les publie", () => {
    assert.equal(b.stand, undefined);
    const [avec] = marquesDepuisBunnyHunter([exposant()], { ...options, avecStands: true });
    assert.equal(avec.stand, "A10 · A12");
  });

  it("ne publie pas un texte d'essai", () => {
    const [x] = marquesDepuisBunnyHunter([exposant({ brands: [{ name: "Enders", description_fr: "ohodajoda" }] })], options);
    assert.equal(x.description, undefined);
  });
});

describe("les catégories", () => {
  it("une sous-catégorie seule suffit à poser sa catégorie principale", () => {
    assert.deepEqual(categories([{ label_fr: "Rubs", parent_label_fr: "Sauces & épices" }]), { sauces: ["rubs"] });
  });

  it("une catégorie sans sous-catégorie, ou écrite avec une apostrophe courbe, est reconnue", () => {
    assert.deepEqual(categories([{ label_fr: "Alcools & spiritueux" }]), { alcohol: [] });
    assert.deepEqual(categories([{ label_fr: "Cuisine & aménagement d’extérieur" }]), { "outdoor-kitchen": [] });
  });

  it("une catégorie inconnue du site est ignorée", () => {
    assert.equal(categories([{ label_fr: "Jardinage" }]), undefined);
    assert.equal(categories([]), undefined);
    assert.equal(categories(null), undefined);
  });

  it("celles de l'exposant passent devant celles posées à la main, qui servent à défaut", () => {
    const fixees = { Enders: { accessories: ["utensils"] }, "Barbecue Mag": {} };
    const [coche] = marquesDepuisBunnyHunter([exposant()], { ...options, categoriesFixees: fixees });
    assert.deepEqual(Object.keys(coche.categories ?? {}), ["barbecue", "fuels"]);
    const [rien] = marquesDepuisBunnyHunter([exposant({ brands: [{ name: "Enders" }] })], { ...options, categoriesFixees: fixees });
    assert.deepEqual(rien.categories, { accessories: ["utensils"] });
    const [mag] = marquesDepuisBunnyHunter([exposant({ name: "Barbecue Mag", brands: [{ name: "Barbecue Mag" }] })], { ...options, categoriesFixees: fixees });
    assert.equal(mag.categories, undefined);
  });

  it("les catégories posées à la main se retrouvent malgré la casse, les tirets et les symboles", () => {
    const fixees = { "Maison Boteh": { alcohol: [] }, "VESSILS®": { accessories: ["utensils"] } };
    const liste = marquesDepuisBunnyHunter(
      [
        exposant({ name: "MAISON-BOTEH", brands: [{ name: "MAISON-BOTEH" }] }),
        exposant({ name: "Vessils", brands: [{ name: "Vessils" }] }),
      ],
      { ...options, categoriesFixees: fixees },
    );
    assert.deepEqual(liste.map((b) => [b.name, b.categories]), [
      ["MAISON-BOTEH", { alcohol: [] }],
      ["Vessils", { accessories: ["utensils"] }],
    ]);
  });
});

describe("la liste", () => {
  it("une fiche par marque, triée par nom sans tenir compte des accents ni de la casse", () => {
    const liste = marquesDepuisBunnyHunter(
      [
        exposant({ name: "Fyron Group", brands: [{ name: "The Bastard" }, { name: "OFYR" }, { name: "Grill Guru" }] }),
        exposant({ name: "Höfats", brands: [{ name: "höfats" }] }),
        exposant({ name: "Épices du Sud", brands: [{ name: "Épices du Sud" }] }),
      ],
      options,
    );
    assert.deepEqual(liste.map((b) => b.name), ["Épices du Sud", "Grill Guru", "höfats", "OFYR", "The Bastard"]);
    assert.deepEqual(liste.map((b) => b.company), [undefined, "Fyron Group", undefined, "Fyron Group", "Fyron Group"]);
  });

  it("ne répète pas l'exposant sous la marque quand l'un des deux noms contient l'autre", () => {
    const societe = (exposantNom: string, marque: string) =>
      marquesDepuisBunnyHunter([exposant({ name: exposantNom, brands: [{ name: marque }] })], options)[0].company;
    assert.equal(societe("Livwise (Barbecook)", "Barbecook"), undefined);
    assert.equal(societe("Coeo Design", "COEO"), undefined);
    assert.equal(societe("Belle Gnôle", "Belle Gnôle par Côquetelers"), undefined);
    assert.equal(societe("Bradley Smoker /Grakka Limited", "Bradley Smoker"), undefined);
    assert.equal(societe("Barbecue Co", "Barbecue & Co"), undefined);
    assert.equal(societe("Weber", "Blackstone"), "Weber");
    assert.equal(societe("Planet Outdoor", "Monolith"), "Planet Outdoor");
    // un mot en commun ne suffit pas
    assert.equal(societe("Barbecue Bolzer", "Barbecue Mag"), "Barbecue Bolzer");
  });

  it("un exposant sans marque déclarée garde une fiche à son nom", () => {
    const [b] = marquesDepuisBunnyHunter(
      [{ id: "e2", name: "Napoleon", website: "https://www.napoleon.com", logo_url: `${STOCKAGE}logos/napoleon.png`, brands: [] }],
      options,
    );
    assert.deepEqual(b, { slug: "napoleon", name: "Napoleon", tier: "bronze", logo: `${STOCKAGE}logos/napoleon.png`, website: "https://www.napoleon.com" });
  });

  it("deux exposants qui présentent la même marque gardent chacun leur fiche", () => {
    const liste = marquesDepuisBunnyHunter(
      [
        exposant({ name: "Barbecue Co", brands: [{ name: "Moddern" }] }),
        exposant({ name: "Planet Outdoor", brands: [{ name: "Moddern" }] }),
        exposant({ name: "Planet Outdoor", brands: [{ name: "MODDERN" }] }),
      ],
      options,
    );
    assert.deepEqual(liste.map((b) => b.slug), ["moddern", "moddern-planet-outdoor", "moddern-planet-outdoor-2"]);
  });

  it("une marque sans nom est ignorée, une réponse d'avant l'ajout des réseaux et photos reste lisible", () => {
    const liste = marquesDepuisBunnyHunter(
      [exposant({ brands: [{ name: "  " }, { name: "Enders", instagram: "enders", category: "bbq" } as never] })],
      options,
    );
    assert.equal(liste.length, 1);
    assert.deepEqual(liste[0].social, { instagram: "https://www.instagram.com/enders" });
  });

  it("slugify", () => {
    assert.equal(slugify(" Barbecue & Co "), "barbecue-co");
    assert.equal(slugify("Höfats"), "hofats");
    assert.equal(slugify("Grill'O Bois"), "grill-o-bois");
  });
});
