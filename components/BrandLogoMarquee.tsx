"use client";

import Image from "next/image";
import MarqueePause from "@/components/primitives/MarqueePause";
import { LOGOS_LIGNE_1, LOGOS_LIGNE_2 } from "@/lib/logos-marques";

/**
 * Two-row infinite logo marquee, two different sets of logos (no duplicate
 * between rows, see lib/logos-marques).
 * Row 1 scrolls left → right (scroll-right keyframe).
 * Row 2 scrolls right → left (scroll keyframe).
 * Duration grows with the number of logos so the speed stays the same.
 * Logos sit in light cards so they stay visible on any background.
 * Each row renders the list ×3 for a seamless -33.333% loop.
 * `taille="petit"` : cartes plus petites, pour une colonne de texte
 * (billetterie pro) ; `fade="papier"` : fondu des bords sur fond papier.
 */



function LogoCard({ file, petit }: { file: string; petit: boolean }) {
  return (
    <div
      className={`shrink-0 flex items-center justify-center bg-cream-50 rounded-sm border border-ink-900/10 ${
        petit ? "w-28 md:w-32 h-16 md:h-[4.5rem] mx-1.5 p-3" : "w-36 md:w-44 h-20 md:h-24 mx-2 p-4"
      }`}
    >
      <Image
        src={`/content/images/${file}`}
        alt=""
        width={140}
        height={64}
        className="w-auto h-auto max-h-full max-w-full object-contain mix-blend-darken"
      />
    </div>
  );
}

function Row({
  files,
  animation,
  duration,
  petit,
}: {
  files: readonly string[];
  animation: string;
  duration: string;
  petit: boolean;
}) {
  const tripled = [...files, ...files, ...files];
  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max marquee-track"
        style={{ "--marquee-name": animation, "--marquee-duration": duration } as React.CSSProperties}
      >
        {tripled.map((f, i) => (
          <LogoCard key={`${f}-${i}`} file={f} petit={petit} />
        ))}
      </div>
    </div>
  );
}

const FONDUS = { dark: "from-ink-950", cream: "from-cream-100", papier: "from-papier" } as const;

export default function BrandLogoMarquee({
  fade = "dark",
  taille = "normal",
}: {
  fade?: keyof typeof FONDUS;
  taille?: "normal" | "petit";
}) {
  const petit = taille === "petit";
  const fadeR = FONDUS[fade];
  const fadeL = FONDUS[fade];
  return (
    <div data-marquee className="flex flex-col gap-3">
      <div className={`relative flex flex-col ${petit ? "gap-2.5" : "gap-3 md:gap-4"}`}>
        {/* Row 1 — left → right */}
        <Row files={LOGOS_LIGNE_1} animation="scroll-right" duration={`${Math.round(LOGOS_LIGNE_1.length * 2.6)}s`} petit={petit} />
        {/* Row 2 — right → left */}
        <Row files={LOGOS_LIGNE_2} animation="scroll" duration={`${Math.round(LOGOS_LIGNE_2.length * 3.1)}s`} petit={petit} />

        {/* Edge fades — couleur selon le fond (sombre par défaut, crème sur fond clair) */}
        <div className={`pointer-events-none absolute inset-y-0 left-0 ${petit ? "w-10 md:w-16" : "w-16 md:w-32"} bg-gradient-to-r ${fadeR} to-transparent`} aria-hidden="true" />
        <div className={`pointer-events-none absolute inset-y-0 right-0 ${petit ? "w-10 md:w-16" : "w-16 md:w-32"} bg-gradient-to-l ${fadeL} to-transparent`} aria-hidden="true" />
      </div>
      <div className="flex justify-end">
        <MarqueePause tone={fade === "dark" ? "light" : "dark"} />
      </div>
    </div>
  );
}
