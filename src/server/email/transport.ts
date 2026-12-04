import nodemailer, { type Transporter } from "nodemailer";
import { env } from "../env";
import { logEvent } from "../log";

export type OutgoingEmail = { to: string; subject: string; text: string; html: string };
export interface EmailTransport {
  send(msg: OutgoingEmail): Promise<void>;
}

let transport: EmailTransport | null = null;

/** Test hook: replace the transport (e.g. with an in-memory capture). */
export function setEmailTransport(t: EmailTransport | null) {
  transport = t;
}

export function getEmailTransport(): EmailTransport {
  if (transport) return transport;
  const e = env();
  if (e.EMAIL_TRANSPORT === "console") {
    transport = {
      async send(msg) {
        // Never log full bodies: they can contain single-use links.
        logEvent("info", "email.console", { to: msg.to, subject: msg.subject });
      },
    };
    return transport;
  }
  if (e.EMAIL_TRANSPORT === "resend") {
    transport = resendTransport(e.RESEND_API_KEY ?? "", e.EMAIL_FROM);
    return transport;
  }
  const t: Transporter = nodemailer.createTransport({
    host: e.SMTP_HOST,
    port: e.SMTP_PORT,
    secure: e.SMTP_SECURE,
    auth: e.SMTP_USER ? { user: e.SMTP_USER, pass: e.SMTP_PASSWORD } : undefined,
  });
  transport = {
    async send(msg) {
      await t.sendMail({ from: e.EMAIL_FROM, ...msg });
    },
  };
  return transport;
}

/**
 * Resend's HTTPS API (port 443). For hosts that block outbound SMTP, such as the free tiers of Render and Railway.
 * Errors carry only the HTTP status: response bodies can echo the recipient address.
 */
export function resendTransport(apiKey: string, from: string, fetchImpl: typeof fetch = fetch): EmailTransport {
  return {
    async send(msg) {
      const res = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [msg.to], subject: msg.subject, text: msg.text, html: msg.html }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!res.ok) throw new Error(`Resend API failed with HTTP ${res.status}`);
    },
  };
}
