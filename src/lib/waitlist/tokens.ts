import { createHmac, randomBytes } from "crypto";

export function createWaitlistToken(): string {
  return randomBytes(32).toString("base64url");
}

/**
 * Derive the unsubscribe token from the confirmation token so the link in the
 * confirmation email keeps working after the signup is confirmed.
 */
export function deriveUnsubscribeToken(confirmationToken: string): string {
  return createHmac("sha256", confirmationToken)
    .update("fareshare-waitlist-unsubscribe")
    .digest("base64url");
}
