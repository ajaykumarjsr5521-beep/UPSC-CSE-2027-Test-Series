import { formatPaise, PRODUCT_NAME, TAGLINE } from "@/lib/format";

export type EmailTemplates = {
  "verify-email": { name: string; link: string };
  "password-reset": { name: string; link: string };
  "enrollment-confirmed": { name: string; productTitle: string; receiptNumber: string | null; link: string };
  "payment-failed": { name: string; productTitle: string; reason: string; link: string };
  "refund-initiated": { name: string; productTitle: string; amountPaise: number; receiptNumber: string };
  "refund-processed": { name: string; productTitle: string; amountPaise: number; receiptNumber: string };
  "test-reminder": { name: string; title: string; when: string; link: string };
  "account-deletion": { name: string; stage: "requested" | "completed" | "cancelled" };
};
export type TemplateName = keyof EmailTemplates;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, bodyHtml: string) {
  return `<!doctype html><html><body style="font-family:Arial,sans-serif;background:#f6f7fb;padding:24px;color:#1f2937">
<div style="max-width:560px;margin:auto;background:#fff;border-radius:8px;padding:24px">
<p style="color:#4338ca;font-weight:bold;margin:0 0 16px">${PRODUCT_NAME} · ${TAGLINE}</p>
<h1 style="font-size:20px;margin:0 0 12px">${esc(title)}</h1>${bodyHtml}
<p style="font-size:12px;color:#6b7280;margin-top:24px">You received this email because of activity on your ${PRODUCT_NAME} account.</p>
</div></body></html>`;
}

// The HTML part shows only the button (maintainer's choice, WI-038); the plain-text part still carries the full link.
const button = (href: string, label: string) =>
  `<p><a href="${esc(href)}" style="background:#4338ca;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none;display:inline-block">${esc(label)}</a></p>`;

export function renderEmail<T extends TemplateName>(template: T, p: EmailTemplates[T]) {
  const d = p as Record<string, unknown> & { name: string };
  const hi = `<p>Hi ${esc(d.name)},</p>`;
  switch (template) {
    case "verify-email":
      return {
        subject: `Verify your email — ${PRODUCT_NAME}`,
        text: `Hi ${d.name},\nVerify your email: ${d.link}\nThis link expires in 24 hours.`,
        html: layout(
          "Verify your email",
          `${hi}<p>Confirm your email address to start attempting tests.</p>${button(String(d.link), "Verify email")}<p>This link expires in 24 hours.</p>`,
        ),
      };
    case "password-reset":
      return {
        subject: `Reset your password — ${PRODUCT_NAME}`,
        text: `Hi ${d.name},\nReset your password: ${d.link}\nThis link expires in 1 hour. If you did not request this, ignore this email.`,
        html: layout(
          "Reset your password",
          `${hi}${button(String(d.link), "Reset password")}<p>This link expires in 1 hour. If you did not request a reset, you can ignore this email.</p>`,
        ),
      };
    case "enrollment-confirmed":
      return {
        subject: `You're enrolled: ${d.productTitle}`,
        text: `Hi ${d.name},\nYour enrollment in ${d.productTitle} is active.${d.receiptNumber ? ` Receipt: ${d.receiptNumber}.` : ""}\n${d.link}`,
        html: layout(
          "Enrollment confirmed",
          `${hi}<p>Your enrollment in <b>${esc(String(d.productTitle))}</b> is now active.${d.receiptNumber ? ` Receipt number: <b>${esc(String(d.receiptNumber))}</b>.` : ""}</p>${button(String(d.link), "Go to dashboard")}`,
        ),
      };
    case "payment-failed":
      return {
        subject: `Payment not completed: ${d.productTitle}`,
        text: `Hi ${d.name},\nYour payment for ${d.productTitle} was not completed (${d.reason}). No access was granted. You can retry: ${d.link}`,
        html: layout(
          "Payment not completed",
          `${hi}<p>Your payment for <b>${esc(String(d.productTitle))}</b> was not completed (${esc(String(d.reason))}). If money was debited, it will be auto-reversed by your bank/provider.</p>${button(String(d.link), "Try again")}`,
        ),
      };
    case "refund-initiated":
    case "refund-processed": {
      const done = template === "refund-processed";
      const amount = formatPaise(Number(d.amountPaise));
      return {
        subject: `Refund ${done ? "processed" : "initiated"}: ${d.productTitle}`,
        text: `Hi ${d.name},\nA refund of ${amount} for order ${d.receiptNumber} has been ${done ? "processed" : "initiated"}.`,
        html: layout(
          `Refund ${done ? "processed" : "initiated"}`,
          `${hi}<p>A refund of <b>${amount}</b> for <b>${esc(String(d.productTitle))}</b> (order ${esc(String(d.receiptNumber))}) has been ${done ? "processed. It may take 5–7 working days to reflect" : "initiated"}.</p>`,
        ),
      };
    }
    case "test-reminder":
      return {
        subject: `Reminder: ${d.title} — ${d.when}`,
        text: `Hi ${d.name},\nYour scheduled test "${d.title}" is on ${d.when}.\n${d.link}`,
        html: layout(
          "Scheduled test reminder",
          `${hi}<p>Your scheduled test <b>${esc(String(d.title))}</b> is on <b>${esc(String(d.when))}</b>.</p>${button(String(d.link), "Open study plan")}<p style="font-size:12px">Manage reminders in your profile settings.</p>`,
        ),
      };
    case "account-deletion": {
      const msg =
        d.stage === "requested"
          ? "We received your account deletion request. Our team will process it within 30 days. You can cancel from your profile until then."
          : d.stage === "cancelled"
            ? "Your account deletion request has been cancelled."
            : "Your account has been deleted. Order and invoice records are retained only as required by law.";
      return {
        subject: `Account deletion ${d.stage}`,
        text: `Hi ${d.name},\n${msg}`,
        html: layout("Account deletion", `${hi}<p>${msg}</p>`),
      };
    }
    default:
      throw new Error(`Unknown email template: ${String(template)}`);
  }
}
