import { FaqList } from "@/components/marketing/ContentBlocks";
import { MarketingContentPage } from "@/components/marketing/MarketingContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQ_ITEMS } from "@/lib/seo/faq-content";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
export const metadata = buildPageMetadata({
  title: "FAQ",
  description:
    "FAQ about FareShare: receipt scanning, itemized splits, roommates, waitlist signup, and how we differ from balance-only apps.",
  path: "/faq",
  keywords: [
    "FareShare FAQ",
    "bill splitting FAQ",
    "receipt scanner questions",
    "FareShare waitlist",
    "FareShare vs Splitwise",
  ],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          buildFaqPageJsonLd(FAQ_ITEMS),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <MarketingContentPage
        eyebrow="FAQ"
        title="Questions, answered."
        description="How FareShare works, how settling works, and what the waitlist is."
        relatedLinks={[
          { href: "/how-it-works", label: "How it works" },
          { href: "/vs/splitwise", label: "vs Splitwise" },
          { href: "/for/roommates", label: "For roommates" },
          { href: "/guides/roommate-expense-system", label: "Roommate expense system" },
          { href: "/security-privacy", label: "Security & privacy" },
        ]}
      >
        <FaqList items={FAQ_ITEMS} />
      </MarketingContentPage>
    </>
  );
}
