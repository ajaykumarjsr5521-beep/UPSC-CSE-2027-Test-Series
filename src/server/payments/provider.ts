/**
 * Payment-provider boundary. The rest of the app only talks to this interface;
 * adding Stripe/PayU/Cashfree means adding another implementation.
 */
export type ProviderPaymentStatus = "created" | "authorized" | "captured" | "failed" | "refunded";

export type ProviderPayment = {
  id: string;
  orderId: string; // provider order id
  status: ProviderPaymentStatus;
  amountPaise: number;
  currency: string;
  method?: string | null;
  errorCode?: string | null;
  errorDescription?: string | null;
};

export type WebhookEventParsed =
  | { kind: "payment.captured" | "payment.authorized" | "payment.failed"; eventId: string; payment: ProviderPayment }
  | {
      kind: "refund.processed" | "refund.failed";
      eventId: string;
      refundId: string;
      paymentId: string;
      amountPaise: number;
    }
  | { kind: "ignored"; eventId: string; type: string };

export interface PaymentProvider {
  readonly name: "sandbox" | "razorpay" | "none";
  createOrder(args: {
    amountPaise: number;
    currency: string;
    receipt: string;
    notes?: Record<string, string>;
  }): Promise<{
    providerOrderId: string;
  }>;
  /** Data the browser needs to open the provider checkout (public values only). */
  checkoutConfig(args: {
    providerOrderId: string;
    amountPaise: number;
    currency: string;
  }): Record<string, string | number>;
  /** Verify the signature returned by the checkout callback (proves the payment id belongs to the order). */
  verifyCheckoutSignature(args: { providerOrderId: string; providerPaymentId: string; signature: string }): boolean;
  /** Fetch authoritative payment status from the provider. */
  fetchPayment(providerPaymentId: string): Promise<ProviderPayment>;
  /** List payments for an order (used for reconciliation of pending orders). */
  fetchOrderPayments(providerOrderId: string): Promise<ProviderPayment[]>;
  /** Verify a webhook request and parse it. Returns null when the signature is invalid. */
  parseWebhook(rawBody: string, headers: Headers): WebhookEventParsed | null;
  refund(args: { providerPaymentId: string; amountPaise: number; notes?: Record<string, string> }): Promise<{
    providerRefundId: string;
    status: "pending" | "processed";
  }>;
}
