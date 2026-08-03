import { SUPPORT_EMAIL } from "@/lib/account/constants";
import { BRAND_TAGLINE } from "@/lib/seo/site";
import { getShowcaseSiteUrl } from "@/lib/waitlist/config";

type WaitlistEmailContent = {
  subject: string;
  text: string;
  html: string;
  listUnsubscribeUrl: string;
};

const COLORS = {
  bg: "#0a0a0b",
  card: "#111113",
  cardBorder: "#27272a",
  emerald: "#10b981",
  emeraldGlow: "#34d399",
  emeraldDeep: "#059669",
  text: "#f4f4f5",
  muted: "#a1a1aa",
  faint: "#71717a",
  dim: "#52525b",
  buttonText: "#04120d",
  white: "#ffffff",
} as const;

/** Inbox preview line — kept short so Gmail does not clip the body. */
function preheaderHtml(text: string): string {
  const padded = `${text}${"\u00A0".repeat(80)}`;
  return `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:${COLORS.bg};">
    ${escapeHtml(padded)}
  </div>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Bulletproof CTA: bgcolor on the cell so the button still shows when CSS is
 * stripped or images are blocked. Always pair with a plain-text link below.
 */
function ctaButton(href: string, label: string): string {
  const safeHref = escapeHtml(href);
  const safeLabel = escapeHtml(label);
  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin:0 auto;">
      <tr>
        <td align="center" bgcolor="${COLORS.emerald}" style="background-color:${COLORS.emerald};border-radius:999px;mso-padding-alt:14px 28px;">
          <a href="${safeHref}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;line-height:1.2;color:${COLORS.buttonText};text-decoration:none;border-radius:999px;">
            ${safeLabel}
          </a>
        </td>
      </tr>
    </table>`;
}

function plainLinkFallback(href: string, label: string): string {
  return `
    <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${COLORS.faint};text-align:center;">
      ${escapeHtml(label)}<br />
      <a href="${escapeHtml(href)}" style="color:${COLORS.emeraldGlow};word-break:break-all;text-decoration:underline;">${escapeHtml(href)}</a>
    </p>`;
}

function brandHeader(siteUrl: string): string {
  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
      <tr>
        <td align="left" style="padding:0 0 20px;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td bgcolor="${COLORS.emerald}" width="36" height="36" style="background-color:${COLORS.emerald};border-radius:10px;width:36px;height:36px;text-align:center;vertical-align:middle;">
                <a href="${escapeHtml(siteUrl)}" style="display:block;width:36px;height:36px;line-height:36px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:800;color:${COLORS.buttonText};text-decoration:none;text-align:center;">F</a>
              </td>
              <td style="padding-left:12px;vertical-align:middle;">
                <a href="${escapeHtml(siteUrl)}" style="font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:800;letter-spacing:-0.02em;color:${COLORS.text};text-decoration:none;">FareShare</a>
              </td>
            </tr>
          </table>
          <p style="margin:10px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${COLORS.emeraldGlow};">
            Made in Canada · Built in Ontario
          </p>
        </td>
      </tr>
      <tr>
        <td bgcolor="${COLORS.emeraldDeep}" height="3" style="background-color:${COLORS.emeraldDeep};font-size:0;line-height:0;height:3px;">&nbsp;</td>
      </tr>
    </table>`;
}

function emailFooter(input: {
  siteUrl: string;
  unsubscribePageUrl: string;
}): string {
  const { siteUrl, unsubscribePageUrl } = input;
  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;">
      <tr>
        <td style="border-top:1px solid ${COLORS.cardBorder};padding-top:20px;">
          <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${COLORS.faint};">
            ${escapeHtml(BRAND_TAGLINE)}
          </p>
          <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${COLORS.dim};">
            FareShare works worldwide · Supports all currencies
          </p>
          <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${COLORS.dim};">
            <a href="${escapeHtml(siteUrl)}" style="color:${COLORS.faint};text-decoration:underline;">fareshare.app</a>
            &nbsp;·&nbsp;
            <a href="mailto:${SUPPORT_EMAIL}" style="color:${COLORS.faint};text-decoration:underline;">${SUPPORT_EMAIL}</a>
          </p>
          <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${COLORS.dim};">
            <a href="${escapeHtml(unsubscribePageUrl)}" style="color:${COLORS.faint};text-decoration:underline;">Unsubscribe</a>
            &nbsp;·&nbsp;
            <a href="${escapeHtml(`${siteUrl}/privacy`)}" style="color:${COLORS.faint};text-decoration:underline;">Privacy</a>
            &nbsp;·&nbsp;
            <a href="${escapeHtml(`${siteUrl}/terms`)}" style="color:${COLORS.faint};text-decoration:underline;">Terms</a>
          </p>
        </td>
      </tr>
    </table>`;
}

/**
 * Compact, table-based layout (email-safe). Critical content is real HTML text —
 * not background images — so it stays visible when clients block images/CSS.
 */
