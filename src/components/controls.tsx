"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const pages = ["Home", "Work", "Lab", "About", "Resume", "Contact"];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState("system");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "system");
  }, []);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const outside = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest("#nav,.menu")) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header>
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <svg width="37" height="36" viewBox="0 0 40 36" aria-hidden="true" fill="currentColor">
            <path d="M1 3h5v12L16 3h6L10 17l12 16h-7L6 20v13H1ZM22 3h5v12h7V3h5v30h-5V20h-7v13h-5Z" />
          </svg>
          Khalid Hosein
        </Link>
        <button
          ref={trigger}
          className="menu"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" aria-label="Main" data-open={open}>
          {pages.map((label) => {
            const href = label === "Home" ? "/" : `/${label.toLowerCase()}`;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={
                  path === href ? "page" : path.startsWith(`${href}/`) ? "location" : undefined
                }
              >
                {label === "Lab" ? "Engineering Lab" : label}
              </Link>
            );
          })}
        </nav>
        <label className="theme">
          <span aria-hidden="true">◑</span>
          <select
            aria-label="Color theme"
            value={theme}
            onChange={(e) => {
              const t = e.target.value;
              setTheme(t);
              document.documentElement.dataset.theme = t;
              try {
                localStorage.setItem("theme", t);
              } catch {
                /* session only */
              }
            }}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>
    </header>
  );
}
export function Print() {
  return (
    <button type="button" className="button print" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
