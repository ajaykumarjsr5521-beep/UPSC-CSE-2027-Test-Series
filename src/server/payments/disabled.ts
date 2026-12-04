import { AppError } from "../errors";
import type { PaymentProvider } from "./provider";

export const PAYMENTS_CLOSED_MESSAGE =
  "Paid enrollment opens soon. Until then you can take all the free tests. Your progress carries over.";

/**
 * PAYMENT_PROVIDER=none: the site runs with paid enrollment switched off (free tests only).
 * `beginEnrollment` refuses paid series before creating an order, so these methods are a backstop:
 * they never reach a gateway and never grant access. No order ever has provider "none" with a provider order id,
 * so reconciliation and webhooks find nothing to do.
 */
export class DisabledProvider implements PaymentProvider {
  readonly name = "none" as const;

  private closed(): never {
    throw new AppError("PAYMENT", PAYMENTS_CLOSED_MESSAGE);
  }

  async createOrder(): Promise<{ providerOrderId: string }> {
    this.closed();
  }
  checkoutConfig(): Record<string, string | number> {
    this.closed();
  }
  verifyCheckoutSignature() {
    return false;
  }
  async fetchPayment(): Promise<never> {
    this.closed();
  }
  async fetchOrderPayments() {
    return [];
  }
  parseWebhook() {
    return null;
  }
  async refund(): Promise<never> {
    this.closed();
  }
}
