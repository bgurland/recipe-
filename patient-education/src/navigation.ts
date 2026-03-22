import { createNavigation } from "next-intl/navigation";

export const locales = ["en", "es", "pt", "zh", "ko", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const rtlLocales: Locale[] = ["ar"];

export const { Link, redirect, usePathname, useRouter } = createNavigation({
  locales,
});
