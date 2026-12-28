import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WaitlistBand } from "@/components/marketing/WaitlistBand";
import { SafeLink } from "@/components/ui/SafeLink";

type MarketingContentPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  relatedLinks?: Array<{ href: string; label: string }>;
};

export function MarketingContentPage({
  eyebrow,
  title,
  description,
  children,
  relatedLinks = [],
}: MarketingContentPageProps) {
  return (
    <div className="relative min-h-full bg-canvas text-ink">
      <Navbar />

      <main className="mx-auto max-w-[720px] px-5 py-12 md:px-8 md:py-16">
        <p className="app-label">{eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-[40px]">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{description}</p>

        <div className="mt-10">{children}</div>

        {relatedLinks.length > 0 ? (
          <nav aria-label="Related pages" className="mt-12">
            <p className="ml-1 text-xs font-bold uppercase tracking-[0.05em] text-ink-soft">Related</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <SafeLink
                    href={link.href}
                    className="inline-flex rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:border-accent-line hover:bg-accent-soft hover:text-accent"
                  >
                    {link.label}
                  </SafeLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-10">
          <WaitlistBand />
        </div>
      </main>

      <Footer />
    </div>
  );
}
