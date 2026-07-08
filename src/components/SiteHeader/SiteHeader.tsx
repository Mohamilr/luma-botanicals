"use client";

import { useState } from "react";
import { navItems } from "@/data/landing";
import { IconGlyph } from "@/components/IconGlyph/IconGlyph";
import Image from "next/image";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="section-shell nav-shadow fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-[2rem] border border-white/70 bg-card/88 px-4 py-3 backdrop-blur-xl md:rounded-full md:px-6">
      <div className="flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2"
          aria-label="Luma Botanicals home"
          onClick={closeMenu}
        >
          <Image src="https://res.cloudinary.com/dvbwpicno/image/upload/v1783527136/Upwork%20apps/Luma/ff4wx5umzufzhgkksipa.svg" alt="luma" width={28} height={28} />
          <span className="text-sm font-semibold tracking-[0.18em]">LUMA</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          {navItems.map((item) => (
            <a key={item.href} className="transition hover:text-foreground" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#bundles"
          className="nav-cta-shadow hover-primary hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 md:flex"
        >
          Shop ritual <IconGlyph icon="solar:bag-4-outline" size={16} />
        </a>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          <IconGlyph icon={isOpen ? "solar:close-circle-outline" : "solar:hamburger-menu-linear"} size={20} />
        </button>
      </div>

      {isOpen && (
        <nav className="mt-4 grid gap-2 border-t border-border pt-4 text-sm font-semibold text-foreground md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-2xl bg-muted px-4 py-3 transition hover:bg-accent"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#bundles"
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-primary-foreground"
            onClick={closeMenu}
          >
            Shop ritual <IconGlyph icon="solar:bag-4-outline" size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
