import { BulletList } from "@/components/marketing/ContentBlocks";
import { MarketingContentPage } from "@/components/marketing/MarketingContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  HOW_IT_WORKS_INTRO,
  HOW_IT_WORKS_STEPS,
} from "@/lib/seo/how-it-works-content";
import {
  buildBreadcrumbJsonLd,
  buildHowToJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "How It Works",
  description: HOW_IT_WORKS_INTRO,
  path: "/how-it-works",
  keywords: [
    "how FareShare works",
    "scan receipt split bill",
    "itemized bill split",
    "assign receipt shares",
    "roommate expense app",
  ],
});

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={[
          buildHowToJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "How it works", path: "/how-it-works" },
          ]),
        ]}
      />
      <MarketingContentPage
        eyebrow="How it works"
        title="From receipt to settled."
        description={HOW_IT_WORKS_INTRO}
        relatedLinks={[
          { href: "/features/receipt-scanner", label: "Receipt scanner" },
          { href: "/features/itemized-splits", label: "Itemized splits" },
          { href: "/for/roommates", label: "For roommates" },
          { href: "/guides/split-grocery-receipt", label: "Split a grocery receipt" },
          { href: "/faq", label: "FAQ" },
        ]}
      >
        <ol className="space-y-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li key={step.id}>
              <section id={step.id} className="app-card p-5">
                <h2 className="font-display text-xl font-bold text-ink">{step.title}</h2>
                <p className="mt-1 text-xs font-semibold text-accent">{step.summary}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
                <BulletList items={step.points} />
              </section>
            </li>
          ))}
        </ol>
      </MarketingContentPage>
    </>
  );
}
