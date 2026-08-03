import { MarketingContentPage } from "@/components/marketing/MarketingContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANADA_CDN_NOTE,
  CANADA_FICTIONAL_EXAMPLES,
  CANADA_GLOBAL_SIGNALS,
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
    "Canadian-first bill splitting from Ontario: HST, GST, and PST-aware receipt logic, PIPEDA-minded privacy, household use cases, and worldwide currency support.",
  path: "/canada",
  keywords: [
    "FareShare Canada",
    "Canadian bill splitting",
    "HST GST PST receipt split",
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
            <span
              key={signal}
              className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
            >
              {signal}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CANADA_GLOBAL_SIGNALS.map((signal) => (
            <span
              key={signal}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-400"
            >
              {signal}
            </span>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          {CANADA_SECTIONS.map((section) => (
            <section key={section.id} id={section.id}>
              <h2
                className="text-xl font-semibold text-zinc-100"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                {section.title}
              </h2>
              <div className="mt-4 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-zinc-400 md:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section id="examples" className="mt-14">
          <h2
            className="text-xl font-semibold text-zinc-100"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Original fictional examples
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-500 md:text-base">
            These samples are fully invented for illustration. They are not real receipts, not
            real businesses, and not copies of any copyrighted layout.
          </p>

          <div className="mt-8 space-y-6">
            {CANADA_FICTIONAL_EXAMPLES.map((example) => (
              <article
                key={example.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <div className="border-b border-white/5 px-5 py-4">
                  <h3 className="text-sm font-semibold text-zinc-200">{example.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500">{example.caption}</p>
                </div>
                <pre className="overflow-x-auto px-5 py-4 font-mono text-[11px] leading-relaxed text-zinc-400 md:text-xs">
                  {example.lines.join("\n")}
                </pre>
              </article>
            ))}
          </div>
        </section>

        <aside className="mt-12 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.04] p-6">
          <h2
            className="text-lg font-semibold text-zinc-100"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Canadian CDN prioritization
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{CANADA_CDN_NOTE}</p>
        </aside>
      </MarketingContentPage>
    </>
  );
}
