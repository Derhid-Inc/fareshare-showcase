import { COMING_SOON_COPY } from "@/lib/marketing-content";
import { GlowButton } from "@/components/ui/GlowButton";

export function WaitlistBand() {
  return (
    <aside className="app-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div>
        <h2 className="font-display text-xl font-bold text-ink">{COMING_SOON_COPY.bannerLead}</h2>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{COMING_SOON_COPY.ctaSubtitle}</p>
      </div>
      <GlowButton href="/#cta" className="shrink-0">
        {COMING_SOON_COPY.waitlistButton}
      </GlowButton>
    </aside>
  );
}