function wrapHtml(input: {
  preheader: string;
  siteUrl: string;
  unsubscribePageUrl: string;
  body: string;
}): string {
  const { preheader, siteUrl, unsubscribePageUrl, body } = input;

  return `<!DOCTYPE html>
<html lang="en-CA" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark light" />
    <meta name="supported-color-schemes" content="dark light" />
    <title>FareShare</title>
    <!--[if mso]>
    <style type="text/css">
      body, table, td, a { font-family: Arial, Helvetica, sans-serif !important; }
    </style>
    <![endif]-->
  </head>
  <body style="margin:0;padding:0;background-color:${COLORS.bg};color:${COLORS.text};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
    ${preheaderHtml(preheader)}
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="${COLORS.bg}" style="background-color:${COLORS.bg};margin:0;padding:0;width:100%;">
      <tr>
        <td align="center" style="padding:28px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;width:100%;">
            <tr>
              <td bgcolor="${COLORS.card}" style="background-color:${COLORS.card};border:1px solid ${COLORS.cardBorder};border-radius:16px;padding:28px 24px;">
                ${brandHeader(siteUrl)}
                ${body}
                ${emailFooter({ siteUrl, unsubscribePageUrl })}
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:18px 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:${COLORS.dim};">
                Derhid Inc. · Oakville, Ontario, Canada
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildWaitlistConfirmationEmail(input: {
  confirmationToken: string;
  unsubscribeToken: string;
}): WaitlistEmailContent {
  const siteUrl = getShowcaseSiteUrl();
  const confirmUrl = `${siteUrl}/waitlist/confirm?token=${encodeURIComponent(input.confirmationToken)}`;
  const unsubscribePageUrl = `${siteUrl}/waitlist/unsubscribe?token=${encodeURIComponent(input.unsubscribeToken)}`;
  const unsubscribeOneClickUrl = `${siteUrl}/api/waitlist/unsubscribe-oneclick?token=${encodeURIComponent(input.unsubscribeToken)}`;

  const subject = "Confirm your FareShare waitlist email";
  const preheader = "One click confirms your spot — launch updates & early access news.";

  const text = [
    "FareShare — Confirm your waitlist email",
    "",
    BRAND_TAGLINE,
    "",
    "Thanks for joining the FareShare waitlist.",
    "Confirm your email so we can send launch updates and early access news.",
    "",
    `Confirm your email: ${confirmUrl}`,
    "",
    "If the button does not work, copy and paste that link into your browser.",
    "",
    "If you did not request this, you can ignore this email.",
    "",
    "Made in Canada · Built in Ontario",
    `Website: ${siteUrl}`,
    `Support: ${SUPPORT_EMAIL}`,
    `Unsubscribe: ${unsubscribePageUrl}`,
  ].join("\n");

  const html = wrapHtml({
    preheader,
    siteUrl,
    unsubscribePageUrl,
    body: `
      <h1 style="margin:24px 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:26px;line-height:1.25;font-weight:800;color:${COLORS.text};">
        Confirm your waitlist email
      </h1>
      <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:${COLORS.muted};">
        Thanks for joining FareShare. Confirm this address so we can send launch updates and early access news — nothing else until you opt in.
      </p>
      <p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:${COLORS.muted};">
        Scan receipts. Extract items. Assign shares. Settle up together.
      </p>
      ${ctaButton(confirmUrl, "Confirm my email")}
      ${plainLinkFallback(confirmUrl, "Button not working? Use this link:")}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${COLORS.faint};">
        If you did not request this, you can ignore this email — we will not add you without confirmation.
      </p>
    `,
  });

  return {
    subject,
    text,
    html,
    listUnsubscribeUrl: unsubscribeOneClickUrl,
  };
}

export function buildWaitlistWelcomeEmail(input: {
  unsubscribeToken: string;
}): WaitlistEmailContent {
  const siteUrl = getShowcaseSiteUrl();
  const homeUrl = `${siteUrl}/`;
  const canadaUrl = `${siteUrl}/canada`;
  const unsubscribePageUrl = `${siteUrl}/waitlist/unsubscribe?token=${encodeURIComponent(input.unsubscribeToken)}`;
  const unsubscribeOneClickUrl = `${siteUrl}/api/waitlist/unsubscribe-oneclick?token=${encodeURIComponent(input.unsubscribeToken)}`;

  const subject = "You're confirmed on the FareShare waitlist";
  const preheader = "You're in — we'll share launch updates and early access news.";

  const text = [
    "FareShare — You're on the waitlist",
    "",
    BRAND_TAGLINE,
    "",
    "Your email is confirmed. You're on the FareShare waitlist.",
    "We'll reach out with launch updates, beta invitations, and product announcements.",
    "",
    "Waitlist signup does not create a FareShare account or purchase a plan.",
    "",
    `Visit FareShare: ${homeUrl}`,
    `FareShare for Canada: ${canadaUrl}`,
    "",
    "Made in Canada · Built in Ontario · Designed for Canadian households",
    "FareShare works worldwide · Supports all currencies",
    "",
    `Support: ${SUPPORT_EMAIL}`,
    `Unsubscribe: ${unsubscribePageUrl}`,
  ].join("\n");

  const html = wrapHtml({
    preheader,
    siteUrl,
    unsubscribePageUrl,
    body: `
      <h1 style="margin:24px 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:26px;line-height:1.25;font-weight:800;color:${COLORS.text};">
        You're on the waitlist
      </h1>
      <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:${COLORS.muted};">
        Your email is confirmed. We'll send launch updates, beta invitations, and product announcements when they're ready.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 24px;">
        <tr>
          <td style="padding:14px 16px;background-color:#161618;border:1px solid ${COLORS.cardBorder};border-radius:12px;">
            <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:${COLORS.emeraldGlow};font-weight:700;">
              What to expect
            </p>
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:${COLORS.muted};">
              • Launch timing and early access notes<br />
              • No account created by this waitlist<br />
              • No purchase required today
            </p>
          </td>
        </tr>
      </table>
      ${ctaButton(homeUrl, "Back to FareShare")}
      ${plainLinkFallback(homeUrl, "Or open the site:")}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${COLORS.faint};">
        Canadian-first, worldwide ready —
        <a href="${escapeHtml(canadaUrl)}" style="color:${COLORS.emeraldGlow};text-decoration:underline;">learn more about FareShare for Canada</a>.
      </p>
    `,
  });

  return {
    subject,
    text,
    html,
    listUnsubscribeUrl: unsubscribeOneClickUrl,
  };
}
