"use client";

import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { identifiantUnique, pousser } from "@/lib/mesure";

/** Lien « Billetterie pro » de /billetterie : le clic pousse `pro_link_click` au dataLayer (GTM → GA4). */
export default function LienBilletteriePro({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Link
      href="/billetterie/pro-b2b"
      className={className}
      onClick={(e) => pousser({ event: "pro_link_click", event_id: identifiantUnique(), link_url: e.currentTarget.href })}
    >
      {children}
    </Link>
  );
}
