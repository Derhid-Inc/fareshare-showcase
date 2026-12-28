"use client";

import { useState } from "react";
import { Banknote, ListChecks, ScanLine, Users } from "lucide-react";
import { AppSimulator, type ScreenId } from "./app/AppScreens";
import { Segment } from "./app/Calm";
import { Phone } from "./app/Phone";
import { SafeLink } from "./ui/SafeLink";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    screen: "scan",
    icon: ScanLine,
    title: "Scan",
    body: "Take a photo or upload one. No receipt? Add the expense manually.",
  },
  {
    screen: "review",
    icon: ListChecks,
    title: "Review",
    body: "Check each item, fix prices or tax, and save only what you want.",
  },
  {
    screen: "assign",
    icon: Users,
    title: "Assign",
    body: "Tap an item and pick who shares it. Shared items split evenly.",
  },
  {
    screen: "pay",
    icon: Banknote,
    title: "Settle",
    body: "Copy the Interac details, pay from your bank, and tap I've Paid.",
  },
] as const satisfies ReadonlyArray<{ screen: ScreenId; icon: unknown; title: string; body: string }>;

const STEP_FOR_SCREEN: Partial<Record<ScreenId, ScreenId>> = {
  scan: "scan",
  review: "review",
  items: "assign",
  assign: "assign",
  pay: "pay",
  activity: "pay",
};

export function FlowSection() {
  const [screen, setScreen] = useState<ScreenId>("scan");
  const active = STEP_FOR_SCREEN[screen];
  const current = STEPS.find((step) => step.screen === active) ?? STEPS[0];

  return (
    <section id="flow" className="border-t border-line py-16 md:py-24">
      <div className="site-shell grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <p className="app-label">How it works</p>
          <h2 className="section-title mt-3">From receipt to settled.</h2>

          <ol className="mt-8 hidden flex-col gap-2 lg:flex">
            {STEPS.map((step, index) => {
              const on = active === step.screen;
              const Icon = step.icon;
              return (
                <li key={step.screen}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setScreen(step.screen)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-4 rounded-[20px] border p-4 text-left transition-colors",
                      on ? "border-accent-line bg-accent-soft" : "border-line bg-card hover:border-line-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                        on ? "border-accent bg-accent text-canvas" : "border-line-strong text-ink-muted",
                      )}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold text-ink">
                        {index + 1}. {step.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{step.body}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <SafeLink href="/how-it-works" className="mt-6 hidden text-sm font-semibold text-accent hover:text-positive lg:inline-block">
            Read the full walkthrough
          </SafeLink>
        </div>

        <div className="w-full lg:w-[320px]">
          <div className="mx-auto mb-5 max-w-[360px] lg:hidden">
            <Segment
              label="Walkthrough step"
              value={active ?? "scan"}
              onChange={setScreen}
              options={STEPS.map((step) => ({ id: step.screen as ScreenId, label: step.title }))}
            />
            <p aria-live="polite" className="mt-4 min-h-10 text-center text-sm text-ink-soft">
              {current.body}
            </p>
          </div>
          <Phone label="FareShare walkthrough preview">
            <AppSimulator screen={screen} onNavigate={setScreen} />
          </Phone>
          <div className="mt-6 text-center lg:hidden">
            <SafeLink href="/how-it-works" className="inline-block text-sm font-semibold text-accent hover:text-positive">
              Read the full walkthrough
            </SafeLink>
          </div>
        </div>
      </div>
    </section>
  );
}
