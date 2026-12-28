import type { Metadata } from "next";
import { redirect } from "next/navigation";

import WaitlistUnsubscribeClient from "@/components/waitlist/WaitlistUnsubscribeClient";

export const metadata: Metadata = {
  title: "Unsubscribe waitlist",
  robots: { index: false, follow: false },
};

export default async function WaitlistUnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  if (typeof token !== "string" || !token.trim()) {
    redirect("/waitlist/error?reason=missing");
  }
  return <WaitlistUnsubscribeClient token={token} />;
}
