import { ContentSection } from "@/components/marketing/ContentBlocks";
import { MarketingContentPage } from "@/components/marketing/MarketingContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ABOUT_BOILERPLATE, ABOUT_SECTIONS } from "@/lib/seo/about-content";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "FareShare is a Canadian-built bill-splitting app from Ontario — scan receipts, assign shares, and settle household expenses with Interac. PIPEDA-minded privacy.",
  path: "/about",
  keywords: [
    "FareShare",
    "about FareShare",
    "Canadian bill splitting app",
    "receipt scanner app",
    "household expense sharing",
    "Made in Canada",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <MarketingContentPage
        eyebrow="About"
        title="Shared costs, made calm."
        description={ABOUT_BOILERPLATE}
        relatedLinks={[
          { href: "/canada", label: "FareShare for Canada" },
          { href: "/how-it-works", label: "How it works" },
          { href: "/for/roommates", label: "For roommates" },
          { href: "/vs/splitwise", label: "vs Splitwise" },
          { href: "/press", label: "Press kit" },
          { href: "/security-privacy", label: "Security & privacy" },
          { href: "/faq", label: "FAQ" },
        ]}
      >
        <div className="space-y-9">
          {ABOUT_SECTIONS.map((section) => (
            <ContentSection key={section.id} {...section} />
          ))}
        </div>
      </MarketingContentPage>
    </>
  );
}
