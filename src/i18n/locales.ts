export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export function otherLocale(lang: Locale): Locale {
  return lang === "es" ? "en" : "es";
}
