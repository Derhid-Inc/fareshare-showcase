import { ContentSection } from "@/components/marketing/ContentBlocks";
import { MarketingContentPage } from "@/components/marketing/MarketingContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANADA_FICTIONAL_EXAMPLES,
  CANADA_IDENTITY_SIGNALS,
  CANADA_PAGE,
  CANADA_SECTIONS,
} from "@/lib/seo/canada-content";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "FareShare for Canada",
  description:
    "Canadian-first bill splitting from Ontario: CAD receipts, tax-line review, PIPEDA-minded privacy, household use cases, and Interac settlement.",
  path: "/canada",
  keywords: [
    "FareShare Canada",
    "Canadian bill splitting",
    "HST receipt review",
    "PIPEDA expense app",
    "Ontario roommate expenses",
    "split grocery receipt Canada",
  ],
});

export default function CanadaPage() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildWebPageJsonLd({
            name: "FareShare for Canada",
            description: CANADA_PAGE.description,
            path: "/canada",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Canada", path: "/canada" },
          ]),
        ]}
      />
      <MarketingContentPage
        eyebrow={CANADA_PAGE.eyebrow}
        title={CANADA_PAGE.title}
        description={CANADA_PAGE.description}
        relatedLinks={[
          { href: "/about", label: "About" },
          { href: "/how-it-works", label: "How it works" },
          { href: "/security-privacy", label: "Security & privacy" },
          { href: "/for/roommates", label: "For roommates" },
          { href: "/guides/split-grocery-receipt", label: "Split a grocery receipt" },
          { href: "/faq", label: "FAQ" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {CANADA_IDENTITY_SIGNALS.map((signal) => (
            <span key={signal} className="app-chip">
              {signal}
            </span>
          ))}
        </div>

        <div className="mt-10 space-y-9">
          {CANADA_SECTIONS.map((section) => (
            <ContentSection key={section.id} {...section} />
          ))}
        </div>

        <section id="examples" className="mt-12">
          <h2 className="font-display text-xl font-bold text-ink">Sample receipts</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Fictional examples. These are not real receipts or businesses.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {CANADA_FICTIONAL_EXAMPLES.map((example) => (
              <article key={example.id} className="app-card overflow-hidden">
                <h3 className="border-b border-line px-4 py-3 text-sm font-bold text-ink">{example.title}</h3>
                <pre className="overflow-x-auto px-4 py-3 font-mono text-[11px] leading-relaxed text-ink-soft">
                  {example.lines.join("\n")}
                </pre>
              </article>
            ))}
          </div>
        </section>
      </MarketingContentPage>
    </>
  );
}
