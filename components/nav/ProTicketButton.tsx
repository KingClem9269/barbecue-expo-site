"use client";
import { useLocale } from "next-intl";
import { TicketMenu } from "./TicketMenu";

const LABELS: Record<string, string> = {
  fr: "Billetterie Pro",
  en: "Pro Tickets",
  es: "Entradas Pro",
  de: "Pro-Tickets",
  nl: "Pro-tickets",
  pt: "Bilhetes Pro",
  it: "Biglietti Pro",
};

/** Bouton billetterie du parcours Pro : clic vers la billetterie pro, même menu déroulant au survol. */
export function ProTicketButton() {
  const locale = useLocale();
  const label = LABELS[locale] || LABELS.fr;
  return <TicketMenu href="/billetterie/pro-b2b" label={label} />;
}
