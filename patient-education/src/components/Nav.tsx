"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/navigation";

const navLinks = [
  { href: "/" as const, labelKey: "home" },
  { href: "/what-is-rectal-prolapse" as const, labelKey: "whatIsRectalProlapse" },
  { href: "/related-conditions" as const, labelKey: "relatedConditions" },
  { href: "/obstructed-defecation" as const, labelKey: "obstructedDefecation" },
  { href: "/combined-prolapse" as const, labelKey: "combinedProlapse" },
  { href: "/treatment" as const, labelKey: "treatment" },
  { href: "/faq" as const, labelKey: "faq" },
];

export default function Nav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-white shadow-sm border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Site title */}
          <Link
            href="/"
            className="text-rose-700 font-semibold text-base leading-tight max-w-[200px] sm:max-w-none"
          >
            {t("siteTitle")}
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ href, labelKey }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "bg-rose-50 text-rose-700"
                    : "text-stone-600 hover:text-rose-700 hover:bg-stone-50"
                }`}
              >
                {t(labelKey as Parameters<typeof t>[0])}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-md text-stone-600 hover:text-rose-700 hover:bg-stone-50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(({ href, labelKey }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "bg-rose-50 text-rose-700"
                    : "text-stone-600 hover:text-rose-700 hover:bg-stone-50"
                }`}
              >
                {t(labelKey as Parameters<typeof t>[0])}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
