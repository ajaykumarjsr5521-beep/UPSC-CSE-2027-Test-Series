import { describe, expect, it } from "vitest";
import { parseCsv, toCsv } from "@/lib/csv";
import { can, PERMISSIONS } from "@/server/auth/permissions";
import { SandboxProvider } from "@/server/payments/sandbox";
import { redact } from "@/server/audit";

describe("CSV", () => {
  it("parses quoted fields, escaped quotes and embedded newlines", () => {
    const rows = parseCsv('a,b,c\r\n"x, y","he said ""hi""","line1\nline2"\n');
    expect(rows).toEqual([
      ["a", "b", "c"],
      ["x, y", 'he said "hi"', "line1\nline2"],
    ]);
  });
  it("strips BOM and blank lines", () => {
    expect(parseCsv("﻿a,b\n\n1,2\n")).toEqual([
      ["a", "b"],
      ["1", "2"],
    ]);
  });
  it("rejects unterminated quotes", () => {
    expect(() => parseCsv('a,"b')).toThrow();
  });
  it("round-trips and neutralises spreadsheet formula injection", () => {
    const csv = toCsv([["=HYPERLINK(1)", "plain", 'q"uote']]);
    expect(csv).toBe(`'=HYPERLINK(1),plain,"q""uote"\r\n`);
    expect(parseCsv(toCsv([["a,b", "c"]]))).toEqual([["a,b", "c"]]);
  });
});

describe("permission matrix (least privilege)", () => {
  it("students have no admin permissions", () => {
    for (const p of PERMISSIONS) expect(can("STUDENT", p)).toBe(false);
  });
  it("support cannot edit content, refund or manage users", () => {
    expect(can("SUPPORT", "support.manage")).toBe(true);
    expect(can("SUPPORT", "content.edit")).toBe(false);
    expect(can("SUPPORT", "orders.refund")).toBe(false);
    expect(can("SUPPORT", "users.manage")).toBe(false);
  });
  it("editors manage content but not money or users", () => {
    expect(can("EDITOR", "content.publish")).toBe(true);
    expect(can("EDITOR", "orders.read")).toBe(false);
    expect(can("EDITOR", "users.manage")).toBe(false);
    expect(can("EDITOR", "settings.manage")).toBe(false);
  });
  it("admins have every permission", () => {
    for (const p of PERMISSIONS) expect(can("ADMIN", p)).toBe(true);
  });
  it("missing role has no permission", () => {
    expect(can(null, "admin.access")).toBe(false);
  });
});

describe("sandbox payment provider signatures", () => {
  const p = new SandboxProvider("secret-1");
  it("verifies genuine checkout signatures and rejects tampering", async () => {
    const { paymentId, signature } = p.simulatePayment("sbx_order_1", 49900, "captured");
    expect(p.verifyCheckoutSignature({ providerOrderId: "sbx_order_1", providerPaymentId: paymentId, signature })).toBe(
      true,
    );
    expect(p.verifyCheckoutSignature({ providerOrderId: "sbx_order_2", providerPaymentId: paymentId, signature })).toBe(
      false,
    );
    expect(
      p.verifyCheckoutSignature({
        providerOrderId: "sbx_order_1",
        providerPaymentId: paymentId,
        signature: "00" + signature.slice(2),
      }),
    ).toBe(false);
    const pay = await p.fetchPayment(paymentId);
    expect(pay).toMatchObject({ orderId: "sbx_order_1", amountPaise: 49900, status: "captured" });
  });
  it("rejects payment ids minted with another secret", async () => {
    const other = new SandboxProvider("secret-2");
    const { paymentId } = other.simulatePayment("sbx_order_1", 1, "captured");
    await expect(p.fetchPayment(paymentId)).rejects.toThrow();
  });
  it("rejects webhooks with bad signatures", () => {
    const body = JSON.stringify({ id: "e1", event: "payment.captured" });
    expect(p.parseWebhook(body, new Headers({ "x-sandbox-signature": "bad" }))).toBeNull();
    expect(p.parseWebhook(body, new Headers({ "x-sandbox-signature": p.signWebhook(body) }))).toMatchObject({
      kind: "ignored",
      eventId: "e1",
    });
  });
});

describe("audit redaction", () => {
  it("never stores secrets in audit details", () => {
    expect(redact({ passwordHash: "x", nested: { token: "t", ok: 1 }, signature: "s" })).toEqual({
      passwordHash: "[redacted]",
      nested: { token: "[redacted]", ok: 1 },
      signature: "[redacted]",
    });
  });
});
