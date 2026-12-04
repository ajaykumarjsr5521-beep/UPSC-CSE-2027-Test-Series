"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Config = Record<string, string | number>;
type RazorpayResponse = { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string };
declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => {
      open: () => void;
      on: (ev: string, cb: (r: unknown) => void) => void;
    };
  }
}

async function confirm(orderId: string, providerPaymentId: string, signature: string) {
  const res = await fetch("/api/payments/confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId, providerPaymentId, signature }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Payment verification failed.");
  return data.status as string;
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load the payment window."));
    document.body.appendChild(s);
  });
}

export default function CheckoutClient({
  orderId,
  config,
  user,
}: {
  orderId: string;
  config: Config;
  user: { name: string; email: string };
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  const done = (status: string) => {
    if (status === "PAID") router.push(`/orders/${orderId}?paid=1`);
    else if (status === "PENDING")
      setMessage({ kind: "info", text: "Payment is pending confirmation. We'll update your order automatically." });
    else
      setMessage({ kind: "error", text: "The payment did not go through. No access was granted. You can try again." });
    router.refresh();
  };

  async function payRazorpay() {
    setBusy(true);
    setMessage(null);
    try {
      await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      const rzp = new window.Razorpay!({
        key: config.key,
        order_id: config.orderId,
        amount: config.amount,
        currency: config.currency,
        name: "Arjuna Test Series",
        description: "Arjuna Test Series · UPSC CSE 2027",
        prefill: { name: user.name, email: user.email },
        handler: async (r: RazorpayResponse) => {
          try {
            done(await confirm(orderId, r.razorpay_payment_id, r.razorpay_signature));
          } catch (e) {
            setMessage({ kind: "error", text: (e as Error).message });
          } finally {
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", () =>
        setMessage({ kind: "error", text: "Payment failed. No access was granted. You can retry." }),
      );
      rzp.open();
    } catch (e) {
      setMessage({ kind: "error", text: (e as Error).message });
      setBusy(false);
    }
  }

  async function paySandbox(outcome: "captured" | "failed" | "authorized", webhook: boolean) {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/payments/sandbox/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, outcome, webhook }),
      });
      const sim = await res.json();
      if (!res.ok) throw new Error(sim.error ?? "Simulation failed");
      done(await confirm(orderId, sim.providerPaymentId, sim.signature));
    } catch (e) {
      setMessage({ kind: "error", text: (e as Error).message });
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    await fetch(`/api/payments/cancel`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
    }).catch(() => null);
    router.push("/orders");
  }

  return (
    <div className="space-y-3">
      {config.provider === "razorpay" ? (
        <button className="btn-primary w-full" onClick={payRazorpay} disabled={busy}>
          {busy ? "Opening secure payment…" : "Pay securely"}
        </button>
      ) : (
        <div className="space-y-2 rounded-md border border-dashed border-amber-400 bg-amber-50 p-3">
          <p className="text-sm font-semibold text-amber-900">Sandbox payment (development only — no real money)</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary btn-sm" onClick={() => paySandbox("captured", false)} disabled={busy}>
              Simulate success
            </button>
            <button className="btn-secondary btn-sm" onClick={() => paySandbox("captured", true)} disabled={busy}>
              Success + duplicate webhook
            </button>
            <button className="btn-secondary btn-sm" onClick={() => paySandbox("authorized", false)} disabled={busy}>
              Simulate pending
            </button>
            <button className="btn-danger btn-sm" onClick={() => paySandbox("failed", false)} disabled={busy}>
              Simulate failure
            </button>
          </div>
        </div>
      )}
      <button className="btn-ghost w-full" onClick={cancel} disabled={busy}>
        Cancel checkout
      </button>
      {message && (
        <p
          role={message.kind === "error" ? "alert" : "status"}
          className={`rounded-md px-3 py-2 text-sm ${message.kind === "error" ? "bg-red-50 text-red-800" : "bg-brand-50 text-brand-900"}`}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
