export const locales = ["en", "sl"] as const;
export type Locale = (typeof locales)[number];

export function homePath(locale: Locale) {
  return locale === "sl" ? "/sl" : "/";
}

export function workPath(locale: Locale, slug: string) {
  return `${locale === "sl" ? "/sl" : ""}/work/${slug}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "sl" : "en";
}
