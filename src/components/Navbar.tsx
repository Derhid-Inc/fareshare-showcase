"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { GlowButton } from "./ui/GlowButton";
import { FareShareLogo, FareShareWordmark } from "./FareShareLogo";
import { COMING_SOON_COPY } from "@/lib/marketing-content";
import { SafeLink } from "./ui/SafeLink";

const links = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Canada", href: "/canada" },
  { label: "Security", href: "/security-privacy" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-xl">
      <nav aria-label="Main" className="site-shell flex h-16 items-center justify-between gap-4">
        <SafeLink href="/" className="flex items-center gap-2.5" aria-label="FareShare home">
          <FareShareLogo size={32} priority />
          <FareShareWordmark />
        </SafeLink>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <SafeLink
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[15px] text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </SafeLink>
          ))}
          <GlowButton href="/#cta">{COMING_SOON_COPY.waitlistButton}</GlowButton>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink-muted md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {mobileOpen ? (
        <div id="mobile-menu" className="fade-in border-t border-line bg-canvas px-5 pb-5 pt-3 md:hidden">
          <div className="app-card flex flex-col gap-1 p-2">
            {links.map((link) => (
              <SafeLink
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-2xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-accent-soft"
              >
                {link.label}
                <ChevronRight size={16} className="text-ink-muted" aria-hidden="true" />
              </SafeLink>
            ))}
          </div>
          <div className="mt-3" onClick={() => setMobileOpen(false)}>
            <GlowButton href="/#cta" size="lg" className="w-full">
              {COMING_SOON_COPY.waitlistButton}
            </GlowButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
