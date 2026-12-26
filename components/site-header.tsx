"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Products", "#products"],
  ["Partners", "#partners"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="mx-auto flex min-h-[78px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:min-h-[88px] lg:px-12">
        <a
          aria-label="Anvseta home"
          className="brand-link"
          href="#home"
          onClick={closeMenu}
        >
          <Image
            alt="Anvseta"
            className="h-[54px] w-[90px] object-contain sm:h-[62px] sm:w-[104px]"
            height={192}
            priority
            src="/assets/anvseta-logo-compact.webp"
            width={320}
          />
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="menu-toggle lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
        </button>

        <nav
          aria-label="Main navigation"
          className={`site-nav ${menuOpen ? "site-nav-open" : ""}`}
          id="primary-navigation"
        >
          {navigation.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <button
            className="button button-indigo nav-cta"
            disabled
            title="Resume submission is not enabled yet."
            type="button"
          >
            Submit Your Resume <Icon className="size-4" name="arrow" />
          </button>
        </nav>
      </div>
    </header>
  );
}
