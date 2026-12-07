"use client";

import type { ReactNode } from "react";
import { identifiantUnique, pousser } from "@/lib/mesure";
import { cn } from "@/lib/utils";

/**
 * Lien vers le module de réservation des masterclasses (Bunny Hunter). Le clic
 * pousse `masterclass_reserver_click` au dataLayer (chef et session quand le
 * bouton en vise une) : à brancher dans GTM si Pierre veut le suivre.
 */
export default function BoutonReserver({
  href,
  children,
  className,
  chef,
  session,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  chef?: string;
  session?: string;
}) {
  return (
    <a
      href={href}
      onClick={() =>
        pousser({
          event: "masterclass_reserver_click",
          event_id: identifiantUnique(),
          ...(chef ? { chef } : {}),
          ...(session ? { session } : {}),
        })
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 font-affiche uppercase leading-none tracking-[0.02em] transition-colors duration-(--duree-ui) ease-sortie active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-jaune focus-visible:ring-offset-2",
        className,
      )}
    >
      {children}
    </a>
  );
}
