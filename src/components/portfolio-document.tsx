import type { ReactNode } from "react";
import { Baskervville, Geist, Geist_Mono } from "next/font/google";
import { copy } from "@/data/copy";
import type { Locale } from "@/data/locales";
import { SiteFooter } from "./portfolio-shell";
import "@/app/globals.css";

const serif = Baskervville({ subsets: ["latin", "latin-ext"], variable: "--font-serif", display: "swap" });
const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap", preload: false });

const restoreTheme = "try{const t=localStorage.getItem('flegardev-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}";

export function PortfolioDocument({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <a className="skip-link" href="#main">{copy[locale].skip}</a>
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
