/**
 * Logos des marques présentes, rangés en deux lignes sans doublon : la
 * première défile vers la droite, la seconde vers la gauche (BrandLogoMarquee,
 * billetterie pro, présentation exposants). /pourquoi-exposer affiche les deux
 * à la suite. Fichiers dans public/content/images.
 *
 * Retirés le 2026-12-07 : Traeger, Oklahoma Joe's, Char-Griller, Le Marquier.
 */
export const LOGOS_LIGNE_1 = [
  "8dbe912df5_logo-weber-svg-1.png",
  "7a5907deca_napoleoin.png",
  "marque-blackstone.png",
  "9ffc7e2043_kamado-joe.png",
  "marque-gozney.png",
  "46a68bad93_ofyr2.png",
  "fd46ad7c34_monolith.png",
  "marque-hofats.png",
  "0710c00822_campingaz.png",
  "marque-bull.png",
  "c6aae8d21e_bastard.png",
  "marque-viandes-limousines.png",
  "406e7d7fe6_eno.png",
] as const;

export const LOGOS_LIGNE_2 = [
  "25eb4257c0_pitboss.png",
  "c03ec5ca0a_charbroil.png",
  "marque-kamado-sumo.png",
  "ce441e7ae5_masterbuilt.png",
  "marque-brabura.png",
  "efa4b26c2c_barbecook.png",
  "marque-mibrasa.png",
  "e332600512_soler2.png",
  "d37c7b4e80_grillobois.png",
  "marque-happyvore.png",
  "be7506edc9_ma-bonne-viande-x-barbecue-expo.png",
  "805fc19129_the-barbecue-compagnie-x-barbecue-expo.jpg",
  "d4a9d828f1_lake-montagnes-x-barbecue-expo.png",
] as const;

export const LOGOS_MARQUES = [...LOGOS_LIGNE_1, ...LOGOS_LIGNE_2];
