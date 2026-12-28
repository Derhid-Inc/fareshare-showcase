import type { Metadata } from "next";
import { redirect } from "next/navigation";

import WaitlistConfirmClient from "@/components/waitlist/WaitlistConfirmClient";

export const metadata: Metadata = {
  title: "Confirm waitlist",
  robots: { index: false, follow: false },
};

export default async function WaitlistConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  if (typeof token !== "string" || !token.trim()) {
    redirect("/waitlist/error?reason=missing");
  }
  return <WaitlistConfirmClient token={token} />;
}
