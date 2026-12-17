"use client";

import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";

const LOVABLE_BASE_URL = "https://cookingshow2026.lovable.app";

export default function CookingShowWidget({
  blok,
}: {
  blok?: { _uid?: string; [key: string]: unknown };
}) {
  const locale = useLocale();
  const t = useTranslations("cookingShowWidget");

  const iframeLocale = locale === "fr" ? "fr" : "en";
  const src = `${LOVABLE_BASE_URL}/${iframeLocale}`;
  const title = t("title");

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Le programme ci-dessous est celui de 2026 : on annonce que 2027 arrive. */}
      <p className="mx-auto flex items-center gap-3 rounded-full bg-jaune px-5 py-2.5 text-center text-sm font-semibold text-charbon md:text-base">
        <span aria-hidden className="relative flex size-2.5 shrink-0">
          <span className="absolute inline-flex size-full rounded-full bg-braise opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 rounded-full bg-braise" />
        </span>
        {t("finalisation")}
      </p>
      <div className="w-full overflow-hidden rounded-xl">
        <iframe
          src={src}
          width="100%"
          height={2200}
          frameBorder={0}
          title={title}
          className="cooking-show-widget-iframe"
          style={{
            border: "none",
            borderRadius: "12px",
            display: "block",
            width: "100%",
          }}
        />
      </div>
    </div>
  );
}
