import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";

/** Mentions légales, dans les 7 langues du site (le français fait foi). */

type Bloc = { titre: string; lignes: string[] };
type Contenu = { meta: string; titre: string; blocs: Bloc[]; confidentialite: string; lien: string };

const FR: Contenu = {
  meta: "Mentions légales — Barbecue Expo",
  titre: "Mentions légales",
  blocs: [
    {
      titre: "Éditeur du site",
      lignes: [
        "JPC EVENTS, SAS au capital de 63 080 €",
        "RCS Nanterre 825 256 902",
        "Route de la Pyramide, 75012 Paris, France",
        "info@barbecue-expo.fr · 09 83 90 16 15",
      ],
    },
    { titre: "Directeur de la publication", lignes: ["Clément Champault"] },
    {
      titre: "Hébergement",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis", "vercel.com"],
    },
    {
      titre: "Propriété intellectuelle",
      lignes: [
        "Les textes, photos, vidéos, logos et marques présents sur ce site sont la propriété de JPC EVENTS ou de leurs auteurs. Toute reproduction sans autorisation écrite est interdite.",
      ],
    },
  ],
  confidentialite: "Données personnelles et cookies :",
  lien: "politique de confidentialité",
};

const EN: Contenu = {
  meta: "Legal notice — Barbecue Expo",
  titre: "Legal notice",
  blocs: [
    {
      titre: "Publisher",
      lignes: [
        "JPC EVENTS, French SAS with a share capital of €63,080",
        "Registered in Nanterre under no. 825 256 902",
        "Route de la Pyramide, 75012 Paris, France",
        "info@barbecue-expo.fr · +33 9 83 90 16 15",
      ],
    },
    { titre: "Publication director", lignes: ["Clément Champault"] },
    {
      titre: "Hosting",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, USA", "vercel.com"],
    },
    {
      titre: "Intellectual property",
      lignes: [
        "The texts, photos, videos, logos and trademarks on this site belong to JPC EVENTS or their authors. Any reproduction without written permission is prohibited.",
      ],
    },
  ],
  confidentialite: "Personal data and cookies:",
  lien: "privacy policy",
};

const ES: Contenu = {
  meta: "Aviso legal · Barbecue Expo",
  titre: "Aviso legal",
  blocs: [
    {
      titre: "Editor del sitio",
      lignes: [
        "JPC EVENTS, SAS francesa con un capital social de 63 080 €",
        "Inscrita en el RCS de Nanterre con el n.º 825 256 902",
        "Route de la Pyramide, 75012 Paris, Francia",
        "info@barbecue-expo.fr · +33 9 83 90 16 15",
      ],
    },
    { titre: "Director de la publicación", lignes: ["Clément Champault"] },
    {
      titre: "Alojamiento",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos", "vercel.com"],
    },
    {
      titre: "Propiedad intelectual",
      lignes: [
        "Los textos, fotografías, vídeos, logotipos y marcas que figuran en este sitio son propiedad de JPC EVENTS o de sus autores. Queda prohibida cualquier reproducción sin autorización por escrito.",
      ],
    },
  ],
  confidentialite: "Datos personales y cookies:",
  lien: "política de privacidad",
};

const DE: Contenu = {
  meta: "Impressum · Barbecue Expo",
  titre: "Impressum",
  blocs: [
    {
      titre: "Betreiber der Website",
      lignes: [
        "JPC EVENTS, SAS französischen Rechts mit einem Kapital von 63.080 €",
        "Eingetragen im Handelsregister (RCS) Nanterre unter der Nr. 825 256 902",
        "Route de la Pyramide, 75012 Paris, Frankreich",
        "info@barbecue-expo.fr · +33 9 83 90 16 15",
      ],
    },
    { titre: "Verantwortlich für den Inhalt", lignes: ["Clément Champault"] },
    {
      titre: "Hosting",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, USA", "vercel.com"],
    },
    {
      titre: "Geistiges Eigentum",
      lignes: [
        "Die Texte, Fotos, Videos, Logos und Marken auf dieser Website sind Eigentum von JPC EVENTS oder ihrer jeweiligen Urheber. Jede Vervielfältigung ohne schriftliche Genehmigung ist untersagt.",
      ],
    },
  ],
  confidentialite: "Personenbezogene Daten und Cookies:",
  lien: "Datenschutzerklärung",
};

