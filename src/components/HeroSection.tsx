"use client";

import { useState } from "react";
import { AppSimulator, type ScreenId } from "./app/AppScreens";
import { Phone } from "./app/Phone";
import { GlowButton } from "./ui/GlowButton";
import { GlassButton } from "./ui/GlassButton";
import { COMING_SOON_COPY } from "@/lib/marketing-content";

export function HeroSection() {
  const [screen, setScreen] = useState<ScreenId>("home");

  return (
    <section className="relative overflow-hidden">
      <div className="atmosphere -top-40 right-[-10%] h-[720px] w-[720px] opacity-70" />
      <div className="site-shell relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal max-w-xl">
          <span className="app-chip">{COMING_SOON_COPY.badge}</span>
          <h1 className="mt-6 font-display text-[44px] font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl">
            Split bills <span className="text-accent">together.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Scan a receipt, assign each item, and settle up with Interac.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <GlowButton href="/#cta" size="lg">
              {COMING_SOON_COPY.waitlistButton}
            </GlowButton>
            <GlassButton href="#flow">See how it works</GlassButton>
          </div>
          <p className="mt-6 text-sm text-ink-muted">CAD totals · Interac e-Transfer · Built in Ontario</p>
        </div>

        <div className="reveal">
          <Phone label="Interactive FareShare app preview">
            <AppSimulator screen={screen} onNavigate={setScreen} />
          </Phone>
          <p className="mt-4 text-center text-xs text-ink-faint">Try the app preview. Sample data only.</p>
        </div>
      </div>
    </section>
  );
}
