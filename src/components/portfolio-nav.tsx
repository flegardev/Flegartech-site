"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

type NavLink = { href: string; label: string };
type Props = {
  links: NavLink[];
  primaryLabel: string;
  mobileLabel: string;
  menuLabel: string;
  themeLabel: string;
  locale: "en" | "sl";
  alternate: string;
  github: string;
};

export function PortfolioNav({ links, primaryLabel, mobileLabel, menuLabel, themeLabel, locale, alternate, github }: Props) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && disclosure.current?.open) {
        disclosure.current.open = false;
        trigger.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (disclosure.current?.open && !disclosure.current.contains(event.target as Node)) {
        disclosure.current.open = false;
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  const labels = locale === "en" ? ["Slovenščina", "sl", "SL"] : ["English", "en", "EN"];
  const githubLink = <a href={github}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>;

  return (
    <>
      <nav className="desktop-nav" aria-label={primaryLabel}>
        {links.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
        {githubLink}
      </nav>
      <div className="nav-actions">
        <a
          className="locale-link"
          href={alternate}
          lang={labels[1]}
          hrefLang={labels[1]}
          aria-label={labels[0]}
          onClick={(event) => {
            if (location.hash) event.currentTarget.href = alternate + location.hash;
          }}
        >{labels[2]}</a>
        <ThemeToggle label={themeLabel} />
        <details ref={disclosure} className="mobile-disclosure">
          <summary className="icon-control" ref={trigger} aria-label={menuLabel}>
            <Menu className="open-icon" size={21} aria-hidden="true" />
            <X className="close-icon" size={21} aria-hidden="true" />
          </summary>
          <nav className="mobile-nav" aria-label={mobileLabel}>
            {links.map(({ href, label }) => (
              <Link href={href} key={href} onClick={() => {
                if (disclosure.current) disclosure.current.open = false;
              }}>{label}</Link>
            ))}
            {githubLink}
          </nav>
        </details>
      </div>
    </>
  );
}
