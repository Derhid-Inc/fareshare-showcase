import type { Metadata } from "next";

import { BackToFareShare } from "@/components/BackToFareShare";
import { GlowButton } from "@/components/ui/GlowButton";

export const metadata: Metadata = {
  title: "Waitlist confirmed — FareShare",
  robots: { index: false, follow: false },
};

export default async function WaitlistConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>;
}) {
  const { state } = await searchParams;
  const already = state === "already";

  return (
    <main className="min-h-screen bg-canvas px-6 py-16 text-white">
      <div className="mx-auto max-w-xl">
        <BackToFareShare className="mb-10" />

        <p className="app-label">
          Waitlist
        </p>
        <h1
          className="mt-3 text-3xl font-bold text-white md:text-4xl"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          {already ? "You're already confirmed" : "You're on the waitlist"}
        </h1>
        <p className="mt-4 text-base leading-7 text-ink-soft">
          {already
            ? "This email address is already confirmed on the FareShare waitlist."
            : "Thanks for confirming your email. We'll send launch updates and early access news when we're ready."}
        </p>
        <p className="mt-3 text-sm text-ink-muted">
          Waitlist signup does not create a FareShare account or purchase a plan.
        </p>

        <div className="mt-8">
          <GlowButton href="/">Back to FareShare</GlowButton>
        </div>
      </div>
    </main>
  );
}
