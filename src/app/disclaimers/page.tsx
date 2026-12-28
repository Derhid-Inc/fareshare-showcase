import { BackToFareShare } from "@/components/BackToFareShare";
import { SafeLink } from "@/components/ui/SafeLink";
import {
  DISCLAIMERS_LAST_UPDATED,
  FOOTER_DISCLAIMER_BLOCKS,
  SITE_DISCLAIMERS,
} from "@/lib/disclaimers";
import { SUPPORT_EMAIL } from "@/lib/account/constants";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Disclaimers",
  description:
    "Important disclaimers for FareShare marketing materials, pricing, scanning, settlement, and waitlist access.",
  path: "/disclaimers",
});

export default function DisclaimersPage() {
  return (
    <div className="min-h-full bg-canvas text-ink">
      <header className="site-shell py-4">
        <BackToFareShare />
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <p className="app-label">Disclaimers</p>
        <h1
          className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          Important information
        </h1>
        <p className="mt-3 text-sm text-ink-muted">Last updated {DISCLAIMERS_LAST_UPDATED}</p>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          These disclaimers apply to the FareShare marketing website, product previews, and
          waitlist forms. They should be read together with our{" "}
          <SafeLink href="/terms" className="text-accent hover:text-positive">
            Terms of Service
          </SafeLink>{" "}
          and{" "}
          <SafeLink href="/privacy" className="text-accent hover:text-positive">
            Privacy Policy
          </SafeLink>
          . Use of the mobile app is governed by separate in-app legal terms.
        </p>

        <div className="mt-10 space-y-8">
          {FOOTER_DISCLAIMER_BLOCKS.map((block) => (
            <section key={block.title}>
              <h2 className="font-display text-lg font-bold text-ink">{block.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{block.body}</p>
            </section>
          ))}

          <section>
            <h2 className="font-display text-lg font-bold text-ink">Waitlist signup</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{SITE_DISCLAIMERS.beta}</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-ink">Website upload demo</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{SITE_DISCLAIMERS.uploadDemo}</p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-ink">Product previews</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{SITE_DISCLAIMERS.previews}</p>
          </section>
        </div>

        <section className="mt-12 app-card p-6">
          <h2 className="font-display text-lg font-bold text-ink">Questions</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Contact{" "}
            <SafeLink
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-accent transition-colors hover:text-positive"
            >
              {SUPPORT_EMAIL}
            </SafeLink>{" "}
            for clarification about these disclaimers, Terms of Service, or Privacy Policy.
          </p>
        </section>
      </main>
    </div>
  );
}
