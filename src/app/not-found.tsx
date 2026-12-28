import type { Metadata } from "next";
import { BackToFareShare } from "@/components/BackToFareShare";
import { GlowButton } from "@/components/ui/GlowButton";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas px-6 py-16 text-ink">
      <div className="mx-auto max-w-xl">
        <BackToFareShare className="mb-10" />
        <p className="app-label">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Page not found</h1>
        <p className="mt-4 text-base leading-7 text-ink-soft">
          This page doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8">
          <GlowButton href="/">Back to FareShare</GlowButton>
        </div>
      </div>
    </main>
  );
}
