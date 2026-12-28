import { BackToFareShare } from "@/components/BackToFareShare";
import { SafeLink } from "@/components/ui/SafeLink";
import { SUPPORT_EMAIL } from "@/lib/account/constants";
import type { ShowcaseLegalDocument } from "@/lib/legal/showcase-documents";

type LegalDocumentPageProps = {
  document: ShowcaseLegalDocument;
  relatedLinks?: Array<{ href: string; label: string }>;
};

export function LegalDocumentPage({ document, relatedLinks = [] }: LegalDocumentPageProps) {
  const defaultRelated =
    document.slug === "terms"
      ? [
          { href: "/privacy", label: "Privacy Policy" },
          { href: "/disclaimers", label: "Disclaimers" },
        ]
      : [
          { href: "/terms", label: "Terms of Service" },
          { href: "/disclaimers", label: "Disclaimers" },
        ];

  const links = relatedLinks.length > 0 ? relatedLinks : defaultRelated;

  return (
    <div className="min-h-full bg-canvas text-ink">
      <header className="site-shell py-4">
        <BackToFareShare />
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <p className="app-label">
          {document.slug === "terms" ? "Terms of Service" : "Privacy Policy"}
        </p>
        <h1
          className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          {document.title}
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Effective {document.effectiveDate} · Version {document.policyVersion}
        </p>

        <blockquote className="mt-10 rounded-[20px] border border-accent-line bg-accent-soft p-6 text-sm leading-relaxed text-zinc-300">
          {document.summary}
        </blockquote>

        <div className="mt-6 app-card p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Scope</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{document.scopeNote}</p>
        </div>

        <div className="mt-10 space-y-8">
          {document.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-lg font-bold text-ink">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-ink-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-3 space-y-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className="mt-12 app-card p-6">
          <h2 className="font-display text-lg font-bold text-ink">Related policies</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {links.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? " · " : null}
                <SafeLink href={link.href} className="text-accent hover:text-positive">
                  {link.label}
                </SafeLink>
              </span>
            ))}
          </p>
        </section>

        <section className="mt-6 app-card p-6">
          <h2 className="font-display text-lg font-bold text-ink">Contact</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Questions? Email{" "}
            <SafeLink
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-accent transition-colors hover:text-positive"
            >
              {SUPPORT_EMAIL}
            </SafeLink>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
