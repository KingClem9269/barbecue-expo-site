import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import LienBilletteriePro from "./LienBilletteriePro";

/**
 * Les deux intercalaires posés sur le cadre du module de vente : « Grand
 * public » et « Professionnels ». Celui de la page en cours est jaune et se
 * fond dans le cadre ; l'autre mène à l'autre billetterie (/billetterie ou
 * /billetterie/pro-b2b). Sur la billetterie grand public, l'intercalaire pro
 * pose la question « Vous êtes professionnel ? ».
 */

type Libelles = {
  /** nom du groupe pour les lecteurs d'écran */
  groupe: string;
  grandPublic: string;
  /** intercalaire pro de la page en cours (billetterie pro) */
  pro: string;
  /** intercalaire pro vu depuis la billetterie grand public */
  proQuestion: string;
};

const LIBELLES: Record<string, Libelles> = {
  fr: { groupe: "Type de billet", grandPublic: "Grand public", pro: "Professionnels", proQuestion: "Vous êtes professionnel ?" },
  en: { groupe: "Ticket type", grandPublic: "General public", pro: "Trade visitors", proQuestion: "Trade visitor?" },
  es: { groupe: "Tipo de entrada", grandPublic: "Gran público", pro: "Profesionales", proQuestion: "¿Es profesional?" },
  de: { groupe: "Ticketart", grandPublic: "Publikum", pro: "Fachbesucher", proQuestion: "Fachbesucher?" },
  nl: { groupe: "Tickettype", grandPublic: "Publiek", pro: "Professionals", proQuestion: "Professional?" },
  pt: { groupe: "Tipo de bilhete", grandPublic: "Grande público", pro: "Profissionais", proQuestion: "É profissional?" },
  it: { groupe: "Tipo di biglietto", grandPublic: "Grande pubblico", pro: "Professionisti", proQuestion: "Sei un professionista?" },
};

const BASE =
  "inline-flex items-center gap-1.5 font-affiche uppercase leading-none tracking-[0.02em] whitespace-nowrap px-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-charbon";
/** L'intercalaire de la page en cours : jaune, plus haut, soudé au cadre. */
const ACTIF = "bg-jaune text-charbon text-xl pt-3 pb-2";
/** L'autre : sombre, en retrait, il s'éclaire au survol. */
const LIEN =
  "bg-charbon text-papier text-lg pt-2.5 pb-1.5 transition-colors duration-(--duree-ui) hover:text-jaune focus-visible:ring-jaune";

export default function OngletsPublic({ actif, locale }: { actif: "public" | "pro"; locale: string }) {
  const t = LIBELLES[locale] || LIBELLES.fr;
  const fleche = <ArrowUpRight aria-hidden className="h-4 w-4 -translate-y-px shrink-0" strokeWidth={2.5} />;

  return (
    <nav aria-label={t.groupe} className="flex items-end gap-1">
      {actif === "public" ? (
        <span aria-current="page" className={cn(BASE, ACTIF)}>
          {t.grandPublic}
        </span>
      ) : (
        <Link href="/billetterie" className={cn(BASE, LIEN)}>
          {t.grandPublic}
          {fleche}
        </Link>
      )}
      {actif === "pro" ? (
        <span aria-current="page" className={cn(BASE, ACTIF)}>
          {t.pro}
        </span>
      ) : (
        <LienBilletteriePro className={cn(BASE, LIEN)}>
          {t.proQuestion}
          {fleche}
        </LienBilletteriePro>
      )}
    </nav>
  );
}
