import nodemailer, { type Transporter } from "nodemailer";
import { env } from "../env";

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
        console.info(
          JSON.stringify({
            level: "info",
            event: "email.console",
            to: msg.to.replace(/(.{2}).*@/, "$1***@"),
            subject: msg.subject,
          }),
        );
      },
    };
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
