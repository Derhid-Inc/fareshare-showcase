import { SafeLink } from "./ui/SafeLink";
import { FareShareLogo, FareShareWordmark } from "./FareShareLogo";
import { SUPPORT_EMAIL } from "@/lib/account/constants";
import { DISCLAIMERS_LAST_UPDATED, HOMEPAGE_FOOTER_DISCLAIMER } from "@/lib/disclaimers";

const PRODUCT_LINKS = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/canada", label: "Canada" },
  { href: "/faq", label: "FAQ" },
  { href: "/security-privacy", label: "Security & Privacy" },
  { href: "/press", label: "Press Kit" },
  { href: "/#cta", label: "Waitlist" },
] as const;

const EXPLORE_LINKS = [
  { href: "/for/roommates", label: "For Roommates" },
  { href: "/for/couples", label: "For Couples" },
  { href: "/for/friends-and-trips", label: "Friends & Trips" },
  { href: "/features/receipt-scanner", label: "Receipt Scanner" },
  { href: "/vs/splitwise", label: "vs Splitwise" },
  { href: "/vs/venmo", label: "vs Venmo" },
] as const;

const GUIDE_LINKS = [
  { href: "/guides/split-grocery-receipt", label: "Split a grocery receipt" },
  { href: "/guides/split-restaurant-bill", label: "Split a restaurant bill" },
  { href: "/guides/equal-vs-itemized-splits", label: "Equal vs itemized" },
  { href: "/guides/vacation-expense-splitting", label: "Vacation expenses" },
  { href: "/guides/roommate-expense-system", label: "Roommate expense system" },
] as const;

const LEGAL_LINKS = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/disclaimers", label: "Disclaimers" },
  { href: `mailto:${SUPPORT_EMAIL}`, label: "Contact" },
] as const;

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.05em] text-ink-soft">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <SafeLink href={link.href} className="text-sm text-ink-muted transition-colors hover:text-ink">
              {link.label}
            </SafeLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-12">
      <div className="site-shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-xs">
            <SafeLink href="/" className="flex items-center gap-2.5" aria-label="FareShare home">
              <FareShareLogo size={28} />
              <FareShareWordmark className="text-lg" />
            </SafeLink>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Made in Canada. Built in Ontario.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-12">
            <FooterLinkColumn title="Product" links={PRODUCT_LINKS} />
            <FooterLinkColumn title="Explore" links={EXPLORE_LINKS} />
            <FooterLinkColumn title="Guides" links={GUIDE_LINKS} />
            <FooterLinkColumn title="Legal" links={LEGAL_LINKS} />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs leading-relaxed text-ink-faint">
          <p>
            {HOMEPAGE_FOOTER_DISCLAIMER}{" "}
            <SafeLink href="/disclaimers" className="text-accent hover:text-positive">
              Read full disclaimers
            </SafeLink>
          </p>
          <p>
            &copy; {new Date().getFullYear()} FareShare. All rights reserved. Disclaimers updated {DISCLAIMERS_LAST_UPDATED}.
          </p>
        </div>
      </div>
    </footer>
  );
}