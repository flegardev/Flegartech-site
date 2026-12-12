import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { copy } from "@/data/copy";
import { alternateLocale, homePath, workPath, type Locale } from "@/data/locales";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "./brand-logo";
import { PortfolioNav } from "./portfolio-nav";

export function sectionHref(locale: Locale, section: string) {
  return `${homePath(locale)}#${section}`;
}

export function inquiryHref(locale: Locale) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(copy[locale].emailSubject)}`;
}

export function SiteHeader({ locale, slug }: { locale: Locale; slug?: string }) {
  const t = copy[locale];
  const other = alternateLocale(locale);
  const links = t.nav.map(([section, label]) => ({ href: sectionHref(locale, section), label }));
  return (
    <header className="site-header">
      <div className="shell nav-row">
        <Link href={homePath(locale)} className="brand-link" aria-label={t.altBrand}><BrandLogo /></Link>
        <PortfolioNav links={links} primaryLabel={t.primaryNav} mobileLabel={t.mobileNav}
          menuLabel={t.menuOpen} themeLabel={t.theme} locale={locale}
          alternate={slug ? workPath(other, slug) : homePath(other)} github={siteConfig.githubUrl} />
      </div>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <Link href={homePath(locale)} aria-label={t.altBrand}><BrandLogo /></Link>
        <nav aria-label={t.primaryNav}>
          {t.nav.map(([section, label]) => <Link href={sectionHref(locale, section)} key={section}>{label}</Link>)}
        </nav>
        <address>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
          <a href={siteConfig.githubUrl}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
        </address>
      </div>
      <div className="shell footer-baseline">
        <span>© {new Date().getFullYear()} Tini Flegar</span><span>{t.location}</span>
      </div>
    </footer>
  );
}
