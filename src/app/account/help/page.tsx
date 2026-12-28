import type { Metadata } from "next";
import { AccountShell } from "@/components/account/AccountShell";
import { GlowButton } from "@/components/ui/GlowButton";
import { SUPPORT_EMAIL } from "@/lib/account/constants";
import { buildMailtoHref } from "@/lib/security";

export const metadata: Metadata = {
  title: "Help & Support — FareShare",
  robots: { index: false, follow: false },
};

export default function AccountHelpPage() {
  const mailtoHref = buildMailtoHref(SUPPORT_EMAIL, {
    subject: "FareShare Support",
  });

  return (
    <AccountShell
      title="Help & Support"
      description="Reach our team directly. In-app help lives in the FareShare mobile app at launch."
    >
      <div className="app-card p-6">
        <p className="text-sm leading-relaxed text-ink-soft">
          For waitlist questions, product feedback, or support, email us and we will
          respond as soon as we can.
        </p>
        <p className="mt-4 text-sm font-medium text-zinc-300">{SUPPORT_EMAIL}</p>
        <GlowButton href={mailtoHref} className="mt-6 w-full justify-center">
          Contact Support
        </GlowButton>
      </div>
    </AccountShell>
  );
}
