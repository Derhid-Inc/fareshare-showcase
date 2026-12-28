"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MailCheck } from "lucide-react";
import { GlowButton } from "./ui/GlowButton";
import { MarketingDisclaimer } from "./MarketingDisclaimer";
import { SafeInput } from "./ui/SafeInput";
import { SafeLink } from "./ui/SafeLink";
import {
  TurnstileWidget,
  isTurnstileEnabled,
  type TurnstileWidgetHandle,
} from "@/components/TurnstileWidget";
import { useCsrfToken } from "@/components/CsrfProvider";
import { COMING_SOON_COPY } from "@/lib/marketing-content";
import { CSRF_HEADER_NAME } from "@/lib/csrf/constants";
import { sanitizeEmail } from "@/lib/security";

type WaitlistSuccess = {
  badge: string;
  title: string;
  body: string;
  submittedEmail: string;
  showSpamHint: boolean;
};

export function CTASection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<WaitlistSuccess | null>(null);
  const [devConfirmUrl, setDevConfirmUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const formStartedAtRef = useRef(0);
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);
  const turnstileRequired = isTurnstileEnabled();
  const { token, loading: csrfLoading, error: csrfError, refreshToken } = useCsrfToken();

  function showWaitlistSuccess(
    kind: string | undefined,
    message: string,
    submittedEmail: string,
  ) {
    if (kind === "already_confirmed") {
      setSuccess({
        badge: COMING_SOON_COPY.waitlistAlreadyConfirmedBadge,
        title: COMING_SOON_COPY.waitlistAlreadyConfirmedTitle,
        body: message || COMING_SOON_COPY.waitlistAlreadyConfirmedBody,
        submittedEmail,
        showSpamHint: false,
      });
      return;
    }

    if (kind === "rate_limited" || /recently sent/i.test(message)) {
      setSuccess({
        badge: COMING_SOON_COPY.waitlistSuccessBadge,
        title: COMING_SOON_COPY.waitlistSuccessRateLimitedTitle,
        body: message || COMING_SOON_COPY.waitlistSuccessRateLimited,
        submittedEmail,
        showSpamHint: true,
      });
      return;
    }

    setSuccess({
      badge: COMING_SOON_COPY.waitlistSuccessBadge,
      title: COMING_SOON_COPY.waitlistSuccessTitle,
      body: message || COMING_SOON_COPY.waitlistSuccessBody,
      submittedEmail,
      showSpamHint: true,
    });
  }

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  // If the page sat open too long, refresh timing when the user engages.
  function markFormActive() {
    const now = Date.now();
    if (now - formStartedAtRef.current > 10 * 60 * 1000) {
      // Keep the refreshed start past the server's minimum fill time.
      formStartedAtRef.current = now - 10 * 1000;
    }
  }

  function clearTurnstile() {
    setTurnstileToken("");
    turnstileRef.current?.reset();
  }

  function handleTurnstileError() {
    setTurnstileToken("");
    setError("Verification couldn't load. Refresh the page and try again.");
  }

  function resetForm() {
    setSuccess(null);
    setError("");
    setDevConfirmUrl("");
    setTurnstileToken("");
    setHoneypot("");
    formStartedAtRef.current = Date.now() - 10 * 1000;
  }

  const canSubmit =
    !csrfLoading &&
    !submitting &&
    (!turnstileRequired || Boolean(turnstileToken));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(null);
    setDevConfirmUrl("");
    markFormActive();

    const submittedEmail = email.trim();

    // Bots (and rare autofill into the honeypot) should not look like a dead form.
    // Mirror the API: acknowledge without creating a waitlist row.
    if (honeypot.trim()) {
      showWaitlistSuccess(
        "created",
        COMING_SOON_COPY.waitlistSuccessBody,
        submittedEmail,
      );
      setEmail("");
      clearTurnstile();
      return;
    }

    if (!sanitizeEmail(submittedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (turnstileRequired && !turnstileToken) {
      setError("Complete the verification check before submitting.");
      return;
    }

    setSubmitting(true);

    try {
      let activeToken: string | null = token ?? (await refreshToken());

      if (!activeToken) {
        setError("Unable to initialize secure form. Please try again.");
        return;
      }

      const submit = (csrfValue: string) =>
        fetch("/api/beta-signup", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            [CSRF_HEADER_NAME]: csrfValue,
          },
          body: JSON.stringify({
            email: submittedEmail,
            company: honeypot,
            formStartedAt: formStartedAtRef.current,
            turnstileToken,
          }),
        });

      let response = await submit(activeToken);

      const csrfRejected =
        response.status === 403 &&
        /csrf/i.test(
          ((await response.clone().json().catch(() => ({}))) as { error?: string }).error ?? "",
        );

      if (csrfRejected) {
        activeToken = await refreshToken();
        if (activeToken) {
          response = await submit(activeToken);
        }
      }

      const payload = (await response.json()) as {
        error?: string;
        kind?: string;
        message?: string;
        devConfirmUrl?: string;
      };

      if (!response.ok) {
        setError(payload.error ?? "Unable to submit your request.");
        clearTurnstile();
        return;
      }

      showWaitlistSuccess(
        payload.kind,
        payload.message ?? COMING_SOON_COPY.waitlistSuccessBody,
        submittedEmail,
      );
      if (payload.devConfirmUrl) {
        setDevConfirmUrl(payload.devConfirmUrl);
      } else {
        setDevConfirmUrl("");
      }
      setEmail("");
      clearTurnstile();
      formStartedAtRef.current = Date.now();
    } catch {
      setError("Unable to submit your request. Please try again.");
      clearTurnstile();
    } finally {
      setSubmitting(false);
    }
  }

  const visibleError = error || (csrfError ? "Unable to initialize secure form. Submit to try again." : "");

  return (
    <section id="cta" className="relative overflow-hidden border-t border-line py-16 md:py-24">
      <div className="atmosphere left-1/2 top-0 -ml-[320px] h-[640px] w-[640px]" />
      <div className="site-shell relative flex flex-col items-center">
        <p className="font-display text-2xl font-bold tracking-[-0.02em] text-accent">FareShare</p>
        <p className="mt-2 text-center text-[15px] text-ink-soft">{COMING_SOON_COPY.ctaSubtitle}</p>

        <div className="app-card mt-8 w-full max-w-md p-5 sm:p-6">
          {success ? (
            <div role="status" aria-live="polite" className="fade-in text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-line bg-accent-soft text-accent">
                <MailCheck size={22} aria-hidden="true" />
              </span>
              <p className="app-label mt-4">{success.badge}</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">{success.title}</h2>
              {success.submittedEmail ? (
                <p className="mt-3 break-words text-[15px] text-ink-soft">
                  {success.showSpamHint ? "We sent a link to " : "Signed up as "}
                  <span className="font-medium text-ink">{success.submittedEmail}</span>
                </p>
              ) : null}
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{success.body}</p>
              {success.showSpamHint ? (
                <p className="mt-4 text-xs leading-relaxed text-ink-muted">{COMING_SOON_COPY.waitlistSuccessSpamHint}</p>
              ) : null}
              {devConfirmUrl ? (
                <p className="mt-4 rounded-2xl border border-pending-line bg-pending-soft p-3 text-left text-xs leading-relaxed text-amber-200/90">
                  Local email delivery failed (Outlook SMTP AUTH is often disabled). Confirm here:{" "}
                  <SafeLink href={devConfirmUrl} className="break-all text-positive underline underline-offset-2">
                    {devConfirmUrl}
                  </SafeLink>
                </p>
              ) : null}
              <button
                type="button"
                onClick={resetForm}
                className="mt-5 cursor-pointer text-sm font-semibold text-accent hover:text-positive"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              <h2 className="font-display text-xl font-bold text-ink">Join the waitlist</h2>
              <form onSubmit={handleSubmit} className="relative mt-5 flex flex-col gap-3" noValidate>
                <label htmlFor="beta-email" className="app-label text-ink-faint">
                  Email
                </label>
                <SafeInput
                  id="beta-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxInputLength={254}
                  value={email}
                  onValueChange={setEmail}
                  onFocus={markFormActive}
                  placeholder="you@example.com"
                  disabled={submitting || csrfLoading}
                  aria-invalid={visibleError ? true : undefined}
                  aria-describedby={visibleError ? "beta-email-error" : "beta-confirm-hint"}
                  className="-mt-1 min-h-12 w-full rounded-[20px] border border-line-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none disabled:opacity-60"
                />
                {visibleError ? (
                  <p id="beta-email-error" className="text-sm text-negative" role="alert">
                    {visibleError}
                  </p>
                ) : null}
                {turnstileRequired ? (
                  <TurnstileWidget
                    ref={turnstileRef}
                    onToken={(value) => {
                      setTurnstileToken(value);
                      setError((current) => (current.startsWith("Verification couldn't load") ? "" : current));
                    }}
                    onExpire={clearTurnstile}
                    onError={handleTurnstileError}
                  />
                ) : null}
                <GlowButton type="submit" size="lg" className="w-full" disabled={!canSubmit}>
                  {submitting ? "Submitting..." : COMING_SOON_COPY.waitlistButton}
                </GlowButton>
                <p id="beta-confirm-hint" className="text-xs leading-relaxed text-ink-muted">
                  {COMING_SOON_COPY.waitlistConfirmHint}
                </p>

                <SafeInput
                  tabIndex={-1}
                  autoComplete="new-password"
                  name="fs_hp_url"
                  value={honeypot}
                  onValueChange={setHoneypot}
                  aria-hidden="true"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  data-bwignore="true"
                  data-form-type="other"
                  className="pointer-events-none absolute h-0 w-0 opacity-0"
                />

                <MarketingDisclaimer id="beta-disclaimer" className="border-t border-line pt-3">
                  Waitlist signup does not create an account or purchase a plan.{" "}
                  <SafeLink href="/terms">Terms</SafeLink>
                  {" · "}
                  <SafeLink href="/privacy">Privacy</SafeLink>
                </MarketingDisclaimer>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}