const NL: Contenu = {
  meta: "Juridische vermeldingen · Barbecue Expo",
  titre: "Juridische vermeldingen",
  blocs: [
    {
      titre: "Uitgever van de website",
      lignes: [
        "JPC EVENTS, Franse SAS met een maatschappelijk kapitaal van € 63.080",
        "Ingeschreven in het handelsregister (RCS) van Nanterre onder nr. 825 256 902",
        "Route de la Pyramide, 75012 Paris, Frankrijk",
        "info@barbecue-expo.fr · +33 9 83 90 16 15",
      ],
    },
    { titre: "Verantwoordelijke uitgever", lignes: ["Clément Champault"] },
    {
      titre: "Hosting",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, Verenigde Staten", "vercel.com"],
    },
    {
      titre: "Intellectuele eigendom",
      lignes: [
        "De teksten, foto's, video's, logo's en merken op deze website zijn eigendom van JPC EVENTS of van hun makers. Elke reproductie zonder schriftelijke toestemming is verboden.",
      ],
    },
  ],
  confidentialite: "Persoonsgegevens en cookies:",
  lien: "privacybeleid",
};

const PT: Contenu = {
  meta: "Menções legais · Barbecue Expo",
  titre: "Menções legais",
  blocs: [
    {
      titre: "Editor do site",
      lignes: [
        "JPC EVENTS, SAS de direito francês com um capital social de 63 080 €",
        "Registada no RCS de Nanterre sob o n.º 825 256 902",
        "Route de la Pyramide, 75012 Paris, França",
        "info@barbecue-expo.fr · +33 9 83 90 16 15",
      ],
    },
    { titre: "Diretor da publicação", lignes: ["Clément Champault"] },
    {
      titre: "Alojamento",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos", "vercel.com"],
    },
    {
      titre: "Propriedade intelectual",
      lignes: [
        "Os textos, fotografias, vídeos, logótipos e marcas presentes neste site são propriedade da JPC EVENTS ou dos respetivos autores. É proibida qualquer reprodução sem autorização escrita.",
      ],
    },
  ],
  confidentialite: "Dados pessoais e cookies:",
  lien: "política de privacidade",
};

const IT: Contenu = {
  meta: "Note legali · Barbecue Expo",
  titre: "Note legali",
  blocs: [
    {
      titre: "Editore del sito",
      lignes: [
        "JPC EVENTS, SAS di diritto francese con capitale sociale di 63.080 €",
        "Iscritta al RCS di Nanterre con il n. 825 256 902",
        "Route de la Pyramide, 75012 Paris, Francia",
        "info@barbecue-expo.fr · +33 9 83 90 16 15",
      ],
    },
    { titre: "Responsabile della pubblicazione", lignes: ["Clément Champault"] },
    {
      titre: "Hosting",
      lignes: ["Vercel Inc.", "440 N Barranca Ave #4133, Covina, CA 91723, Stati Uniti", "vercel.com"],
    },
    {
      titre: "Proprietà intellettuale",
      lignes: [
        "I testi, le foto, i video, i loghi e i marchi presenti su questo sito sono di proprietà di JPC EVENTS o dei rispettivi autori. È vietata qualsiasi riproduzione senza autorizzazione scritta.",
      ],
    },
  ],
  confidentialite: "Dati personali e cookie:",
  lien: "informativa sulla privacy",
};

const TEXTES: Record<string, Contenu> = { fr: FR, en: EN, es: ES, de: DE, nl: NL, pt: PT, it: IT };

/** Langue affichée : celle de l'URL si la page existe dans cette langue, sinon l'anglais. */
const langue = (locale: string) => (Object.hasOwn(TEXTES, locale) ? locale : "en");
const contenu = (locale: string) => TEXTES[langue(locale)];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = contenu(locale);
  return buildMetadata(locale, "/mentions-legales", { title: c.meta, description: c.blocs[0].lignes.join(" · ") });
}

export default async function MentionsLegalesPage() {
  const locale = await getLocale();
  const c = contenu(locale);

  return (
    <div className="bg-cream-50 text-ink-900 pt-32 md:pt-40 pb-20" lang={langue(locale)}>
      <article className="max-w-3xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl md:text-7xl leading-[0.95]" style={{ fontFamily: "SansPlomb-98, sans-serif" }}>
          {c.titre}
        </h1>
        {c.blocs.map((b) => (
          <section key={b.titre} className="mt-12">
            <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "SansPlomb-98, sans-serif" }}>{b.titre}</h2>
            <div className="mt-4 space-y-1 leading-relaxed text-ink-700">
              {b.lignes.map((l) => <p key={l}>{l}</p>)}
            </div>
          </section>
        ))}
        <p className="mt-12 text-ink-700">
          {c.confidentialite}{" "}
          <Link href="/confidentialite" className="underline underline-offset-2 hover:text-gold-700">{c.lien}</Link>.
        </p>
      </article>
    </div>
  );
}
