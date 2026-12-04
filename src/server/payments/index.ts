import { env } from "../env";
import type { PaymentProvider } from "./provider";
import { DisabledProvider } from "./disabled";
import { RazorpayProvider } from "./razorpay";
import { SandboxProvider } from "./sandbox";

let override: PaymentProvider | null = null;
let instance: PaymentProvider | null = null;

/** Test hook. */
export function setPaymentProvider(p: PaymentProvider | null) {
  override = p;
}

export function getPaymentProvider(): PaymentProvider {
  if (override) return override;
  if (instance) return instance;
  const e = env();
  instance =
    e.PAYMENT_PROVIDER === "razorpay"
      ? new RazorpayProvider(e.RAZORPAY_KEY_ID ?? "", e.RAZORPAY_KEY_SECRET ?? "", e.RAZORPAY_WEBHOOK_SECRET ?? "")
      : e.PAYMENT_PROVIDER === "none"
        ? new DisabledProvider()
        : new SandboxProvider(e.SANDBOX_PAYMENT_SECRET ?? "");
  return instance;
}

export function getProviderByName(name: string): PaymentProvider | null {
  const p = getPaymentProvider();
  return p.name === name ? p : null;
}
