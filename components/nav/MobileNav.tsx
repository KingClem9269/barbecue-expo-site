"use client";

import { useEffect, useRef, useState } from "react";
import type { MenuItemBlok } from "@/types/storyblok";
import { X } from "lucide-react";
import { MobileNavItem } from "./MobileNavItem";
import { MobileNavSubmenu } from "./MobileNavSubmenu";
import { MobileProNavItem } from "./MobileProNavItem";
import { Link } from "@/i18n/navigation";
import { NavLogo } from "./NavLogo";
import { useAudience } from "./AudienceContext";
import { PRO_MENU } from "./proMenu";
import { useLocale } from "next-intl";

const AUDIENCE_LABELS: Record<string, { b2c: string; pro: string }> = {
  fr: { b2c: "Grand Public", pro: "Pro" },
  en: { b2c: "Public", pro: "Pro" },
  es: { b2c: "Gran Público", pro: "Pro" },
  de: { b2c: "Publikum", pro: "Pro" },
  nl: { b2c: "Publiek", pro: "Pro" },
  pt: { b2c: "Público", pro: "Pro" },
  it: { b2c: "Pubblico", pro: "Pro" },
};

export const MobileNav = ({
  isOpen,
  menuItems,
  onClose,
  className,
}: {
  isOpen: boolean;
  menuItems: MenuItemBlok[];
  onClose: () => void;
  className?: string;
}) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const locale = useLocale();
  const { audience, setAudience } = useAudience();
  const audienceLabels = AUDIENCE_LABELS[locale] || AUDIENCE_LABELS.fr;

  // Lock body scroll while open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Focus : sur le bouton fermer à l'ouverture, rendu à l'élément d'origine
  // (le burger) à la fermeture.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    // Le panneau entre par la droite (côté du burger) : on le renvoie en
    // glissant vers la droite.
    if (diff < -60) onClose();
    setTouchStart(null);
  };

  return (
    <div
      className={`fixed inset-0 z-50 xl:hidden transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      } ${className || ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {/* Immersive full-screen panel */}
      <div
        className={`absolute inset-0 h-full w-full bg-ink-950 overflow-y-auto transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Ember radial glow in top-right for signature feel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-20 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-gold-500/20 via-ember-600/10 to-transparent blur-3xl"
        />

        {/* Header — logo + close */}
        <div className="relative flex items-center justify-between px-6 py-5 border-b border-white/10">
          <Link
            href="/"
            onClick={onClose}
            aria-label="Barbecue Expo 2027 — Homepage"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
          >
            <NavLogo color="white" className="w-32 h-10" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-cream-50 hover:border-gold-500 hover:text-gold-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        {/* Audience toggle on mobile — top of drawer */}
        <div className="relative px-6 pt-6">
          <div
            className="inline-flex items-center gap-1 bg-white/5 border border-white/15 rounded-full p-1 text-[11px] uppercase tracking-widest font-semibold"
            role="tablist"
            aria-label="Audience"
          >
            <Link
              href="/"
              onClick={() => {
                setAudience("b2c");
                onClose();
              }}
              role="tab"
              aria-selected={audience === "b2c"}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                audience === "b2c"
                  ? "bg-gold-500 text-ink-950"
                  : "text-white/80"
              }`}
            >
              {audienceLabels.b2c}
            </Link>
            <Link
              href="/pro"
              onClick={() => {
                setAudience("pro");
                onClose();
              }}
              role="tab"
              aria-selected={audience === "pro"}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                audience === "pro"
                  ? "bg-gold-500 text-ink-950"
                  : "text-white/80"
              }`}
            >
              {audienceLabels.pro}
            </Link>
          </div>
        </div>

        {/* Oversized menu items */}
        <nav className="relative px-6 py-6 pb-24">
          <ul className="list-none m-0 p-0 flex flex-col">
            {audience === "pro"
              ? PRO_MENU.map((item, index) => (
                  <MobileProNavItem
                    key={item.key}
                    item={item}
                    index={index}
                    onLinkClick={onClose}
                  />
                ))
              : menuItems.map((item, index) => {
                  const raw = item as MenuItemBlok;
                  // En mode Grand Public, on masque « Espace Pro & B2B » du sous-menu.
                  const menuItem: MenuItemBlok = raw.submenu
                    ? { ...raw, submenu: raw.submenu.filter((s) => !/b2b/i.test(s.label || "")) }
                    : raw;
                  const hasSubmenu =
                    menuItem.submenu && menuItem.submenu.length > 0;

                  if (hasSubmenu) {
                    return (
                      <MobileNavSubmenu
                        key={item._uid}
                        menuItem={menuItem}
                        onLinkClick={onClose}
                        index={index}
                      />
                    );
                  }

                  return (
                    <MobileNavItem
                      key={item._uid}
                      menuItem={menuItem}
                      onLinkClick={onClose}
                      index={index}
                    />
                  );
                })}
          </ul>
        </nav>
      </div>
    </div>
  );
};
