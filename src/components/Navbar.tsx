"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { me } from "@/lib/data";

const NAV_LINKS = [
  { id: "hero", label: "Home", href: "/#hero" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar({ initialActive = "hero" }: { initialActive?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(initialActive);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved =
      (localStorage.getItem("theme") as "dark" | "light" | null) || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);

    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      // Scroll-spy based on section vertical offsets
      const scrollPos = window.scrollY + 140;
      let current = initialActive;
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [initialActive]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <>
      <header
        id="header"
        className={`site-header w-full ${scrolled ? "fixed-top" : "relative z-40"}`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Signature Brand Logo */}
          <Link
            href="/#hero"
            className="flex items-center text-[var(--text-color)] no-underline"
          >
            <span className="text-lg opacity-75">&lt;</span>
            <span className="logo-signature">{me.brand}</span>
            <span className="text-lg opacity-75">/&gt;</span>
          </Link>

          {/* Desktop 5-Section Links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`nav-link-item ${activeId === link.id ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls: Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              id="switchTheme"
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-color)] transition-transform duration-300 hover:scale-105"
            >
              {theme === "dark" ? (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <circle cx="12" cy="12" r="4.5" />
                  <path
                    d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-color)] md:hidden"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Frosted Offcanvas Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[1060] flex md:hidden">
          <div
            className="flex-1 bg-black/45"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className="flex h-full w-72 flex-col justify-between p-6 shadow-2xl"
            style={{
              backgroundColor: "var(--offcanvas-bg)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderLeft: "1px solid var(--offcanvas-border-color)",
            }}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--offcanvas-border-color)] pb-4">
                <div className="flex items-center">
                  <span className="opacity-75">&lt;</span>
                  <span className="logo-signature text-2xl">{me.brand}</span>
                  <span className="opacity-75">/&gt;</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-color)] hover:opacity-75"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveId(link.id);
                      setMobileOpen(false);
                    }}
                    className={`nav-link-item w-fit text-base ${
                      activeId === link.id ? "active" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <p className="text-xs text-[var(--muted-text)]">
              {me.name} · {me.location}
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
