import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FlowSection } from "@/components/FlowSection";
import { DetailsSection } from "@/components/DetailsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo/site";

export const metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildWebSiteJsonLd(),
          buildSoftwareApplicationJsonLd(),
        ]}
      />
      <Navbar />
      <main>
        <HeroSection />
        <FlowSection />
        <DetailsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
