"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const dark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("flegardev-theme", next); } catch { /* The active theme still works. */ }
  }

  return (
    <button type="button" className="icon-control theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <Sun className="sun" size={18} aria-hidden="true" />
      <Moon className="moon" size={18} aria-hidden="true" />
    </button>
  );
}
