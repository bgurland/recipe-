"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/navigation";
import { locales, type Locale } from "@/navigation";

const localeLabels: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  pt: "PT",
  zh: "中文",
  ko: "한국어",
  ar: "AR",
};

// Only English has translations currently; others are marked coming soon
const activeLocales: Locale[] = ["en"];

export default function LanguageSwitcher() {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (next: Locale) => {
    if (!activeLocales.includes(next)) return;
    router.replace(pathname, { locale: next });
  };

  return (
    <div className="flex items-center gap-1" aria-label={t("languageLabel")}>
      {locales.map((l) => {
        const isActive = l === locale;
        const isAvailable = activeLocales.includes(l);
        return (
          <button
            key={l}
            onClick={() => handleChange(l)}
            disabled={!isAvailable}
            title={isAvailable ? localeLabels[l] : `${localeLabels[l]} — ${t("comingSoon")}`}
            className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
              isActive
                ? "bg-rose-700 text-white"
                : isAvailable
                ? "text-stone-600 hover:bg-stone-100"
                : "text-stone-300 cursor-not-allowed"
            }`}
          >
            {localeLabels[l]}
          </button>
        );
      })}
    </div>
  );
}
