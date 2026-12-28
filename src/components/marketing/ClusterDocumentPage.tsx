import { Callout, ContentSection, FaqList } from "@/components/marketing/ContentBlocks";
import { MarketingContentPage } from "@/components/marketing/MarketingContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import type { ClusterDocument } from "@/lib/seo/cluster-types";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildGuideHowToJsonLd,
} from "@/lib/seo/json-ld";

type ClusterDocumentPageProps = {
  document: ClusterDocument;
};

export function ClusterDocumentPage({ document }: ClusterDocumentPageProps) {
  const jsonLd = [
    buildBreadcrumbJsonLd(document.breadcrumb),
    ...(document.faqs?.length ? [buildFaqPageJsonLd(document.faqs)] : []),
    ...(document.howTo
      ? [buildGuideHowToJsonLd(document.howTo, document.path)]
      : []),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <MarketingContentPage
        eyebrow={document.eyebrow}
        title={document.title}
        description={document.description}
        relatedLinks={document.relatedLinks}
      >
        <Callout>{document.definition}</Callout>

        <div className="mt-10 space-y-9">
          {document.sections.map((section) => (
            <ContentSection
              key={section.id}
              id={section.id}
              title={section.title}
              paragraphs={section.paragraphs}
              bullets={section.bullets}
            />
          ))}
        </div>

        {document.faqs?.length ? (
          <div className="mt-12">
            <h2 className="mb-4 font-display text-xl font-bold text-ink">FAQ</h2>
            <FaqList items={document.faqs} />
          </div>
        ) : null}
      </MarketingContentPage>
    </>
  );
}
