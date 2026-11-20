"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { inscrireNewsletter } from "@/lib/newsletter";
import { identifiantUnique, pousser } from "@/lib/mesure";

/**
 * Newsletter du pied de page (envoi : lib/newsletter.ts).
 * L'inscription a lieu sur la page → l'événement `newsletter_signup` part au
 * dataLayer (GTM le transmet à GA4).
 */
export default function Newsletter() {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await inscrireNewsletter(email);

      if (!res.ok) {
        setStatus("error");
        setMessage(res.message || t("error_unexpected"));
        return;
      }

      setStatus("success");
      setMessage(res.message || t("success"));
      // Conversion : inscription newsletter réussie (GTM → GA4)
      pousser({ event: "newsletter_signup", event_id: identifiantUnique(), method: "footer" });
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(t("error_unexpected"));
    }
  };

  const headline = t("headline");
  const description = t("description");

  return (
    <div className="newsletter-widget w-full pt-8 pb-8 px-4 md:px-8 lg:px-16 xl:px-64 bg-primary">
      <div className="flex flex-col gap-4 rounded-lg">
        <h3 className="text-white font-sans-plomb text-2xl md:text-3xl">
          {headline}
        </h3>
        {description && (
          <p className="text-white font-inter-tight text-sm md:text-base">
            {description}
          </p>
        )}

        {status === "success" ? (
          <p className="text-white font-inter-tight py-2">{message}</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
            noValidate
          >
            <div className="flex flex-col sm:flex-row gap-2 max-w-xl">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("placeholder")}
                disabled={status === "loading"}
                required
                className="flex-1 min-w-0 px-4 py-3 rounded-sm bg-white text-primary font-inter-tight placeholder:text-primary/60 focus:outline-none focus:ring-2 focus:ring-gold-500 disabled:opacity-60"
                aria-label={t("placeholder")}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-7 py-3 rounded-sm bg-gold-500 hover:bg-gold-300 text-ink-950 font-bold uppercase tracking-widest text-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? t("loading") : t("button")}
              </button>
            </div>
            {status === "error" && message && (
              <p className="text-sm font-inter-tight text-[#ffb4a8]">{message}</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
