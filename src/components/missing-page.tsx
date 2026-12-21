import Link from "next/link";
import { copy } from "@/data/copy";
import { homePath, type Locale } from "@/data/locales";
import { SiteHeader } from "./portfolio-shell";

export function MissingPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" className="shell missing">
        <p className="eyebrow">404</p>
        <h1>{t.notFoundTitle}</h1>
        <p>{t.notFoundText}</p>
        <Link className="button primary" href={homePath(locale)}>{t.returnHome}</Link>
      </main>
    </>
  );
}
