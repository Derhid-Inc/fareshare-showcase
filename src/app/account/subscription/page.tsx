import type { Metadata } from "next";
import { AccountPlaceholder } from "@/components/account/AccountPlaceholder";
import { AccountShell } from "@/components/account/AccountShell";

export const metadata: Metadata = {
  title: "Subscription — FareShare",
  robots: { index: false, follow: false },
};

export default function AccountSubscriptionPage() {
  return (
    <AccountShell
      title="Subscription"
      description="Plan details will be shared before launch. This website does not sell subscriptions."
    >
      <AccountPlaceholder message="No plans are sold on this website. Join the waitlist for launch updates." />
    </AccountShell>
  );
}
