import type { Metadata } from "next";
import { AccountPlaceholder } from "@/components/account/AccountPlaceholder";
import { AccountShell } from "@/components/account/AccountShell";

export const metadata: Metadata = {
  title: "Profile — FareShare",
  robots: { index: false, follow: false },
};

export default function AccountProfilePage() {
  return (
    <AccountShell
      title="Profile"
      description="Account profiles live in the FareShare mobile app at launch."
    >
      <AccountPlaceholder message="This website is for marketing and waitlist signup. Profile settings are not available here." />
    </AccountShell>
  );
}
