import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function Callout({ children }: { children: ReactNode }) {
  return (
    <blockquote className="rounded-[20px] border border-accent-line bg-accent-soft p-5 text-[15px] leading-relaxed text-ink">
      {children}
    </blockquote>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ContentSection({
  id,
  title,
  paragraphs,
  bullets,
}: {
  id: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}) {
  return (
    <section id={id}>
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="mt-3 space-y-3">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-[15px] leading-relaxed text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>
      {bullets?.length ? <BulletList items={bullets} /> : null}
    </section>
  );
}

export function FaqList({ items }: { items: ReadonlyArray<{ question: string; answer: string }> }) {
  return (
    <div className="app-card flex flex-col gap-1 p-2">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-[16px] border border-line bg-card px-4 py-3.5 open:border-accent-line open:bg-accent-soft"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown size={16} className="shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
