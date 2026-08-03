import "server-only";

import nodemailer from "nodemailer";

import {
  getResendApiKey,
  getWaitlistFromEmail,
  isWaitlistSmtpConfigured,
} from "@/lib/waitlist/config";
import { SUPPORT_EMAIL } from "@/lib/account/constants";

type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
  html: string;
  listUnsubscribeUrl?: string;
};

let transporter: nodemailer.Transporter | null = null;

function getSmtpUser(): string | null {
  return (
    process.env.WAITLIST_SMTP_USER?.trim() ??
    process.env.OUTLOOK_SMTP_USER?.trim() ??
    null
  );
}

function getSmtpPassword(): string | null {
  return (
    process.env.WAITLIST_SMTP_PASSWORD?.trim() ??
    process.env.OUTLOOK_SMTP_PASSWORD?.trim() ??
    null
  );
}

function getTransporter(): nodemailer.Transporter | null {
  if (!isWaitlistSmtpConfigured()) {
    return null;
  }

  if (!transporter) {
    const user = getSmtpUser()!;
    const pass = getSmtpPassword()!;
    const host =
      process.env.WAITLIST_SMTP_HOST?.trim() ??
      process.env.SMTP_HOST?.trim() ??
      "smtp.office365.com";
    const port = Number(process.env.WAITLIST_SMTP_PORT ?? process.env.SMTP_PORT ?? 587);

    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  return transporter;
}

async function sendViaResend(input: SendEmailInput, from: string): Promise<void> {
  const apiKey = getResendApiKey();
  if (!apiKey) {
    throw new Error("Resend API key is not configured.");
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  const payload: Record<string, unknown> = {
    from: `FareShare <${from}>`,
    to: [input.to],
    reply_to: SUPPORT_EMAIL,
    subject: input.subject,
    text: input.text,
    html: input.html,
  };

  if (input.listUnsubscribeUrl) {
    payload.headers = {
      "List-Unsubscribe": `<${input.listUnsubscribeUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Resend send failed (${response.status}): ${detail || response.statusText}`,
    );
  }
}

async function sendViaSmtp(input: SendEmailInput, from: string): Promise<void> {
  const transport = getTransporter();
  if (!transport) {
    throw new Error("Waitlist SMTP is not configured.");
  }

  const headers: Record<string, string> = {};

  if (input.listUnsubscribeUrl) {
    headers["List-Unsubscribe"] = `<${input.listUnsubscribeUrl}>`;
    headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }

  await transport.sendMail({
    from: `FareShare <${from}>`,
    replyTo: SUPPORT_EMAIL,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html,
    headers,
  });
}

/**
 * Prefer Resend when configured (Outlook basic SMTP AUTH is often disabled).
 * Falls back to SMTP credentials when Resend is not set.
 */
export async function sendTransactionalEmail(
  input: SendEmailInput,
): Promise<void> {
  const from = getWaitlistFromEmail();
  if (!from) {
    throw new Error("Waitlist from-address is not configured (WAITLIST_FROM_EMAIL).");
  }

  if (getResendApiKey()) {
    await sendViaResend(input, from);
    return;
  }

  await sendViaSmtp(input, from);
}
