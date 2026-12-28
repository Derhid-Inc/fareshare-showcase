import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import { sendTransactionalEmail } from "@/lib/email/send";
import {
  buildWaitlistConfirmationEmail,
  buildWaitlistWelcomeEmail,
} from "@/lib/email/waitlist-templates";
import {
  CONFIRMATION_RESEND_MIN_MS,
  getShowcaseSiteUrl,
  isWaitlistEmailConfigured,
} from "@/lib/waitlist/config";
import {
  confirmWaitlistSignup,
  findWaitlistSignupByConfirmationToken,
  findWaitlistSignupByEmail,
  findWaitlistSignupByUnsubscribeToken,
  insertPendingWaitlistSignup,
  markConfirmationEmailSent,
  resetWaitlistSignupToPending,
  unsubscribeWaitlistSignup,
} from "@/lib/waitlist/repository";
import type {
  WaitlistSignupResult,
  WaitlistSignupRow,
  WaitlistSignupTokens,
} from "@/lib/waitlist/types";

export type ConfirmationDelivery = {
  emailed: boolean;
  /** Non-production only: confirm URL when email could not be delivered. */
  devConfirmUrl?: string;
};

function buildDevConfirmUrl(confirmationToken: string): string {
  const siteUrl = getShowcaseSiteUrl();
  return `${siteUrl}/waitlist/confirm?token=${encodeURIComponent(confirmationToken)}`;
}

function logDevConfirmationLink(confirmationToken: string, reason: string): void {
  console.warn(
    `[waitlist] ${reason} — confirmation link:`,
    buildDevConfirmUrl(confirmationToken),
  );
}

export async function sendWaitlistConfirmationEmail(
  signup: WaitlistSignupRow,
  tokens: WaitlistSignupTokens,
): Promise<ConfirmationDelivery> {
  const { confirmationToken, unsubscribeToken } = tokens;

  if (!isWaitlistEmailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      logDevConfirmationLink(confirmationToken, "SMTP/Resend not configured");
      return {
        emailed: false,
        devConfirmUrl: buildDevConfirmUrl(confirmationToken),
      };
    }

    throw new Error("Waitlist email is not configured.");
  }

  const content = buildWaitlistConfirmationEmail({
    confirmationToken,
    unsubscribeToken,
  });

  try {
    await sendTransactionalEmail({
      to: signup.email,
      subject: content.subject,
      text: content.text,
      html: content.html,
      listUnsubscribeUrl: content.listUnsubscribeUrl,
    });
    return { emailed: true };
  } catch (error) {
    // Outlook/Microsoft often disables basic SMTP auth; don't block local testing.
    if (process.env.NODE_ENV !== "production") {
      console.warn("[waitlist] email send failed:", error);
      logDevConfirmationLink(confirmationToken, "email send failed");
      return {
        emailed: false,
        devConfirmUrl: buildDevConfirmUrl(confirmationToken),
      };
    }

    throw error;
  }
}

export async function sendWaitlistWelcomeEmail(
  signup: WaitlistSignupRow,
  unsubscribeToken: string,
): Promise<void> {
  if (!isWaitlistEmailConfigured()) {
    console.warn("[waitlist] email not configured — welcome email skipped.");
    return;
  }

  const content = buildWaitlistWelcomeEmail({
    unsubscribeToken,
  });

  try {
    await sendTransactionalEmail({
      to: signup.email,
      subject: content.subject,
      text: content.text,
      html: content.html,
      listUnsubscribeUrl: content.listUnsubscribeUrl,
    });
  } catch (error) {
    // User is already confirmed in the database — never turn that into a 503.
    console.error("[waitlist] welcome email failed:", error);
  }
}

function canResendConfirmation(signup: WaitlistSignupRow): boolean {
  if (!signup.confirmation_sent_at) {
    return true;
  }

  const sentAt = new Date(signup.confirmation_sent_at).getTime();
  return Date.now() - sentAt >= CONFIRMATION_RESEND_MIN_MS;
}

async function deliverConfirmation(
  supabase: SupabaseClient,
  signup: WaitlistSignupRow,
  tokens: WaitlistSignupTokens,
): Promise<ConfirmationDelivery> {
  const delivery = await sendWaitlistConfirmationEmail(signup, tokens);
  if (delivery.emailed) {
    await markConfirmationEmailSent(supabase, signup.id);
  }
  return delivery;
}

export async function registerWaitlistSignup(
  supabase: SupabaseClient,
  input: {
    email: string;
    ipHash: string;
    userAgent: string | null;
  },
): Promise<WaitlistSignupResult> {
  const existing = await findWaitlistSignupByEmail(supabase, input.email);

  if (existing?.status === "confirmed") {
    return { kind: "already_confirmed" };
  }

  if (existing?.status === "pending") {
    if (!canResendConfirmation(existing)) {
      return { kind: "rate_limited" };
    }

    const rotated = await resetWaitlistSignupToPending(supabase, existing.id);
    const delivery = await deliverConfirmation(
      supabase,
      rotated.signup,
      rotated.tokens,
    );
    return { kind: "resent", ...delivery };
  }

  if (existing?.status === "unsubscribed") {
    const reset = await resetWaitlistSignupToPending(supabase, existing.id);
    const delivery = await deliverConfirmation(supabase, reset.signup, reset.tokens);
    return { kind: "created", ...delivery };
  }

  const inserted = await insertPendingWaitlistSignup(supabase, input);
  const delivery = await deliverConfirmation(
    supabase,
    inserted.signup,
    inserted.tokens,
  );
  return { kind: "created", ...delivery };
}

export async function confirmWaitlistByToken(
  supabase: SupabaseClient,
  token: string,
): Promise<"confirmed" | "already_confirmed" | "invalid"> {
  const signup = await findWaitlistSignupByConfirmationToken(supabase, token);

  if (!signup) {
    return "invalid";
  }

  if (signup.status === "confirmed") {
    return "already_confirmed";
  }

  if (signup.status === "unsubscribed") {
    return "invalid";
  }

  const unsubscribeToken = await confirmWaitlistSignup(supabase, signup, token);
  if (!unsubscribeToken) {
    const current = await findWaitlistSignupByConfirmationToken(supabase, token);
    return current?.status === "confirmed" ? "already_confirmed" : "invalid";
  }
  await sendWaitlistWelcomeEmail(signup, unsubscribeToken);
  return "confirmed";
}

export async function unsubscribeWaitlistByToken(
  supabase: SupabaseClient,
  token: string,
): Promise<"unsubscribed" | "already_unsubscribed" | "invalid"> {
  const signup = await findWaitlistSignupByUnsubscribeToken(supabase, token);

  if (!signup) {
    return "invalid";
  }

  if (signup.status === "unsubscribed") {
    return "already_unsubscribed";
  }

  await unsubscribeWaitlistSignup(supabase, signup.id);
  return "unsubscribed";
}

export function waitlistSignupMessage(result: WaitlistSignupResult): string {
  switch (result.kind) {
    case "rate_limited":
      return "We recently sent you a confirmation link. Open that email, or wait a few minutes and try again.";
    case "already_confirmed":
      return "This email is already confirmed — no new verification link was sent. We'll reach out with launch updates when we're ready.";
    case "created":
    case "resent":
      if (result.emailed === false) {
        return "Signup saved, but confirmation email could not be sent. Use the confirmation link shown below (dev), or configure Resend/SMTP.";
      }
      return "Open the confirmation link we just sent — that verifies it’s really you and locks in your waitlist spot.";
    default:
      return "Open the confirmation link we just sent — that verifies it’s really you and locks in your waitlist spot.";
  }
}
